import React, { useState, useRef, useEffect } from "react";

const sidebarData = [
  { id: "30401", label: "30401" },
  { id: "30405", label: "30405" },
  { id: "30406", label: "30406" },
  { id: "30407", label: "30407" },
];

// Example data for each sidebar id
const dataMap: Record<
  string,
  Array<{ id: string; title: string; description: string }>
> = {
  "30401": [
    {
      id: "MNS ISO 30401:2021",
      title: "Мэдлэгийн менежментийн тогтолцоо",
      description: "",
    },
    { id: "1", title: "", description: "" },
    { id: "2", title: "", description: "" },
    { id: "3", title: "", description: "" },
    { id: "4", title: "", description: "" },
  ],
  "30405": [
    { id: "A", title: "Бүлэг 30405", description: "Тайлбар 30405" },
    { id: "B", title: "", description: "" },
  ],
  "30406": [
    { id: "A", title: "Бүлэг 30406", description: "Тайлбар 30406" },
    { id: "B", title: "", description: "" },
  ],
  "30407": [
    { id: "A", title: "Бүлэг 30407", description: "Тайлбар 30407" },
    { id: "B", title: "", description: "" },
  ],
};

export const ISOStandardTab: React.FC = () => {
  const [selectedSidebar, setSelectedSidebar] = useState(sidebarData[0].id);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const selectedLabel =
    sidebarData.find((item) => item.id === selectedSidebar)?.label ||
    sidebarData[0].label;

  // Get data for selected sidebar, default to first if not found
  const data = dataMap[selectedSidebar] || dataMap[sidebarData[0].id];

  return (
    <div className="flex flex-col items-center py-10 bg-[#F8F8F8] min-h-screen">
      {/* Dropdown */}
      <div className="relative w-32 mb-8 mt-6 ml-8" ref={dropdownRef}>
     <div className="w-full flex flex-start">
         <button
          className="flex items-center  px-2 py-1 bg-transparent text-gray-900 font-semibold text-lg focus:outline-none"
          onClick={() => setOpen((v) => !v)}>
          <span className="mr-2 text-xl">+</span>
          <span className="mr-2">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
              <rect x="2" y="6" width="20" height="2" rx="1" fill="#222F3E" />
              <rect x="2" y="11" width="20" height="2" rx="1" fill="#222F3E" />
              <rect x="2" y="16" width="20" height="2" rx="1" fill="#222F3E" />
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
     </div>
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
      {/* Header bar */}

      {/* Table */}
      <div className="overflow-x-auto w-full px-8 pb-8">
        <table
          className="w-full border-separate rounded-t-[17px] overflow-hidden"
          style={{ borderSpacing: 0 }}>
          <thead className="bg-[#E4E9F2]  h-[46px]">
            <tr className="">
              <th className=" pl-10 text-left py-4 px-2 font-semibold text-[#3F3F3F] w-32">
                №
              </th>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F] w-64">
                Бүлгийн нэр
              </th>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F]">
                Стандартын тайлбар
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((standard, index) => (
              <tr
                key={standard.id}
                className={index % 2 === 0 ? "bg-white" : "bg-[#F8F8F8]"}>
                <td className="py-4 px-2 font-medium text-[#3F3F3F] align-top">
                  {standard.id}
                </td>
                <td className="py-4 px-2 font-medium text-[#3F3F3F] align-top">
                  {standard.title}
                </td>
                <td className="py-4 px-2 text-[#3F3F3F] leading-relaxed">
                  {standard.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
