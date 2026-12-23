import axios from "axios";
import type { LikeRes } from "../interface/Like.interface";

export async function likePost(userId: string): Promise<LikeRes> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error();
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${userId}/like`,
    null,
    { headers: { AUTHORIZATION: `Bearer ${token}` } },
  );
  return data;
}
