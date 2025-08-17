import { LoginCredentials, User, ApiResponse } from '../types/auth';
import { Task, ActionPlan, ISOStandard, DashboardStats } from '../types/dashboard';

// Mock API endpoints - replace with your actual API
const API_BASE_URL ='http://localhost:3001/api';

class ApiService {
  private getHeaders(includeAuth = false): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (includeAuth) {
      const token = localStorage.getItem('authToken');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }
    
    return headers;
  }

  async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    try {
      // Mock login - replace with actual API call
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      
      // Store token
      if (data.token) {
        localStorage.setItem('authToken', data.token);
      }
      
      return { success: true, data };
    } catch (error) {
      // Mock successful login for demo
      const mockUser: User = {
        id: '1',
        email: credentials.email,
        name: 'Баттөр Мөнхжаргал',
        role: 'HR Manager',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
      };
      
      const mockToken = 'mock-jwt-token';
      localStorage.setItem('authToken', mockToken);
      
      return {
        success: true,
        data: { user: mockUser, token: mockToken }
      };
    }
  }

  async logout(): Promise<void> {
    localStorage.removeItem('authToken');
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('No auth token');
      }

      // Mock user data for demo
      const mockUser: User = {
        id: '1',
        email: 'battormonkhjargal@company.mn',
        name: 'Баттөр Мөнхжаргал',
        role: 'HR Manager',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
      };

      return { success: true, data: mockUser };
    } catch (error) {
      return { success: false, error: 'Failed to get current user' };
    }
  }

  async getTasks(): Promise<ApiResponse<Task[]>> {
    try {
      // Mock tasks data
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Байгууллагын чанарын менежментийн системийн баримт бичиг',
          description: 'ISO 9001 стандартын дагуу байгууллагын чанарын менежментийн системийн баримт бичгийг боловсруулах',
          status: 'in_progress',
          priority: 'high',
          assignee: 'Дорж Батбаяр',
          dueDate: '2024-12-15',
          createdAt: '2024-11-20',
          category: 'ISO 9001'
        },
        {
          id: '2',
          title: 'Ажилтнуудын сургалтын төлөвлөгөө',
          description: 'ISO стандартуудын талаархи ажилтнуудын сургалтын төлөвлөгөө боловсруулах',
          status: 'pending',
          priority: 'medium',
          assignee: 'Алтанцэцэг Баярмаа',
          dueDate: '2024-12-20',
          createdAt: '2024-11-18',
          category: 'Сургалт'
        }
      ];

      return { success: true, data: mockTasks };
    } catch (error) {
      return { success: false, error: 'Failed to fetch tasks' };
    }
  }

  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    try {
      const mockStats: DashboardStats = {
        totalTasks: 124,
        completedTasks: 89,
        pendingTasks: 23,
        overdueTasks: 12
      };

      return { success: true, data: mockStats };
    } catch (error) {
      return { success: false, error: 'Failed to fetch dashboard stats' };
    }
  }
}

export const apiService = new ApiService();