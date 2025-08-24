import React from "react";

type ModuleColor = "blue" | "cyan" | "yellow";

interface ModuleCardProps {
  title: string;
  icon: string;
  color: ModuleColor;
  onClick: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  icon,
  color,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-[20px] shadow-[0px_0px_2px_2px_rgba(0,0,0,0.03)] p-0 border-none transition-all duration-300 hover:scale-105 hover:shadow-lg"
      style={{
        height: 71,
        minHeight: 71,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
      }}>
      <div className="flex items-center pl-6 w-full">
        <div
          className="flex items-center justify-center rounded-[14px] mr-6"
          style={{
            width: 45,
            height: 45,
            background:
              color === "blue"
                ? "#0F85EF"
                : color === "cyan"
                ? "#06B6D4"
                : "#FACC15",
            color: "#fff",
            fontSize: 28,
          }}>
          {icon}
        </div>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 16,
            lineHeight: "19px",
            color: "#3F3F3F",
          }}>
          {title}
        </span>
      </div>
    </button>
  );
};
