import axios from "axios";
import type { CommentResponse } from "../interfaces/comment.response.api";

export async function getComments(id: string): Promise<CommentResponse> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error(``);

  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
  return data;
}
