import React from "react";
import { getVariantClasses, sizeClasses, BaseComponentProps } from "../system/variants";

interface PaginationProps extends React.HTMLAttributes<HTMLDivElement>, BaseComponentProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  variant = "neutral",
  size = "md",
  showFirstLast = true,
  className = "",
  ...rest
}) => {
  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  const buttonBaseClasses = `
    focus-ring rounded-full flex items-center justify-center
    ${sizeStyle.height} ${sizeStyle.square} ${sizeStyle.text}
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const renderPageButton = (pageNum: number) => (
    <button
      key={pageNum}
      onClick={() => onPageChange(pageNum)}
      className={`${buttonBaseClasses} ${
        currentPage === pageNum
          ? `${variantClass} border-2`
          : "hover:bg-gray-100"
      }`}
      aria-current={currentPage === pageNum ? "page" : undefined}
      aria-label={`Página ${pageNum}`}
    >
      {pageNum}
    </button>
  );

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(renderPageButton(i));
      }
    } else {
      // Always show first page
      pages.push(renderPageButton(1));

      if (currentPage > 3) {
        pages.push(
          <span key="start-ellipsis" className="px-2">
            ...
          </span>
        );
      }

      // Show pages around current page
      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(currentPage + 1, totalPages - 1);
        i++
      ) {
        pages.push(renderPageButton(i));
      }

      if (currentPage < totalPages - 2) {
        pages.push(
          <span key="end-ellipsis" className="px-2">
            ...
          </span>
        );
      }

      // Always show last page
      pages.push(renderPageButton(totalPages));
    }

    return pages;
  };

  return (
    <nav
      role="navigation"
      aria-label="Navegación de páginas"
      className={`flex items-center gap-2 ${className}`}
      {...rest}
    >
      {showFirstLast && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${buttonBaseClasses} ${variantClass} border`}
          aria-label="Página anterior"
        >
          ←
        </button>
      )}

      {renderPageNumbers()}

      {showFirstLast && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${buttonBaseClasses} ${variantClass} border`}
          aria-label="Página siguiente"
        >
          →
        </button>
      )}
    </nav>
  );
};
