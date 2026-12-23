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
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
}
