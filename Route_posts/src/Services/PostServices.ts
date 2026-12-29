import axios from "axios";
import type { PostsResponseI } from "../types/post";

export async function getAllPosts() {
  const { data } = await axios.get<PostsResponseI>(
    "https://route-posts.routemisr.com/posts?limit=40",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    }
  );

  console.log(data);

  return data;
}
export async function getSinglePost(id:string){

    const data = await axios.get<PostsResponseI>('https://route-posts.routemisr.com/posts/'+id,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem('userToken')}`
        },
        // params:{
        //     limit :10,
        // }
    })
    return data
}


export async function createPost(FormData:FormData){

    const data = await axios.post('https://route-posts.routemisr.com/posts/',
        FormData,
        {
        headers:{
            Authorization:`Bearer ${localStorage.getItem('userToken')}`
        },
       
    })
    return data
}
export async function updatePost(id:string,FormData:FormData){

    const data = await axios.put('https://route-posts.routemisr.com/posts/'+id,
        FormData,
        {
        headers:{
            Authorization:`Bearer ${localStorage.getItem('userToken')}`
        },
       
    })
    return data
}

export async function deletePost(id:string){

    const data = await axios.delete('https://route-posts.routemisr.com/posts/'+id,
        
        {
        headers:{
            Authorization:`Bearer ${localStorage.getItem('userToken')}`
        },
       
    })
    return data
}
