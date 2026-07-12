"use client";

interface UploaderProps {
  file: File | null;
  getRootProps: any;
  getInputProps: any;
  isDragActive: boolean;
  loading?: boolean;
  onImport: () => void;
}

const Uploader = ({
  file,
  getRootProps,
  getInputProps,
  isDragActive,
  loading,
  onImport,
}: UploaderProps) => {
  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-gray-400 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 transition"
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-blue-600 font-medium">
          Drop your CSV/Excel file here…
        </p>
      ) : (
        <p className="text-gray-600">
          Drag & drop or click to upload (CSV/Excel only)
        </p>
      )}

      {file && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onImport();
          }}
          disabled={loading}
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50 flex items-center gap-2"
        >
          {loading && (
            <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
          )}

          {loading ? "Importing..." : "Confirm Import"}
        </button>
      )}
    </div>
  );
};

export default Uploader;
