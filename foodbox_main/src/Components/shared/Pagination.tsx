import React, { useState } from "react";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  visiblePages?: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  totalPages,
  currentPage,
  visiblePages = 5,
  onPageChange,
}) => {
  const [startPage, setStartPage] = useState(1);

  const handleNext = () => {
    const newStart = Math.min(startPage + 1, totalPages - visiblePages + 1);
    setStartPage(newStart);
  };

  const handlePrev = () => {
    const newStart = Math.max(startPage - 1, 1);
    setStartPage(newStart);
  };

  const pages: number[] = [];
  for (
    let i = startPage;
    i <= Math.min(startPage + visiblePages - 1, totalPages);
    i++
  ) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center mt-12 gap-2 items-center">
      <button
        onClick={handlePrev}
        disabled={startPage === 1}
        className="px-3 py-1 border border-red-500 rounded disabled:opacity-50 disabled:cursor-not-allowed"
      >
        &lt;
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 rounded-full border border-red-500 flex items-center justify-center cursor-pointer
            ${
              page === currentPage
                ? "bg-red-500 text-white"
                : "bg-white text-red-500"
            }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={handleNext}
        disabled={startPage + visiblePages - 1 >= totalPages}
        className="px-3 py-1 border border-red-500 rounded disabled:opacity-50 disabled:cursor-not-allowed"
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
