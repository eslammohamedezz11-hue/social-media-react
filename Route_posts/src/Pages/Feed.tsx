import { useEffect, useState } from "react";
import PostCard from "../Components/Post/PostCard";
import Sidebar from "../Components/Sidebar";
import SuggestionsSidebar from "../Components/SuggestionsSidebar";
import { getAllPosts } from "../Services/PostServices";
import type { PostI } from "../types/post";
import PostSkeleton from "../Components/PostSkeleton";
import AddPost from "../Components/Post/AddPost";
import { useQuery } from "@tanstack/react-query";

export default function Feed() {
  const {
    data: posts = [],
    isLoading,
    isError,
    error,
    isFetching,
    refetch:getPosts,
  } = useQuery({
    queryKey: ["allPosts"],
    queryFn: getAllPosts,
    retry: 3,
    retryOnMount: false,
    select: (post) => post?.data?.posts,
  });
 
  // const [posts, setPosts] = useState<PostI[]>([]);

  // async function getPosts() {
  //   try {
  //     const { data } = await getAllPosts();
  //     setPosts(data.data.posts);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  useEffect(() => {
    getPosts();
  }, []);

  return (
    <main>
      <title>Feed</title>
      {/* <h1 className="text-3xl text-center">is loading : {isLoading + ""}</h1>
      <h1 className="text-3xl text-center">is Error : {isError + ""}</h1>
      <h1 className="text-3xl text-center">Error : {error + ""}</h1>
      <h1 className="text-3xl text-center">isFetching : {isFetching + ""}</h1> */}

      <div className="mx-auto p-14">
        <div className="grid grid-cols-12 gap-5">
          {/* Left Sidebar */}
          <div className="col-span-3">
            <div className="sticky top-25">
              <Sidebar />
            </div>
          </div>

          {/* Feed Posts */}
          <div className="col-span-6">
          <AddPost getPosts={getPosts} />
            {isLoading ? (
              <PostSkeleton />
            ) : (
              posts.map((post) => (
                <PostCard getPosts={getPosts} key={post._id} post={post} />
              ))
            )}
          </div>

          {/* Right Sidebar */}
          <div className="col-span-3">
            <div className="sticky top-25">
              <SuggestionsSidebar />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
