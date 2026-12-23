import axios from "axios";

export async function updateComment({
  postId,
  commentId,
  formData,
}: {
  postId: string;
  commentId: string;
  formData: FormData;
}) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("No auth token found");

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    formData,
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
  return data;
}
