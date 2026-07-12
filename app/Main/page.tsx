"use client";
import useUploader from "@/hooks/useUploader";
import Uploader from "@/components/Uploader";
import CommonTable from "@/components/CommonTable";
import useImport from "@/hooks/useImport";

const Main = () => {
  const { file, data, getRootProps, getInputProps, isDragActive } =
    useUploader();

  const { loading, handleImport } = useImport();

  console.log(process.env.NEXT_PUBLIC_BACKEND_URL,"UR:")

  return (
    <div className="px-[5%] py-12 overflow-x-clip flex flex-col gap-6">
      {/* Pass dropzone props to Uploader */}
      <Uploader
    file={file}
    loading={loading}
    onImport={() => {
        if (file) {
            handleImport(file);
        }
    }}
    getRootProps={getRootProps}
    getInputProps={getInputProps}
    isDragActive={isDragActive}
/>

      {/* Pass parsed data to CommonTable */}
      <CommonTable data={data} 
      />
    </div>
  );
};

export default Main;
