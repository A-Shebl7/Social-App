import axios from "axios";

export async function getPostDetails(postId: string): Promise<any> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error();
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${postId}`,
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
  return data;
}
