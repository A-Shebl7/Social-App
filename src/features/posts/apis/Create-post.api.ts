import axios from "axios";

export async function addPost(formData: FormData) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error();
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/posts`,
    formData,
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
  return data;
}
