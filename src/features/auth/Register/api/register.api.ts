import axios from "axios";
import type { registerDataType } from "../schema/Reg.scheme";

export async function signup(formData:registerDataType)
{
    const {data}= await axios.post(`https://route-posts.routemisr.com/users/signup`,formData)
    return data
}