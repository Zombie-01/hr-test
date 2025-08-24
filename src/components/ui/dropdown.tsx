import React, { useState, useRef, useEffect } from "react";

interface DropdownItem {
  id: string | number;
  label: string;
}

interface DropdownProps {
  items: DropdownItem[];
  selectedId: string | number | null;
  onSelect: (id: string | number) => void;
  placeholder?: string;
  buttonClassName?: string;
  dropdownClassName?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  items,
  selectedId,
  onSelect,
  placeholder = "Select...",
  buttonClassName = "",
  dropdownClassName = "",
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedItem = items.find((item) => item.id === selectedId);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative my-4 min-w-48 max-w-[300px]" ref={dropdownRef}>
      <button
        className="flex items-center w-full px-2 py-1 bg-transparent text-gray-900 font-semibold text-lg focus:outline-none"
        onClick={() => setOpen((v) => !v)}>
        <span className="mr-2 text-xl">+</span>
        <span className="mr-2">
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
            <rect x="2" y="6" width="20" height="2" rx="1" fill="#222F3E" />
            <rect x="2" y="11" width="20" height="2" rx="1" fill="#222F3E" />
            <rect x="2" y="16" width="20" height="2" rx="1" fill="#222F3E" />
          </svg>
        </span>
        <span className="font-bold">
          {" "}
          {selectedItem ? selectedItem.label : placeholder}
        </span>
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
        <div
          className={`absolute left-0 mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10 ${dropdownClassName}`}>
          {items.map((item) => (
            <div
              key={item.id}
              className={`px-4 py-2 cursor-pointer text-gray-900 ${
                selectedId === item.id
                  ? "bg-blue-100 font-semibold rounded"
                  : "hover:bg-gray-100"
              }`}
              onClick={() => {
                onSelect(item.id);
                setOpen(false);
              }}>
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
