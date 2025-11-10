import React from "react";
import { useAlertContext } from "./AlertContext";
import {
  BaseComponentProps,
  getVariantClasses,
  sizeClasses,
  Variant,
} from "../system/variants";

interface AlertProps extends React.HTMLAttributes<HTMLDivElement>, BaseComponentProps {
  dismissible?: boolean;
}

export const Alert: React.FC<AlertProps> = ({
  variant: propVariant,
  size = "md",
  dismissible = false,
  children,
  className = "",
  ...rest
}) => {
  const ctx = useAlertContext();
  const variant = (propVariant ?? ctx.variant ?? "neutral") as Variant;
  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  return (
    <div
      role="status"
      className={`w-full ${variantClass} border ${sizeStyle.padding} rounded-md flex items-start gap-3 ${className}`}
      {...rest}
    >
      <div className="flex-1">{children}</div>
      {dismissible && (
        <button aria-label="dismiss" className="ml-2 focus-ring">
          ✕
        </button>
      )}
    </div>
  );
};
