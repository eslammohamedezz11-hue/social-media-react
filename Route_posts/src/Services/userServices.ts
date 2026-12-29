import axios from "axios";
import type { UserResponseI } from "../types/user";

export async function getMyProfile(){
const data = await axios.get<UserResponseI>(`https://route-posts.routemisr.com/users/profile-data`,{
    headers:{
        Authorization:`Bearer ${localStorage.getItem("userToken")}`,
    }
})
return data
}