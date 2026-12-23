import axios from "axios";
import type { FeedRes } from "../interfaces/feed.interface";

export async function getFeed(): Promise<FeedRes> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error();
  const { data } = await axios.get(`https://route-posts.routemisr.com/posts`, {
    headers: {
      AUTHORIZATION: `Bearer ${token}`,
    },
  });
  return data;
}
