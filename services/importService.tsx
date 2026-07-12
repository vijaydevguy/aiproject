import axios from "axios";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
const API_URL = `${backendUrl}/api/import`;
console.log(API_URL)
// const API_URL = "http://localhost:5000/api/import";

export const importFile = async (file: File) => {
  const formData = new FormData();

  formData.append("file", file);

  console.log(formData.entries(),"formData")
  console.log(API_URL,"APIURL")

  const response = await axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
