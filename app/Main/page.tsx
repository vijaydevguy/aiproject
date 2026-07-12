"use client";
import useUploader from "@/hooks/useUploader";
import Uploader from "@/components/Uploader";
import CommonTable from "@/components/CommonTable";
import useImport from "@/hooks/useImport";
import { useState, useEffect } from "react";
import UploadModal from "@/components/UploadModal";
import ViewLeadsModal from "@/components/ViewLeadsModal";
import { Button } from "primereact/button";
import { getLeadsByImport } from "@/services/importService";
import { useTheme } from "@/context/ThemeContext";

const Main = () => {
  const { file, data, getRootProps, getInputProps, isDragActive } =
    useUploader();

  const { loading, handleImport, imports, fetchLoad, fetchImports } =
    useImport();

  const [visible, setVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedImport, setSelectedImport] = useState<any>(null);

  const { theme, toggleTheme } = useTheme();


  // Eye icon — open leads modal
  const handleView = (row: any) => {
    setSelectedImport(row);
    setViewModalVisible(true);
  };

  // Download icon — download leads as CSV
  const handleDownload = async (row: any) => {
    try {
      const res = await getLeadsByImport(row._id);
      const leads: any[] = res.data || [];

      if (!leads.length) return;

      const headers = Object.keys(leads[0]).filter((k) => k !== "__v");
      const csvRows = [
        headers.join(","),
        ...leads.map((lead) =>
          headers
            .map((h) => {
              const val = lead[h] ?? "";
              // Wrap in quotes if it contains comma or newline
              return `"${String(val).replace(/"/g, '""')}"`;
            })
            .join(",")
        ),
      ];

      const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${row.fileName?.replace(/\.[^.]+$/, "") ?? "leads"}_export.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed", err);
    }
  };
  

  return (
    <div className="px-[5%] py-12 overflow-x-clip flex flex-col gap-6 bg-gray-50 dark:bg-gray-950 min-h-screen text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row gap-4 items-center justify-between">
          <h2 className="text-[20px] font-bold text-gray-800 dark:text-gray-100">All CRM Details</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 shadow-sm"
              title="Toggle Theme"
            >
              <i className={`pi ${theme === 'dark' ? 'pi-sun' : 'pi-moon'} text-lg`} />
            </button>
            <Button
              autoFocus
              onClick={() => setVisible(true)}
              className={`rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50 flex items-center gap-2 ${!file || loading ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              Import CSV/Excel
            </Button>
          </div>
        </div>
        
        <CommonTable
          data={imports}
          loading={fetchLoad}
          emptyMessage="No CSV files imported yet."
          onView={handleView}
          onDownload={handleDownload}
          canAction={(row) => row.importedRows > 0}
        />
      </div>

      <UploadModal
        visible={visible}
        setVisible={setVisible}
        loading={loading}
        file={file}
        handleImport={handleImport}
        data={data}
        getRootProps={getRootProps}
        getInputProps={getInputProps}
      />

      <ViewLeadsModal
        visible={viewModalVisible}
        onHide={() => setViewModalVisible(false)}
        importRecord={selectedImport}
      />
    </div>
  );
};

export default Main;
