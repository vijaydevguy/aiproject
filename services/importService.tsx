import axios from "axios";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
const API_URL = `${backendUrl}/api/import`;

export const getImports = async () => {
  const { data } = await axios.get(API_URL);

  return data;
};

export const getLeadsByImport = async (importId: string) => {
  const { data } = await axios.get(`${API_URL}/${importId}/leads`);

  return data;
};

export const importFile = async (file: File) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

