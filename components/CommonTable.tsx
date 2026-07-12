"use client";
import { Skeleton } from "primereact/skeleton";
import { useState } from "react";

// Fields to hide from the auto-generated columns
const EXCLUDED_FIELDS = new Set(["__v", "importId"]);

// Safely format any cell value to a readable string
const formatValue = (value: any): string => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value instanceof Date) return value.toLocaleString();
  if (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T[\d:.Z+-]+$/.test(value)
  ) {
    return new Date(value).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  if (typeof value === "object") {
    const str = String(value);
    return str === "[object Object]" ? JSON.stringify(value) : str;
  }
  return String(value);
};

// Pretty-print column header keys  e.g. "createdAt" → "Created At"
const formatHeader = (key: string): string =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();

interface CommonTableProps {
  data: any[];
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  loading?: boolean;
  onView?: (row: any) => void;
  onDownload?: (row: any) => void;
  canAction?: (row: any) => boolean;
  pageSize?: number;
}

const SKELETON_COLS = 7;
const SKELETON_ROWS = 8;

const CommonTable = ({
  data,
  emptyMessage = "No data available",
  emptyIcon,
  loading = false,
  onView,
  onDownload,
  canAction = () => true, // Default to true
  pageSize = 10,
}: CommonTableProps) => {
  const showActions = !!(onView || onDownload);
  const [currentPage, setCurrentPage] = useState(1);

  /* ─── SKELETON LOADER ─────────────────────────────────────── */
  if (loading) {
    return (
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 shadow-md bg-white dark:bg-gray-900">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
              {Array.from({ length: SKELETON_COLS }).map((_, i) => (
                <th key={i} className="px-5 py-4 text-left">
                  <Skeleton width="80%" height="16px" borderRadius="6px" />
                </th>
              ))}
              {showActions && (
                <th className="px-5 py-4 text-left">
                  <Skeleton width="60px" height="16px" borderRadius="6px" />
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: SKELETON_ROWS }).map((_, row) => (
              <tr
                key={row}
                className="border-b border-gray-100 dark:border-gray-800 last:border-0"
                style={{ opacity: 1 - row * 0.07 }}
              >
                {Array.from({ length: SKELETON_COLS }).map((_, col) => (
                  <td key={col} className="px-5 py-4">
                    <Skeleton
                      width={`${70 + Math.sin(row + col) * 20}%`}
                      height="14px"
                      borderRadius="6px"
                    />
                  </td>
                ))}
                {showActions && (
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <Skeleton width="32px" height="32px" borderRadius="8px" />
                      <Skeleton width="32px" height="32px" borderRadius="8px" />
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  /* ─── DERIVE COLUMNS ──────────────────────────────────────── */
  const hasData = Array.isArray(data) && data.length > 0;
  const columns = hasData
    ? Object.keys(data[0]).filter((k) => !EXCLUDED_FIELDS.has(k))
    : [];

  /* ─── EMPTY STATE ─────────────────────────────────────────── */
  if (!hasData) {
    return (
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 shadow-md bg-white dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center py-24 px-4">
          {emptyIcon && (
            <div className="mb-5 text-gray-300 dark:text-gray-600 text-7xl">{emptyIcon}</div>
          )}
          <p className="text-gray-500 dark:text-gray-400 text-lg font-semibold">{emptyMessage}</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            Try adjusting your filters or search
          </p>
        </div>
      </div>
    );
  }

  /* ─── PAGINATION ──────────────────────────────────────────── */
  const totalPages = Math.ceil(data.length / pageSize);
  const paginatedData = data.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  /* ─── DATA TABLE ──────────────────────────────────────────── */
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 shadow-md bg-white dark:bg-gray-900 flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          {/* HEAD */}
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-5 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {formatHeader(col)}
                </th>
              ))}
              {showActions && (
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider sticky right-0 bg-gray-50 dark:bg-gray-800 z-10 shadow-[-4px_0_8px_-4px_rgba(0,0,0,0.06)] dark:shadow-[-4px_0_8px_-4px_rgba(0,0,0,0.3)]">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {paginatedData.map((row, rowIdx) => (
              <tr
                key={row._id ?? rowIdx}
                className="border-b border-gray-100 dark:border-gray-800/60 last:border-0 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors duration-100"
              >
                {columns.map((col) => (
                  <td
                    key={col}
                    className="px-5 py-4 text-gray-700 dark:text-gray-300 whitespace-nowrap max-w-[260px] overflow-hidden text-ellipsis"
                    title={formatValue(row[col])}
                  >
                    {/* Status badge */}
                    {col === "status" ? (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          row[col] === "COMPLETED"
                            ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                            : row[col] === "FAILED"
                              ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
                              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            row[col] === "COMPLETED"
                              ? "bg-green-500"
                              : row[col] === "FAILED"
                                ? "bg-red-500"
                                : "bg-yellow-500"
                          }`}
                        />
                        {formatValue(row[col])}
                      </span>
                    ) : (
                      <span>{formatValue(row[col])}</span>
                    )}
                  </td>
                ))}

                {/* Actions */}
                {showActions && (
                  <td className="px-5 py-3 sticky right-0 bg-white dark:bg-gray-900 z-10 shadow-[-4px_0_8px_-4px_rgba(0,0,0,0.06)] dark:shadow-[-4px_0_8px_-4px_rgba(0,0,0,0.3)]">
                    <div className="flex items-center gap-2">
                      {onView && canAction(row) && (
                        <button
                          onClick={() => onView(row)}
                          title="View leads"
                          className="flex items-center justify-center h-8 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-150 border border-transparent hover:border-blue-200 dark:hover:border-blue-800 px-3 cursor-pointer text-sm"
                        >
                          <i className="pi pi-eye mr-2" /> view
                        </button>
                      )}
                      {onDownload && canAction(row) && (
                        <button
                          onClick={() => onDownload(row)}
                          title="Download CSV"
                          className="flex items-center justify-center h-8 rounded-lg text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-150 border border-transparent hover:border-green-200 dark:hover:border-green-800 px-3 cursor-pointer text-sm"
                        >
                          <i className="pi pi-download mr-2" /> download
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION FOOTER */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 dark:border-gray-800">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-700 dark:text-gray-300">{(currentPage - 1) * pageSize + 1}</span> to{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {Math.min(currentPage * pageSize, data.length)}
            </span>{" "}
            of <span className="font-semibold text-gray-700 dark:text-gray-300">{data.length}</span> Results
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-400">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommonTable;
