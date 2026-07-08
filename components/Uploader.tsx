"use client"
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";


const Uploader = () => {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Only one file allowed
    const uploadedFile = acceptedFiles[0];
    setFile(uploadedFile);
    console.log(file,"testFile")
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "application/vnd.ms-excel": [".xls"],
    },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-gray-400 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 transition"
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-blue-600 font-medium">Drop your CSV/Excel file here…</p>
      ) : (
        <p className="text-gray-600">Drag & drop or click to upload (CSV/Excel only)</p>
      )}

      {file && (
        <div className="mt-4">
          <p className="font-semibold">Selected File:</p>
          <p className="text-gray-700">{file.name}</p>
        </div>
      )}
    </div>
  );
}

export default Uploader







