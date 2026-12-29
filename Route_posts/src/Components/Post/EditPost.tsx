import { Image, Send, Smile, X } from "lucide-react";
// import logo from "../../assets/route.svg";
import { Input, Label, Spinner } from "@heroui/react";
import type { PostI } from "../../types/post";
import { useState, type SetStateAction } from "react";
import { updatePost } from "../../Services/PostServices";

export default function EditPost({
  post,
  getPosts,
  setIsShowingEidt,
}: {
  post: PostI;
  getPosts: () => Promise<void>;
  setIsShowingEidt: React.Dispatch<SetStateAction<boolean>>;
}) {
  const [postEditBody, setPostEditBody] = useState(post.body);
  const [editImagePre, setEditImagePre] = useState(post.image);
  const [PostImage, setPostImage] = useState<File | null>();
  const [IsLoading, setIsLoading] = useState(false);

  function handleImage(e) {
    // console.log(e.target.files[0]);
    setPostImage(e.target.files[0]);
    // console.log(URL.createObjectURL(e.target.files[0]));
    setEditImagePre(URL.createObjectURL(e.target.files[0]));
  }
  async function sendMyPost() {
    setIsLoading(true);
    const myFormData = new FormData();

    if (postEditBody) {
      myFormData.append("body", postEditBody);
    }
    if (PostImage) {
      myFormData.append("image", PostImage);
    }

    try {
      const { data } = await updatePost(post._id, myFormData);

      console.log(data);
      setPostEditBody("");
      setPostImage(null);
      setIsShowingEidt(false);
      setEditImagePre("");
      console.log(data);
      await getPosts();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="px-4 pb-3">
        <textarea
          value={postEditBody}
          onChange={(e) => setPostEditBody(e.target.value)}
          placeholder="What's on your mind, mostafa?"
          rows={4}
          className="w-full resize-none rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>

      {editImagePre && (
        <div className="relative mt-3 overflow-hidden rounded-2xl border border-slate-200">
          <img
            src={editImagePre}
            alt="Preview"
            className="max-h-80 w-full object-contain bg-slate-50"
          />

          <button
            type="button"
            className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="flex items-center justify-between px-2 py-2">
        <div className="flex items-center">
          <Label className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Image size={18} className="text-green-500" />
            Photo/video
            <Input
              onChange={(e) => handleImage(e)}
              type="file"
              accept="image/*"
              className="hidden"
            />
          </Label>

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
              Save
              <Send size={16} />
            </>
          )}
        </button>
      </div>
    </>
  );
}
