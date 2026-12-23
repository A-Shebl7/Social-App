import axios from "axios";
import type { LogDataType } from "../scheme/Log.scheme";

export async function signin(formData: LogDataType) {
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/users/signin`,
    formData,
  );
  return data;
}
