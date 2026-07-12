"use client";
import { useEffect, useState } from "react";
import { Dialog } from "primereact/dialog";
import { getLeadsByImport } from "@/services/importService";
import CommonTable from "./CommonTable";

interface ViewLeadsModalProps {
  visible: boolean;
  onHide: () => void;
  importRecord: any | null;
}

const ViewLeadsModal = ({ visible, onHide, importRecord }: ViewLeadsModalProps) => {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!visible || !importRecord?._id) return;

    const fetchLeads = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await getLeadsByImport(importRecord._id);
        setLeads(res.data || []);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch leads");
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, [visible, importRecord]);

  const handleHide = () => {
    setLeads([]);
    setError("");
    onHide();
  };

  return (
    <Dialog
      header={
        importRecord ? (
          <div className="flex items-center gap-3">
            <i className="pi pi-file-excel text-green-500 text-xl" />
            <span className="text-lg font-bold text-gray-800">
              {importRecord.fileName}
            </span>
            <span className="text-sm text-gray-400 font-normal">
              · {importRecord.importedRows ?? 0} leads
            </span>
          </div>
        ) : (
          "View Leads"
        )
      }
      visible={visible}
      onHide={handleHide}
      maskStyle={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      className="bg-white p-4 border-2 border-gray-200 rounded-2xl gap-6 w-[95vw] max-w-[1200px] h-[90vh] flex flex-col"
      headerClassName="pb-4 border-b border-gray-100"
      blockScroll
      dismissableMask
    >
      <div className="flex-1 overflow-hidden pt-4">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}
        <CommonTable
          data={leads}
          loading={loading}
          emptyMessage="No leads found for this import."
        />
      </div>
    </Dialog>
  );
};

export default ViewLeadsModal;
