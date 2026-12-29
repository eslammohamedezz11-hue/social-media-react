import axios from "axios";

export async function sendRedisterData(userData) {
    
    try {
  let {data} =await axios.post('https://route-posts.routemisr.com/users/signup',userData)
console.log(data);

return data

}catch (error) {
  if (axios.isAxiosError(error)) {
    console.log(error.response?.data);
  }
}
}
export async function sendLoginData(userData) {
    
    try {
  let {data} =await axios.post('https://route-posts.routemisr.com/users/signin',userData)
console.log(data);

return data

}catch (error) {
console.log(error)
}
}