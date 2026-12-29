import { useContext, useState } from "react";
import { Button, Dropdown, Label } from "@heroui/react";
import {
  Globe,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Share2,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import type { PostI } from "../../types/post";
import { UserContext } from "../../Context/UserContext";
import EditPost from "./EditPost";
import CommentItem from "../Comment/CommentItem";
import { deletePost } from "../../Services/PostServices";

type PostCardProps = {
  post: PostI;
  getPosts: () => Promise<void>;
};

export default function PostCard({ post, getPosts }: PostCardProps) {
  const { user } = useContext(UserContext);
  const [isShowingEdit, setIsShowingEdit] = useState(false);

  const detailsPath = `/postdetails/${post._id}`;
  const topComment = post.topComment;
  const queryClient = useQueryClient();

  function refreshComments() {
    void queryClient.invalidateQueries({ queryKey: ["postComments", post._id] });
    void queryClient.invalidateQueries({ queryKey: ["PostDetails", post._id] });
    void queryClient.invalidateQueries({ queryKey: ["allPosts"] });
    void queryClient.invalidateQueries({ queryKey: ["myPosts"] });
  }

  async function deleteMyPost() {
    try {
      await deletePost(post._id);
      await getPosts();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="mb-5 rounded-3xl bg-white shadow-lg">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-3">
        <img
          src={post.user.photo}
          alt={post.user.name}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-900">{post.user.name}</p>
          <p className="text-xs text-slate-400">@{post.user.username}</p>

          <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
            <span>
              {new Date(post.createdAt).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
            <span>·</span>
            <Globe size={12} />
            <span>{post.privacy}</span>
          </div>
        </div>

        {user && post.user._id === user._id && (
          <Dropdown>
            <Button aria-label="Menu" variant="ghost">
              <MoreHorizontal size={20} />
            </Button>

            <Dropdown.Popover>
              <Dropdown.Menu aria-label="Post options">
                <Dropdown.Item
                  id="edit-post"
                  textValue="Edit Post"
                  onClick={() => setIsShowingEdit(true)}
                >
                  <Label>Edit Post</Label>
                </Dropdown.Item>

                <Dropdown.Item
                  id="delete-post"
                  textValue="Delete Post"
                  variant="danger"
                  onClick={deleteMyPost}
                >
                  <Label>Delete Post</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        )}
      </div>

      {/* Post content */}
      {isShowingEdit ? (
        <EditPost
          post={post}
          setIsShowingEidt={setIsShowingEdit}
          getPosts={getPosts}
        />
      ) : (
        <>
          {post.body && (
            <div className="px-4 pb-3 text-sm leading-6 text-slate-800">
              {post.body}
            </div>
          )}

          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="max-h-[500px] w-full object-cover"
            />
          )}
        </>
      )}

      {/* Shared post */}
      {post.sharedPost && (
        <div className="mx-4 mb-3 overflow-hidden rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2 p-3">
            <img
              src={post.sharedPost.user.photo}
              alt={post.sharedPost.user.name}
              className="h-9 w-9 rounded-full object-cover"
            />

            <div>
              <p className="text-sm font-bold text-slate-900">
                {post.sharedPost.user.name}
              </p>
              <p className="text-xs text-slate-400">
                @{post.sharedPost.user.username}
              </p>
            </div>
          </div>

          {post.sharedPost.body && (
            <p className="px-3 pb-3 text-sm text-slate-800">
              {post.sharedPost.body}
            </p>
          )}

          {post.sharedPost.image && (
            <img
              src={post.sharedPost.image}
              alt="Shared post"
              className="max-h-[400px] w-full object-cover"
            />
          )}
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500">
            <ThumbsUp size={12} className="text-white" fill="white" />
          </span>
          <span>{post.likesCount} likes</span>
        </div>

        <div className="flex gap-3">
          <span>{post.commentsCount} {post.commentsCount === 1 ? "comment" : "comments"}</span>
          <span>{post.sharesCount} shares</span>
        </div>
      </div>

      <div className="mx-4 border-t border-slate-200" />

      {/* Actions */}
      <div className="flex items-center justify-around px-2 py-1">
        <button
          type="button"
          className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ThumbsUp size={18} />
          Like
        </button>

        <Link
          to={detailsPath}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <MessageCircle size={18} />
          Comment
        </Link>

        <button
          type="button"
          className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <Share2 size={18} />
          Share
        </button>
      </div>

      <div className="mx-4 border-t border-slate-200" />

      <div className="p-4">
        {topComment && (
          <div className="mb-3">
            <CommentItem key={topComment._id} postId={post._id} comment={topComment} onChanged={refreshComments} />
          </div>
        )}

        <Link
          to={detailsPath}
          className="block cursor-pointer text-sm font-medium text-gray-500 transition-colors hover:text-blue-600 hover:underline"
        >
          {post.commentsCount > 0 ? "View all comments" : "View post details"}
        </Link>
      </div>
    </div>
  );
}
