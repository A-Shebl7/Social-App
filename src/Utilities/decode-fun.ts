import { jwtDecode } from "jwt-decode";

type decodeToken = {
  user: string;
};

export function DecodeFun(): string | null {
  const token = localStorage.getItem(`userToken`);
  if (!token) return null;
  try {
    return jwtDecode<decodeToken>(token).user;
  } catch {
    return null;
  }
}
