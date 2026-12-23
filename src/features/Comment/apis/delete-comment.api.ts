import axios from "axios";

export async function deleteComment({
  postId,
  commentId,
}: {
  postId: string;
  commentId: string;
}): Promise<any> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error(``);

  return await axios.delete(
    `${import.meta.env.VITE_API_URL}/posts/${postId}/comments/${commentId}`,
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
}
