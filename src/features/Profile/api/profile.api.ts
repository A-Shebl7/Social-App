import axios from "axios";
import type { ProfileResponse } from "../interfaces/profile.interface";

export async function getProfile(userId: string): Promise<ProfileResponse> {
  const token = localStorage.getItem(`userToken`);
  const { data } = await axios.get(
    `${import.meta.env.VITE_API_URL}/users/${userId}/profile`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
