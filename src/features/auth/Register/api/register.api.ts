import axios from "axios";
import type { registerDataType } from "../schema/Reg.scheme";

export async function signup(formData: registerDataType) {
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/users/signup`,
    formData,
  );
  return data;
}
