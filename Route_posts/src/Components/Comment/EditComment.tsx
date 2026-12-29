import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { updateComment } from "../../Services/CommentServices";

type Props = {
  postId: string;
  commentId: string;
  content: string;
  onCancel: () => void;
  onSaved: () => void;
};

export default function EditComment({ postId, commentId, content, onCancel, onSaved }: Props) {
  const [text, setText] = useState(content);

  const edit = useMutation({
    mutationFn: () => updateComment(postId, commentId, text.trim()),
    onSuccess: onSaved,
    retry: false,
  });

  const canSave = text.trim() !== "" && text.trim() !== content.trim() && !edit.isPending;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (canSave) edit.mutate();
      }}
    >
      <input
        autoFocus
        aria-label="Edit comment"
        dir="auto"
        value={text}
        onChange={(event) => setText(event.target.value)}
        disabled={edit.isPending}
        className="w-full rounded-xl border border-blue-400 bg-white px-3 py-2 text-sm"
      />
      <div className="mt-2 flex items-center gap-3 text-sm font-semibold">
        <button type="submit" disabled={!canSave} className="text-blue-700 disabled:opacity-50">
          {edit.isPending ? "Saving..." : "Save"}
        </button>
        <button type="button" onClick={onCancel} disabled={edit.isPending} className="text-slate-600">
          Cancel
        </button>
      </div>
      {edit.isError && <p role="alert" className="text-sm text-red-700">Could not save your changes.</p>}
    </form>
  );
}
