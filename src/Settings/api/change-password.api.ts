import axios from "axios";

export async function changePassword({
  password,
  newPassword,
}: {
  password: string;
  newPassword: string;
}) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("No auth token found");

  const { data } = await axios.patch(
    `https://route-posts.routemisr.com/users/change-password`,
    { password, newPassword },
    {
      headers: {
        AUTHORIZATION: `Bearer ${token}`,
      },
    },
  );
  return data;
}
