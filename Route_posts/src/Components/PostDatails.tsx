import { useContext, useId, useRef } from "react";
import { Link, useParams } from "react-router";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { Globe, MoreHorizontal, ThumbsUp, MessageCircle, Share2, X } from "lucide-react";
import { UserContext } from "../Context/UserContext";
import { getSinglePost } from "../Services/PostServices";
import { getCommentsPage } from "../Services/CommentServices";
import type { PostI } from "../types/post";
import PostSkeleton from "./PostSkeleton";
import CommentItem from "./Comment/CommentItem";
import CommentForm from "./Comment/CommentForm";

export default function PostDetails() {
  const { id } = useParams();
  if (!id) return <Link to="/feed">Back to feed</Link>;
  return <Details key={id} postId={id} />;
}

function Details({ postId }: { postId: string }) {
  const { user } = useContext(UserContext);
  const inputId = useId();
  const commentSection = useRef<HTMLElement>(null);
  const queryClient = useQueryClient();

  function refreshComments() {
    void queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
    void queryClient.invalidateQueries({ queryKey: ["PostDetails", postId] });
    void queryClient.invalidateQueries({ queryKey: ["allPosts"] });
    void queryClient.invalidateQueries({ queryKey: ["myPosts"] });
  }

  const postQuery = useQuery({
    queryKey: ["PostDetails", postId],
    queryFn: () => getSinglePost(postId),
    select: (response): PostI => response.data.data.post,
    retry: false,
  });

  const commentsQuery = useInfiniteQuery({
    queryKey: ["postComments", postId],
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) => getCommentsPage(postId, pageParam, signal),
    getNextPageParam: (page) => page.nextPage,
    retry: false,
  });

  if (postQuery.isPending) return <PostSkeleton />;
  const post = postQuery.data;
  if (!post) {
    return (
      <div role="alert" className="mx-auto max-w-xl p-6 text-slate-700">
        <p>Could not load this post.</p>
        <button
          type="button"
          onClick={() => void postQuery.refetch()}
          className="mr-4 text-blue-700"
        >
          Try again
        </button>
        <Link to="/feed">Back to feed</Link>
      </div>
    );
  }

  const displayPost = post.sharedPost || post;
  const comments = commentsQuery.data?.pages.flatMap((page) => page.comments) ?? [];

  return (
    <div className="flex items-start gap-2 bg-gray-100 p-2 sm:gap-3 sm:p-4">
      <Link
        to="/feed"
        aria-label="Close"
        className="mt-2 shrink-0 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300"
      >
        <X className="h-5 w-5" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-white shadow-sm lg:h-[calc(100vh-7rem)] lg:flex-row">
        <div className="flex min-w-0 flex-1 items-center justify-center bg-gray-500">
          {displayPost.image ? (
            <img
              src={displayPost.image}
              alt="Post attachment"
              className="max-h-[48vh] max-w-full object-contain lg:max-h-full"
            />
          ) : (
            <p className="hidden p-6 text-center text-xl text-white lg:block">
              This post does not contain an image
            </p>
          )}
        </div>

        <div className="flex min-h-0 w-full flex-col border-l border-gray-200 lg:max-w-md">
          <div className="flex items-start gap-3 border-b border-gray-200 p-4">
            <img
              src={post.user.photo}
              alt={post.user.name}
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[15px] font-semibold text-gray-900">{post.user.name}</h3>
              <p className="truncate text-sm text-gray-500">@{post.user.username}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-1 text-xs text-gray-500">
                <span>{new Date(post.createdAt).toLocaleString()}</span>
                <span>·</span>
                <Globe className="h-3 w-3" />
                <span>{post.privacy}</span>
              </div>
            </div>
            <button
              type="button"
              className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
              aria-label="More options"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-4 p-3 sm:p-4 lg:overflow-y-auto">
            {post.body && (
              <p
                dir="auto"
                className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-gray-900"
              >
                {post.body}
              </p>
            )}
            {post.sharedPost && (
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 p-3">
                  <img
                    src={post.sharedPost.user.photo}
                    alt=""
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">
                      {post.sharedPost.user.name}
                    </h4>
                    <p className="text-xs text-gray-500">@{post.sharedPost.user.username}</p>
                  </div>
                </div>
                {post.sharedPost.body && (
                  <p dir="auto" className="break-words px-3 pb-3 text-sm text-gray-800">
                    {post.sharedPost.body}
                  </p>
                )}
                {post.sharedPost.image && (
                  <img
                    src={post.sharedPost.image}
                    alt="Shared post"
                    className="max-h-80 w-full object-cover"
                  />
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-1 py-2.5 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-white">
                  <ThumbsUp className="h-3 w-3 fill-white" />
                </span>
                <span>{post.likesCount}</span>
              </div>
              <div className="flex gap-3">
                <span>
                  {post.commentsCount} {post.commentsCount === 1 ? "comment" : "comments"}
                </span>
                <span>{post.sharesCount} shares</span>
              </div>
            </div>

            <div className="flex border-y border-gray-200 py-1 text-xs font-medium text-gray-600 sm:text-sm">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-1 rounded-lg py-2 hover:bg-gray-100"
              >
                <ThumbsUp size={17} /> Like
              </button>
              <button
                type="button"
                onClick={() => document.getElementById(inputId)?.focus()}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg py-2 hover:bg-gray-100"
              >
                <MessageCircle size={17} /> Comment
              </button>
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-1 rounded-lg py-2 hover:bg-gray-100"
              >
                <Share2 size={17} /> Share
              </button>
            </div>

            <section ref={commentSection} aria-label="Comments" className="space-y-4">
              {commentsQuery.isPending && (
                <p role="status" className="text-center text-sm text-slate-500">
                  Loading comments...
                </p>
              )}
              {commentsQuery.isSuccess && !comments.length && (
                <p className="text-center text-sm text-slate-500">No comments yet.</p>
              )}
              {comments.map((comment) => (
                <CommentItem key={comment._id} postId={post._id} comment={comment} onChanged={refreshComments} />
              ))}
              {commentsQuery.isError && (
                <div role="alert" className="text-sm text-red-700">
                  <p>Could not load comments.</p>
                  <button
                    type="button"
                    className="font-medium underline"
                    disabled={commentsQuery.isFetching}
                    onClick={() =>
                      void (commentsQuery.isFetchNextPageError
                        ? commentsQuery.fetchNextPage()
                        : commentsQuery.refetch())
                    }
                  >
                    Try again
                  </button>
                </div>
              )}
              {commentsQuery.hasNextPage && !commentsQuery.isError && (
                <button
                  type="button"
                  disabled={commentsQuery.isFetching}
                  className="py-2 text-sm font-semibold text-blue-700 hover:underline disabled:opacity-50"
                  onClick={() => void commentsQuery.fetchNextPage()}
                >
                  {commentsQuery.isFetchingNextPage ? "Loading..." : "Load more comments"}
                </button>
              )}
            </section>
          </div>

          <div className="flex shrink-0 items-start gap-2 border-t border-gray-200 p-3">
            {user?.photo && (
              <img
                src={user.photo}
                alt="You"
                className="hidden h-8 w-8 rounded-full object-cover sm:block"
              />
            )}
            <CommentForm
              key={user?._id}
              postId={post._id}
              inputId={inputId}
              onSaved={() => {
                refreshComments();
                commentSection.current?.scrollIntoView?.({ block: "nearest" });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
