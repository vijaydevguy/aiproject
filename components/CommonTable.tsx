import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

interface CommonTableProps {
  data: any[];
}

const CommonTable = ({ data }: CommonTableProps) => {
  if (!data || data.length === 0) return null;

  const columns = Object.keys(data[0]);

  return (
    // 1. The outer wrapper handles the border radius, shadow, and clip boundaries
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 shadow-md bg-white">
      <DataTable
        value={data}
        paginator
        rows={10}
        rowsPerPageOptions={[10, 20, 50, 100, 200]}
        scrollable
        scrollHeight="400px"
        responsiveLayout="scroll"
        className="w-full text-left border-collapse"
        // 2. Row hover background color effect
        rowClassName={() =>
          "hover:bg-gray-50/70 transition-colors duration-150"
        }
        // 3. Complete Tailwind layout mapping for the bottom Paginator block
        pt={{
          paginator: {
            root: {
              className:
                "flex items-center justify-center p-4 bg-gray-50 border-t border-gray-100 gap-2 text-sm text-gray-600",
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
            pages: { className: "flex gap-1" },
            pageButton: ({ context }: any) => ({
              className: `px-3 py-1.5 rounded-md text-sm font-medium transition ${
                context.active
                  ? "bg-blue-600 text-white shadow-md ring-1 ring-blue-700 scale-105"
                  : "text-blue-700 hover:bg-blue-200 border border-transparent"
              }`,
            }),
          },
        }}
      >
        {columns.map((col) => (
          <Column
            key={col}
            field={col}
            header={col}
            sortable
            // Headings design with sticky support
            headerClassName="bg-gray-50 text-gray-700 font-semibold px-6 py-4 border-b border-gray-200 sticky top-0 z-10 whitespace-nowrap"
            // Row cell spacious layouts
            className="px-6 py-5 border-b border-gray-200 text-gray-600 align-top leading-relaxed min-w-[250px]"
          />
        ))}
      </DataTable>
    </div>
  );
};

export default CommonTable;
