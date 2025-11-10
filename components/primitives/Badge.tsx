import React from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, BaseComponentProps {}

export const Badge: React.FC<BadgeProps> = ({
  variant = "neutral",
  size = "sm",
  children,
  className = "",
  ...rest
}) => {
  const variantClass = getVariantClasses(variant, false, false);
  const sizeStyle = sizeClasses[size];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${variantClass} ${sizeStyle.text} ${sizeStyle.padding} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
};
