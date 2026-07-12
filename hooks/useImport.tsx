import { useEffect, useState } from "react";
import { getImports, importFile } from "@/services/importService";

const useImport = () => {
  const [loading, setLoading] = useState(false);

  const [response, setResponse] = useState<any>(null);

  const [error, setError] = useState("");

  const [imports, setImports] = useState([]);

  const [fetchLoad, setFetchLoad] = useState(false);

  const fetchImports = async () => {
    try {
      setFetchLoad(true);

      const response = await getImports();

      setImports(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch imports");
    } finally {
      setFetchLoad(false);
    }
  };

  useEffect(() => {
    fetchImports();
  }, []);

  const handleImport = async (file: File, setVisible: any) => {
    try {
      setLoading(true);

      setError("");

      const res = await importFile(file);

      setResponse(res);

      // Refresh table after successful import
      await fetchImports();
    } catch (err: any) {
      setError(err.response?.data?.message || "Import failed");
    } finally {
      setLoading(false);
      setVisible(false);
    }
  };

  return {
    loading,
    response,
    error,
    handleImport,
    fetchImports,
    imports,
    fetchLoad,
  };
};

export default useImport;
