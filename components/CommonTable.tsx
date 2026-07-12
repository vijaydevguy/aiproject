import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Skeleton } from "primereact/skeleton";

interface CommonTableProps {
  data: any[];
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  minRows?: number;
  loading?: boolean;
}

const CommonTable = ({
  data,
  emptyMessage = "No data available",
  emptyIcon,
  minRows = 5,
  loading = false,
}: CommonTableProps) => {
  if (loading) {
    return (
      <div className="w-full overflow-hidden rounded-xl border border-gray-200 shadow-md bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              {Array.from({ length: 7 }).map((_, index) => (
                <th key={index} className="px-6 py-4">
                  <Skeleton height="20px" />
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: 8 }).map((_, row) => (
              <tr key={row} className="border-b">
                {Array.from({ length: 7 }).map((_, col) => (
                  <td key={col} className="px-6 py-5">
                    <Skeleton height="18px" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const hasData = data && data.length > 0;

  // Get columns from data
  const columns = hasData ? Object.keys(data[0]) : [];

  // Custom empty template - centered in table
  const emptyTemplate = () => {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 w-full h-full">
        {emptyIcon && (
          <div className="mb-4 text-gray-300 text-7xl">{emptyIcon}</div>
        )}
        <p className="text-gray-500 text-lg font-semibold">{emptyMessage}</p>
        <p className="text-gray-400 text-sm mt-2">
          Try adjusting your filters or search
        </p>
      </div>
    );
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 shadow-md bg-white">
      <DataTable
        value={data || []}
        paginator={hasData && (data?.length || 0) > 10}
        rows={10}
        rowsPerPageOptions={[10, 20, 50, 100, 200]}
        scrollable
        scrollHeight="400px"
        responsiveLayout="scroll"
        className="w-full text-left border-collapse"
        emptyMessage={emptyTemplate}
        style={{ minHeight: hasData ? "auto" : "400px" }}
        rowClassName={() =>
          "hover:bg-gray-50/70 transition-colors duration-150"
        }
        pt={{
          paginator: {
            root: {
              className: `flex items-center justify-center p-4 gap-4 bg-gray-50 border-t border-gray-100 gap-2 text-sm text-gray-600 ${
                !hasData ? "hidden" : ""
              }`,
            },
            prevPageButton: {
              className:
                "p-2 rounded-lg hover:bg-gray-200 text-gray-700 transition",
            },
            nextPageButton: {
              className:
                "p-2 rounded-lg hover:bg-gray-200 text-gray-700 transition",
            },
            firstPageButton: {
              className:
                "p-2 rounded-lg hover:bg-gray-200 text-gray-700 transition",
            },
            lastPageButton: {
              className:
                "p-2 rounded-lg hover:bg-gray-200 text-gray-700 transition",
            },
            pages: { className: "flex gap-1 gap-4" },
            pageButton: ({ context }: any) => ({
              className: `px-3 py-1.5 rounded-md text-sm font-medium transition ${
                context.active
                  ? "bg-blue-600 text-blue-600 !p-2 shadow-md ring-1 ring-blue-700 scale-105"
                  : "text-blue-700 hover:bg-blue-200 border border-transparent !p-2"
              }`,
            }),
          },
        }}
      >
        {hasData ? (
          columns.map((col) => (
            <Column
              key={col}
              field={col}
              header={col}
              sortable
              headerClassName="bg-gray-50 text-gray-700 font-semibold px-6 py-4 border-b border-gray-200 sticky top-0 z-10 whitespace-nowrap"
              className="px-6 py-5 border-b border-gray-200 text-gray-600 align-top leading-relaxed min-w-[250px]"
            />
          ))
        ) : (
          // Just one column to show empty state
          <Column
            field="empty"
            header=""
            body={emptyTemplate}
            className="px-6 py-5 border-b border-gray-200"
            headerClassName="bg-gray-50 text-gray-700 font-semibold px-6 py-4 border-b border-gray-200 sticky top-0 z-10"
          />
        )}
      </DataTable>
    </div>
  );
};

export default CommonTable;
