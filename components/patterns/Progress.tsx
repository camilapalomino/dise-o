import React from "react";
import { getVariantClasses, sizeClasses, Variant } from "../system/variants";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  animate?: boolean;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = "neutral",
  size = "md",
  showValue = false,
  animate = true,
  className = "",
  ...rest
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const variantClass = getVariantClasses(variant, false, false);
  const sizeStyle = sizeClasses[size];

  return (
    <div className={`w-full ${className}`} {...rest}>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={`w-full ${sizeStyle.height} bg-gray-100 rounded-full overflow-hidden`}
      >
        <div
          className={`${variantClass} h-full rounded-full ${
            animate ? "transition-all duration-500" : ""
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && (
        <div className="mt-1 text-sm text-gray-600">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  );
};
