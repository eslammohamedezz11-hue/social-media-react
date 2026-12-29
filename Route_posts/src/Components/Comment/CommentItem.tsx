import { useContext, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { UserContext } from "../../Context/UserContext";
import { deleteComment, type PostComment } from "../../Services/CommentServices";
import EditComment from "./EditComment";

type Props = {
  postId: string;
  comment: PostComment;
  onChanged: () => void;
};

export default function CommentItem({ postId, comment, onChanged }: Props) {
  const { user } = useContext(UserContext);
  const [isEditing, setIsEditing] = useState(false);
  const author = comment.commentCreator;
  const isOwner = !!user?._id && user._id === comment.commentCreator?._id;

  const remove = useMutation({
    mutationFn: () => deleteComment(postId, comment._id),
    onSuccess: onChanged,
    retry: false,
  });

  function handleDelete() {
    if (!isOwner || remove.isPending) return;
    if (window.confirm("Delete your comment?")) remove.mutate();
  }

  return (
    <article className="flex items-start gap-2.5">
      {author?.photo && (
        <img src={author.photo} alt="" className="h-8 w-8 rounded-full object-cover" />
      )}
      <div className="min-w-0 flex-1">
        <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-900">
          <p className="mb-1 font-semibold">{author?.name ?? "Deleted user"}</p>
          {isOwner && isEditing ? (
            <EditComment
              postId={postId}
              commentId={comment._id}
              content={comment.content ?? ""}
              onCancel={() => setIsEditing(false)}
              onSaved={() => {
                setIsEditing(false);
                onChanged();
              }}
            />
          ) : (
            <p dir="auto" className="whitespace-pre-wrap break-words">{comment.content}</p>
          )}
          {comment.image && (
            <img src={comment.image} alt="Comment attachment" className="mt-2 max-h-48 rounded-lg" />
          )}
        </div>

        <div className="mt-1 flex items-center gap-3 px-1 text-xs text-slate-500">
          <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
          {isOwner && !isEditing && (
            <>
              <button type="button" onClick={() => setIsEditing(true)} disabled={remove.isPending}
                className="font-semibold text-blue-700 hover:underline">
                Edit
              </button>
              <button type="button" onClick={handleDelete} disabled={remove.isPending}
                className="font-semibold text-red-600 hover:underline">
                {remove.isPending ? "Deleting..." : "Delete"}
              </button>
            </>
          )}
        </div>
        {remove.isError && <p role="alert" className="text-sm text-red-700">Could not delete your comment.</p>}
      </div>
    </article>
  );
}
