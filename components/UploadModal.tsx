import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import CommonTable from "./CommonTable";
import Uploader from "./Uploader";

const UploadModal = ({
  visible,
  setVisible,
  loading,
  file,
  handleImport,
  data,
  getRootProps,
  getInputProps,
  isDragActive,
}: any) => {
  const footerContent = (
    <div className="flex justify-end gap-4">
      <Button
        onClick={() => setVisible(false)}
        disabled={loading}
        className={`mt-5 rounded-lg border text-orange-600 border-orange-600 px-6 py-3 disabled:opacity-50 flex items-center gap-2 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
      >
        {loading && (
          <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
        )}
        Cancel
      </Button>

      <Button
        autoFocus
        onClick={(e) => {
          e.stopPropagation();
          if (file) {
            handleImport(file,setVisible);
          }
        }}
        disabled={loading || !file}
        className={`mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50 flex items-center gap-2 ${!file || loading ? "cursor-not-allowed" : "cursor-pointer"}`}
      >
        {loading && (
          <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
        )}

        {loading ? "Importing..." : "Confirm Import"}
      </Button>
    </div>
  );

  return (
    <div className="card flex justify-content-center">
      {/* <Button
        label="Show"
        icon="pi pi-external-link"
        onClick={() => setVisible(true)}
      /> */}
      <Dialog
        header="Header"
        visible={visible}
        // style={{ width: "50vw" }}
        onHide={() => setVisible(false)}
        footer={footerContent}
        headerClassName="text-[20px] font-bold"
        className="bg-white p-4 border-2 border-gray-200 rounded-2xl gap-6 w-[90vw] md:w-[70vw] h-[90vh] flex flex-col "
        // maskClassName="bg-black/20"
        maskStyle={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        blockScroll={true}
        dismissableMask={true}
      >
        {!file && (
          <Uploader
            file={file}
            loading={loading}
            // onImport={() => {
            //   if (file) {
            //     handleImport(file);
            //   }
            // }}
            getRootProps={getRootProps}
            getInputProps={getInputProps}
            isDragActive={isDragActive}
            className={"h-full flex flex-col items-center justify-center"}
          />
        )}

        {file && <CommonTable data={data} />}
      </Dialog>
    </div>
  );
};

export default UploadModal;
