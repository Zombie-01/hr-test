import {
  LoginCredentials,
  User,
  RegisterPayload,
  ApiResponse,
} from "../types/auth";
import {
  Task,
  ISOStandard,
  ISOStandardCreatePayload,
  ISOStandardUpdatePayload,
  DashboardStats,
} from "../types/dashboard";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001/api";
const STORAGE_TOKEN_KEY = "authToken";
const STORAGE_USER_KEY = "authUser";

class ApiService {
  private getHeaders(includeAuth = false): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (includeAuth) {
      const token = localStorage.getItem(STORAGE_TOKEN_KEY);
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  private normalizeUser(raw: any): User {
    const firstName = raw?.firstName || raw?.name || "";
    const lastName = raw?.lastName || "";

    return {
      id: String(raw?.id ?? raw?.userId ?? ""),
      username: raw?.username,
      email: raw?.email || "",
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      name:
        raw?.name ||
        (firstName && lastName
          ? `${firstName} ${lastName}`
          : firstName || raw?.username || ""),
      phoneNumber: raw?.phoneNumber ?? raw?.phone ?? null,
      phone: raw?.phone ?? raw?.phoneNumber ?? undefined,
      jobTitle: raw?.jobTitle ?? raw?.position ?? null,
      status: raw?.status,
      createdAt: raw?.createdAt,
      lastLoginAt: raw?.lastLoginAt ?? null,
      kcId: raw?.kcId,
      organization: raw?.organization,
      avatar: raw?.avatar,
    };
  }

  private async request<T>(
    path: string,
    options: RequestInit = {},
    includeAuth = false,
  ): Promise<ApiResponse<T>> {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: this.getHeaders(includeAuth),
    });

    const contentType =
      response.headers.get("Content-Type") ||
      response.headers.get("content-type");
    const isJson = contentType?.includes("application/json");
    const payload = isJson ? await response.json().catch(() => null) : null;

    if (!response.ok) {
      return {
        success: false,
        error: payload?.message || response.statusText,
        message: payload?.message,
        code: payload?.code,
        data: payload?.data,
      };
    }

    return {
      success: true,
      data: payload?.data ?? payload,
      message: payload?.message,
      code: payload?.code,
    };
  }

  async login(
    credentials: LoginCredentials,
  ): Promise<ApiResponse<{ user: User; accessToken: string; type: string }>> {
    const response = await this.request<{
      user: any;
      accessToken: string;
      type: string;
    }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    if (!response.success || !response.data) {
      return response as ApiResponse<{
        user: User;
        accessToken: string;
        type: string;
      }>;
    }

    const { user, accessToken, type } = response.data;
    const normalizedUser = this.normalizeUser(user);

    localStorage.setItem(STORAGE_TOKEN_KEY, accessToken);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalizedUser));

    return {
      success: true,
      data: {
        user: normalizedUser,
        accessToken,
        type,
      },
    };
  }

  async register(
    payload: RegisterPayload,
  ): Promise<ApiResponse<{ user: User }>> {
    const response = await this.request<{ user: any }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (!response.success || !response.data) {
      return response as ApiResponse<{ user: User }>;
    }

    return {
      success: true,
      data: {
        user: this.normalizeUser(response.data.user),
      },
    };
  }

  async logout(): Promise<void> {
    localStorage.removeItem(STORAGE_TOKEN_KEY);
    localStorage.removeItem(STORAGE_USER_KEY);
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY);
    if (!token) {
      return { success: false, error: "No auth token" };
    }

    const storedUser = localStorage.getItem(STORAGE_USER_KEY);
    if (storedUser) {
      try {
        return { success: true, data: JSON.parse(storedUser) };
      } catch {
        return { success: false, error: "Failed to parse stored user" };
      }
    }

    return { success: false, error: "User not available in storage" };
  }

  async getUsers(): Promise<ApiResponse<User[]>> {
    const response = await this.request<any[]>("/user", undefined, true);
    if (!response.success || !response.data) {
      return response as ApiResponse<User[]>;
    }

    return {
      success: true,
      data: response.data.map((item) => this.normalizeUser(item)),
    };
  }

  async getUserById(userId: string | number): Promise<ApiResponse<User>> {
    const response = await this.request<any>(
      `/user/${userId}`,
      undefined,
      true,
    );
    if (!response.success || !response.data) {
      return response as ApiResponse<User>;
    }

    const user = Array.isArray(response.data.users)
      ? response.data.users[0]
      : response.data;
    return {
      success: true,
      data: this.normalizeUser(user),
    };
  }

  async updateCurrentUser(
    payload: Partial<User>,
  ): Promise<ApiResponse<{ user: User }>> {
    const response = await this.request<{ user: any }>(
      "/user",
      {
        method: "PUT",
        body: JSON.stringify(payload),
      },
      true,
    );

    if (!response.success || !response.data) {
      return response;
    }

    const normalizedUser = this.normalizeUser(response.data.user);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalizedUser));

    return {
      success: true,
      data: { user: normalizedUser },
    };
  }

  async updateUserById(
    userId: string | number,
    payload: Partial<User>,
  ): Promise<ApiResponse<{ user: User }>> {
    const response = await this.request<{ user: any }>(
      `/user/${userId}`,
      {
        method: "PUT",
        body: JSON.stringify(payload),
      },
      true,
    );

    if (!response.success || !response.data) {
      return response;
    }

    return {
      success: true,
      data: { user: this.normalizeUser(response.data.user) },
    };
  }

  async getISOStandards(): Promise<ApiResponse<ISOStandard[]>> {
    return this.request<ISOStandard[]>("/iso-standards");
  }

  async getISOStandardById(
    id: string | number,
  ): Promise<ApiResponse<ISOStandard>> {
    return this.request<ISOStandard>(`/iso-standards/${id}`);
  }

  async createISOStandard(
    payload: ISOStandardCreatePayload,
  ): Promise<ApiResponse<ISOStandard>> {
    return this.request<ISOStandard>(
      "/iso-standards",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      true,
    );
  }

  async updateISOStandard(
    id: string | number,
    payload: ISOStandardUpdatePayload,
  ): Promise<ApiResponse<ISOStandard>> {
    return this.request<ISOStandard>(
      `/iso-standards/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(payload),
      },
      true,
    );
  }

  async deleteISOStandard(id: string | number): Promise<ApiResponse<null>> {
    return this.request<null>(
      `/iso-standards/${id}`,
      {
        method: "DELETE",
      },
      true,
    );
  }

  async getTasks(): Promise<ApiResponse<Task[]>> {
    try {
      const mockTasks: Task[] = [
        {
          id: "1",
          title: "Байгууллагын чанарын менежментийн системийн баримт бичиг",
          description:
            "ISO 9001 стандартын дагуу байгууллагын чанарын менежментийн системийн баримт бичгийг боловсруулах",
          status: "in_progress",
          priority: "high",
          assignee: "Дорж Батбаяр",
          dueDate: "2024-12-15",
          createdAt: "2024-11-20",
          category: "ISO 9001",
        },
        {
          id: "2",
          title: "Ажилтнуудын сургалтын төлөвлөгөө",
          description:
            "ISO стандартуудын талаархи ажилтнуудын сургалтын төлөвлөгөө боловсруулах",
          status: "pending",
          priority: "medium",
          assignee: "Алтанцэцэг Баярмаа",
          dueDate: "2024-12-20",
          createdAt: "2024-11-18",
          category: "Сургалт",
        },
      ];

      return { success: true, data: mockTasks };
    } catch (error) {
      return { success: false, error: "Failed to fetch tasks" };
    }
  }

  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    try {
      const mockStats: DashboardStats = {
        totalTasks: 124,
        completedTasks: 89,
        pendingTasks: 23,
        overdueTasks: 12,
      };

      return { success: true, data: mockStats };
    } catch (error) {
      return { success: false, error: "Failed to fetch dashboard stats" };
    }
  }
}

export const apiService = new ApiService();
