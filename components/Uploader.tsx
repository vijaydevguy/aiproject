"use client"
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import * as XLSX from "xlsx";


const Uploader = () => {
  const [file, setFile] = useState<File | null>(null);
   const [data, setData] = useState<any[]>([]);

  const onDrop = useCallback(async(acceptedFiles: File[]) => {
    // Only one file allowed
    const uploadedFile = acceptedFiles[0];
    setFile(uploadedFile);
    console.log(file,"testFile")

    if(!file) return;
    
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array" });

     // Take the first sheet
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    setData(jsonData);
    console.log(data,"testfileBuffer")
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







