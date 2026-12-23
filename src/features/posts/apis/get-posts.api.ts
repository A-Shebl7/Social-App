import axios from "axios";
import type { FeedRes } from "../../Feed/interfaces/feed.interface";

export async function getUserPosts(userId: string): Promise<FeedRes> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error();
  const { data } = await axios.get(
    `${import.meta.env.VITE_API_URL}/users/${userId}/posts`,
    { headers: { AUTHORIZATION: `Bearer ${token}` } },
  );
  return data;
}
