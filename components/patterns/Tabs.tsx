import React from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

export const Tabs: React.FC<{
  tabs: { id: string; label: string }[];
  className?: string;
} & BaseComponentProps> = ({ tabs, className = "", variant = "neutral", size = "md" }) => {
  const [active, setActive] = React.useState(tabs[0]?.id ?? "");
  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  return (
    <div className={className}>
      <div role="tablist" className="flex gap-2 border-b">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={`px-3 py-2 ${sizeStyle.text} ${
              active === t.id
                ? `border-b-2 font-semibold ${variantClass}`
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <div role="tabpanel">{`Contenido de ${active}`}</div>
      </div>
    </div>
  );
};
