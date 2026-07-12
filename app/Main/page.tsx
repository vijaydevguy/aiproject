"use client";
import useUploader from "@/hooks/useUploader";
import Uploader from "@/components/Uploader";
import CommonTable from "@/components/CommonTable";
import useImport from "@/hooks/useImport";
import { useState } from "react";
import UploadModal from "@/components/UploadModal";
import { Button } from "primereact/button";

const Main = () => {
  const { file, data, getRootProps, getInputProps, isDragActive } =
    useUploader();

  const { loading, handleImport, imports, fetchLoad, fetchImports } =
    useImport();

  // console.log(process.env.NEXT_PUBLIC_BACKEND_URL, "UR:");

  const [visible, setVisible] = useState(false);

  return (
    <div className="px-[5%] py-12 overflow-x-clip flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row gap-4 items-center justify-between">
          <h2 className="text-[20px] font-bold ">All CRM Details</h2>
          <Button
            autoFocus
            onClick={() => setVisible(true)}
            className={`mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50 flex items-center gap-2 ${!file || loading ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            Import CSV/Excel
          </Button>
        </div>
        <CommonTable
          data={imports}
          loading={fetchLoad}
          emptyMessage="No CSV files imported yet."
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
    </div>
  );
};

export default Main;
