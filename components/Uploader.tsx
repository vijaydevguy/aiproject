"use client";

interface UploaderProps {
  file: File | null;
  getRootProps: any;
  getInputProps: any;
  isDragActive: boolean;
  loading?: boolean;
  className?: string;
}

const Uploader = ({
  file,
  getRootProps,
  getInputProps,
  isDragActive,
  className,
  loading,
}: UploaderProps) => {
  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition 
        ${isDragActive ? "border-blue-600 bg-blue-50" : "border-gray-400 hover:bg-gray-50"} 
        ${className}`}
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-blue-600 font-medium">
          You’re about to drop your file…
        </p>
      ) : (
        <p className="text-gray-600">
          Drag & drop <br /> (or) <br /> click to upload <br />{" "}
          <span className="text-[14px]">(CSV/Excel only)</span>
        </p>
      )}
    </div>
  );
};

export default Uploader;
