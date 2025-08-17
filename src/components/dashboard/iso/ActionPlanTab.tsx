import { Download } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

const sidebarData = [
  { id: "30401", label: "30401" },
  { id: "30405", label: "30405" },
  { id: "30406", label: "30406" },
  { id: "30407", label: "30407" },
];

// Example data for each sidebar id
const dataMap: Record<string, Array<any>> = {
  "30401": [
    {
      section: "4",
      sub: "4.1.1",
      group: "Хүний нөөцийн засаглалын хүрээнд хангах хүрээ",
      description: "",
      requirement: "сонгож уу ү",
      recommendation: "",
      actions: "",
      result: "",
    },
    ...Array.from({ length: 14 }).map(() => ({
      section: "",
      sub: "",
      group: "",
      description: "",
      requirement: "",
      recommendation: "",
      actions: "",
      result: "",
    })),
  ],
  "30405": Array.from({ length: 15 }).map(() => ({
    section: "",
    sub: "",
    group: "",
    description: "",
    requirement: "",
    recommendation: "",
    actions: "",
    result: "",
  })),
  "30406": Array.from({ length: 15 }).map(() => ({
    section: "",
    sub: "",
    group: "",
    description: "",
    requirement: "",
    recommendation: "",
    actions: "",
    result: "",
  })),
  "30407": Array.from({ length: 15 }).map(() => ({
    section: "",
    sub: "",
    group: "",
    description: "",
    requirement: "",
    recommendation: "",
    actions: "",
    result: "",
  })),
};

const columns = [
  { key: "section", label: "Бүлэг", width: "w-16" },
  { key: "sub", label: "Дэд", width: "w-20" },
  { key: "group", label: "Бүлгийн гарчиг", width: "w-56" },
  { key: "description", label: "Тохирол", width: "w-56" },
  { key: "requirement", label: "Стандарт шаардлага", width: "w-40" },
  { key: "recommendation", label: "Зөвлөмж", width: "w-40" },
  { key: "actions", label: "Хийгдэх ажил (Actions)", width: "w-40" },
  { key: "result", label: "Хэмжих үзүүлэлт Гүйц.", width: "w-40" },
];

// Add a simple Excel export utility
function exportToExcel(
  data: any[],
  columns: any[],
  filename = "action-plan.xlsx"
) {
  const header = ["№", ...columns.map((col: any) => col.label)];
  const rows = data.map((row, idx) => [
    idx + 1,
    ...columns.map((col: any) => row[col.key] || ""),
  ]);
  const csvContent = [header, ...rows]
    .map((row) =>
      row
        .map((cell) =>
          typeof cell === "string" && (cell.includes(",") || cell.includes('"'))
            ? `"${cell.replace(/"/g, '""')}"`
            : cell
        )
        .join(",")
    )
    .join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const ActionPlanTab: React.FC = () => {
  const [selectedSidebar, setSelectedSidebar] = useState(sidebarData[0].id);
  const [open, setOpen] = useState(false);
  const [tableData, setTableData] = useState(dataMap[sidebarData[0].id]);
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTableData(dataMap[selectedSidebar].map((row) => ({ ...row })));
  }, [selectedSidebar]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Reset selected row when table changes
  useEffect(() => {
    setSelectedRow(null);
  }, [selectedSidebar]);

  const handleCellChange = (rowIdx: number, key: string, value: string) => {
    setTableData((prev) =>
      prev.map((row, idx) => (idx === rowIdx ? { ...row, [key]: value } : row))
    );
  };

  const handleAddRow = (idx: number) => {
    setTableData((prev) => [
      ...prev.slice(0, idx + 1),
      {
        section: "",
        sub: "",
        group: "",
        description: "",
        requirement: "",
        recommendation: "",
        actions: "",
        result: "",
      },
      ...prev.slice(idx + 1),
    ]);
  };

  const handleRemoveRow = (idx: number) => {
    setTableData((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
    );
  };

  const selectedLabel =
    sidebarData.find((item) => item.id === selectedSidebar)?.label ||
    sidebarData[0].label;

  return (
    <div className="flex flex-col py-2 px-2">
      {/* Top Button Row */}
      <div className="flex items-center justify-end gap-2 mb-4">
        <button
          className="p-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
          title="Back">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path
              d="M15 19l-7-7 7-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button
          className="p-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
          title="Forward">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path
              d="M9 5l7 7-7 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button
          className="p-2 rounded bg-yellow-400 hover:bg-yellow-500 text-white font-semibold"
          title="Save">
          Хадгалах
        </button>
        <button
          className="p-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
          title="Download Excel"
          onClick={() => exportToExcel(tableData, columns)}>
          <Download />
        </button>
      </div>

      {/* Custom Dropdown */}
      <div className="flex items-center mb-4">
        <div className="relative w-32 mr-4" ref={dropdownRef}>
          <button
            className="flex items-center w-full px-2 py-1 bg-transparent text-gray-900 font-semibold text-lg focus:outline-none"
            onClick={() => setOpen((v) => !v)}>
            <span className="mr-2 text-xl">+</span>
            <span className="mr-2">
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                <rect x="2" y="6" width="20" height="2" rx="1" fill="#222F3E" />
                <rect
                  x="2"
                  y="11"
                  width="20"
                  height="2"
                  rx="1"
                  fill="#222F3E"
                />
                <rect
                  x="2"
                  y="16"
                  width="20"
                  height="2"
                  rx="1"
                  fill="#222F3E"
                />
              </svg>
            </span>
            <span className="font-bold">{selectedLabel}</span>
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={open ? "M19 9l-7 7-7-7" : "M19 9l-7 7-7-7"}
              />
            </svg>
          </button>
          {open && (
            <div className="absolute left-0 mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10">
              {sidebarData.map((item) => (
                <div
                  key={item.id}
                  className={`px-4 py-2 cursor-pointer text-gray-900 ${
                    selectedSidebar === item.id
                      ? "bg-blue-100 font-semibold rounded"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    setSelectedSidebar(item.id);
                    setOpen(false);
                  }}>
                  {item.label}
                </div>
              ))}
            </div>
          )}
        </div>
        <span className="text-lg font-semibold text-gray-900">30401</span>
      </div>

      {/* Editable Table */}
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="py-2 px-2 font-semibold text-gray-900 w-8">№</th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`py-2 px-2 font-semibold text-gray-900 ${col.width}`}>
                  {col.label}
                </th>
              ))}
              <th className="py-2 px-2 w-16"></th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, idx) => (
              <tr
                key={idx}
                className={
                  (idx % 2 === 0 ? "bg-gray-50" : "bg-white") +
                  (selectedRow === idx ? " ring-2 ring-blue-400" : "")
                }
                onClick={() => setSelectedRow(idx)}
                style={{ cursor: "pointer" }}>
                <td className="py-1 px-2 text-center text-gray-700">
                  {idx + 1}
                </td>
                {columns.map((col) => (
                  <td key={col.key} className="py-1 px-2">
                    <input
                      className={
                        "w-full bg-transparent border-none outline-none text-gray-900" +
                        (selectedRow === idx
                          ? " bg-white"
                          : " pointer-events-none text-gray-400")
                      }
                      value={row[col.key]}
                      onChange={(e) =>
                        selectedRow === idx &&
                        handleCellChange(idx, col.key, e.target.value)
                      }
                      style={{ minWidth: 0 }}
                      readOnly={selectedRow !== idx}
                      tabIndex={selectedRow === idx ? 0 : -1}
                    />
                  </td>
                ))}
                <td className="py-1 px-2 flex gap-1">
                  <button
                    className="p-1 rounded bg-blue-500 hover:bg-blue-600 text-white"
                    title="Add row"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddRow(idx);
                    }}>
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <path
                        d="M12 5v14m7-7H5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  <button
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
                    title="Remove row"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveRow(idx);
                    }}>
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <path
                        d="M18 6L6 18M6 6l12 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
