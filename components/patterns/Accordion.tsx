import React from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

export const AccordionItem: React.FC<{
  title: string;
  defaultOpen?: boolean;
} & BaseComponentProps & { children?: React.ReactNode }> = ({ title, defaultOpen = false, variant = "neutral", size = "md", children }) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  return (
    <div className={`border rounded-md overflow-hidden ${variantClass}`}>
      <h3>
        <button
          aria-expanded={open}
          aria-controls={`panel-${id}`}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
          }}
          className={`w-full text-left ${sizeStyle.padding} focus-ring flex justify-between items-center bg-transparent`}
        >
          <span className={`${sizeStyle.text}`}>{title}</span>
          <span aria-hidden className="ml-2">{open ? "−" : "+"}</span>
        </button>
      </h3>
      <div id={`panel-${id}`} className={`${open ? "block" : "hidden"} px-4 py-3 border-t`} role="region" aria-labelledby={id}>
        {children}
      </div>
    </div>
  );
};
