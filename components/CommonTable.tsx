import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

interface CommonTableProps {
  data: any[];
}

const CommonTable = ({ data }: CommonTableProps) => {
  if (!data || data.length === 0) return null;

  const columns = Object.keys(data[0]);

  return (
    <DataTable value={data} paginator rows={10} rowsPerPageOptions={[10, 20, 50, 100, 200]} scrollable scrollHeight="400px">
      {columns.map((col) => (
        <Column 
          key={col} 
          field={col} 
          header={col} 
          // Forces a solid background and stack layer to hide scrolling body text
          headerStyle={{ background: '#ffffff', zIndex: 1 }} 
        />
      ))}
    </DataTable>
  );
};

export default CommonTable;