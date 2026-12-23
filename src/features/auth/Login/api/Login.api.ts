import axios from "axios";
import type { LogDataType } from "../scheme/Log.scheme";

export async function signin(formData:LogDataType)
{
    const {data}= await axios.post(`https://route-posts.routemisr.com/users/signin`,formData)
    return data
}