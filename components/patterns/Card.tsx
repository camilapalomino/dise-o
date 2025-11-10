import React from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

export const Card: React.FC<
  React.HTMLAttributes<HTMLDivElement> & { footer?: React.ReactNode } & BaseComponentProps
> = ({ children, footer, variant = "neutral", size = "md", className = "", ...rest }) => {
  const variantClass = getVariantClasses(variant, false, false);
  const sizeStyle = sizeClasses[size];

  return (
    <div
      className={`rounded-xl border p-4 shadow-sm bg-white ${variantClass} ${sizeStyle.padding} ${className}`}
      {...rest}
    >
      <div className="mb-3">{children}</div>
      {footer && (
        <div className="mt-2 border-t pt-3 text-sm text-gray-600">{footer}</div>
      )}
    </div>
  );
};
