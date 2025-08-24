import { Download } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { Dropdown } from "../../ui/dropdown";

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
      <Dropdown
        items={sidebarData}
        selectedId={selectedSidebar}
        onSelect={(id) => setSelectedSidebar(id)}
        placeholder="Choose section"
      />

      {/* Editable Table */}
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <table className="w-full border-separate" style={{ borderSpacing: 0 }}>
          <thead className="bg-[#E4E9F2] rounded-t-[17px] h-[46px]">
            <tr>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F] w-8">
                №
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`text-left py-4 px-2 font-semibold text-[#3F3F3F] ${col.width}`}>
                  {col.label}
                </th>
              ))}
              <th className="py-4 px-2 w-16"></th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, idx) => (
              <tr
                key={idx}
                className={
                  (idx % 2 === 0 ? "bg-white" : "bg-[#F8F8F8]") +
                  (selectedRow === idx ? " ring-2 ring-blue-400" : "")
                }
                onClick={() => setSelectedRow(idx)}
                style={{ cursor: "pointer" }}>
                <td className="py-4 px-2 text-center text-[#3F3F3F] font-arial text-[15px] leading-[17px] font-medium align-top">
                  {idx + 1}
                </td>
                {columns.map((col) => (
                  <td key={col.key} className="py-4 px-2 align-top">
                    <input
                      className={
                        "w-full bg-transparent border-none outline-none text-[#3F3F3F] font-arial text-[15px] leading-[17px]" +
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
                <td className="py-4 px-2 flex gap-1 align-top">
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
