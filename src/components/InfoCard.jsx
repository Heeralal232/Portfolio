import React from "react";

const InfoCard = ({ title, value, icon, color = "primary" }) => {
  /**
   * color = "primary" | "secondary"
   * actual colors CSS variables se aayenge
   */
  const colorClassMap = {
    primary: "text-accent bg-accent-soft",
    secondary: "text-accent-secondary bg-accent-secondary-soft",
  };

  return (
    <div
      className="
        glass-card p-6 rounded-2xl
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-lg
        hover:shadow-[color:var(--glow-primary)]/20
      "
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div
          className={`
            w-12 h-12 flex items-center justify-center
            rounded-full text-xl
            ${colorClassMap[color] || colorClassMap.primary}
          `}
        >
          {icon}
        </div>

        {/* Text */}
        <div>
          <p className="text-primary font-medium">
            {title}
          </p>
          <p className="text-secondary text-sm">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
