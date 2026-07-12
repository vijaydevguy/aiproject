import { useState } from "react";
import { importFile } from "@/services/importService";

const useImport = () => {

    const [loading, setLoading] = useState(false);

    const [response, setResponse] = useState<any>(null);

    const [error, setError] = useState("");

    const handleImport = async (file: File) => {

        try {

            setLoading(true);

            setError("");

            const res = await importFile(file);

            setResponse(res);

        } catch (err: any) {

            setError(
                err.response?.data?.message || "Import failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return {
        loading,
        response,
        error,
        handleImport,
    };
};

export default useImport;