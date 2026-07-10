"use client"
import useUploader from "@/hooks/useUploader";
import Uploader from "@/components/Uploader";
import CommonTable from "@/components/CommonTable";

const Main = () => {
  const { file, data, getRootProps, getInputProps, isDragActive } = useUploader();

  return (
    <div className="px-[5%] py-12 overflow-x-clip flex flex-col gap-6">
      {/* Pass dropzone props to Uploader */}
      <Uploader 
        file={file}
        getRootProps={getRootProps}
        getInputProps={getInputProps}
        isDragActive={isDragActive}
      />

      {/* Pass parsed data to CommonTable */}
      <CommonTable data={data} />
    </div>
  );
};

export default Main;
