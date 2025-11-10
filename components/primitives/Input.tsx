import React from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses, Size } from "../system/variants";

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>, BaseComponentProps {
  label?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  variant = "neutral",
  size = "md",
  className = "",
  ...rest
}) => {
  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size as Size];

  return (
    <label className={`flex flex-col gap-1 ${className}`}>
      {label && <span className={`${sizeStyle.text} text-gray-700`}>{label}</span>}
      <input
        className={`border rounded-md ${variantClass} ${sizeStyle.padding} ${sizeStyle.text} focus:outline-none focus:ring-2 focus:ring-offset-1`}
        {...rest}
      />
    </label>
  );
};
