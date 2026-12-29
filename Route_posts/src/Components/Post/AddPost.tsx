import { Input, Spinner } from "@heroui/react";
import { Lock, ChevronDown, Image, Smile, Send, X } from "lucide-react";
import { useContext, useState } from "react";
import { createPost } from "../../Services/PostServices";
import { UserContext } from "../../Context/UserContext";

export default function AddPost({
  getPosts,
}: {
  getPosts: () => Promise<unknown>;
}) {
    const { user } = useContext(UserContext);

const [postBody,setPostBody] = useState('')
const [PostImage, setPostImage] = useState<File|null>()
const [imageURL, setImageURL] = useState<string>('')
const [IsLoading, setIsLoading] = useState(false)

function handleImage(e) {
  console.log(e.target.files[0]);
  setPostImage(e.target.files[0])
  console.log(URL.createObjectURL(e.target.files[0]));
  setImageURL(URL.createObjectURL(e.target.files[0]))
}


async function sendMyPost(){
  setIsLoading(true)
  const myFormData = new FormData

  if(postBody){
  myFormData.append('body',postBody)
  }
  if(PostImage){
  myFormData.append('image',PostImage)
  }


  try {
  const { data } = await createPost(myFormData);

  setPostBody("");
  setPostImage(null);
  setImageURL("");

  await getPosts();

} catch (error) {
  console.log(error);
} finally {
  setIsLoading(false);
}
}

  return (
    <div className="rounded-3xl bg-white shadow-lg mb-5">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-3">
        <img
          src={user?.photo}
          alt="profile"
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-900">{user?.name}</p>

          {/* Privacy */}
          <button className="mt-1 flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200">
            <Lock size={12} />
            Only me
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Composer */}
      <div className="px-4 pb-3">
        <textarea
        value={postBody}
        onChange={(e)=> setPostBody(e.target.value)}
          placeholder="What's on your mind, mostafa?"
          rows={4}
          className="w-full resize-none rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
</div>
        {PostImage && 
  <div className="relative mt-3 overflow-hidden rounded-2xl border border-slate-200">
    <img
      src={imageURL}
      alt={imageURL}
      className="max-h-80 w-full object-contain bg-slate-50"
    />
    <button
      type="button"
      className="absolute right-2 top-2 z-10  rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
    >
      <X size={18} onClick={()=>{setImageURL(''); setPostImage(null)}} />
    </button>
        
  </div>}

      <div className="mx-4 border-t border-slate-200" />

      {/* Actions */}
      <div className="flex items-center justify-between px-2 py-2">
        <div className="flex items-center">
          <label className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <Image size={18} className="text-green-500" />
           Photo/video
            <input type="file" className="hidden" onChange={(e)=>handleImage(e)}/> 
           </label>

          <button className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Smile size={18} className="text-amber-400" />
            Feeling/activity
          </button>
        </div>



        <button
          type="button"
          onClick={sendMyPost}
          disabled={IsLoading}
          className="mr-2 flex min-w-24 items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 disabled:cursor-wait"
        >
          {IsLoading ? (
            <Spinner color="current" size="sm" />
          ) : (
            <>
              Post
              <Send size={16} />
            </>
          )}
        </button>

      </div>
    </div>
  );
}
