import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createComment } from "../../Services/CommentServices";

type Props = {
  postId: string;
  inputId?: string;
  onSaved: () => void;
};

export default function CommentForm({ postId, inputId, onSaved }: Props) {
  const [text, setText] = useState("");

  const add = useMutation({
    mutationFn: () => createComment(postId, text.trim()),
    onSuccess: () => {
      setText("");
      onSaved();
    },
    retry: false,
  });

  return (
    <form
      className="min-w-0 flex-1"
      onSubmit={(event) => {
        event.preventDefault();
        if (text.trim() && !add.isPending) add.mutate();
      }}
    >
      <div className="flex items-center gap-2">
        <input
          id={inputId}
          dir="auto"
          aria-label="Write a comment"
          placeholder="Write a comment..."
          value={text}
          disabled={add.isPending}
          onChange={(event) => setText(event.target.value)}
          className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          disabled={!text.trim() || add.isPending}
          className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {add.isPending ? "Sending..." : "Send"}
        </button>
      </div>
      {add.isError && <p role="alert" className="mt-2 text-sm text-red-700">Could not post your comment.</p>}
    </form>
  );
}
