import axios from "axios";
import type { CommentsResponse } from "../types/comment";

export type { PostComment } from "../types/comment";

const limit = 10;

function commentsUrl(postId: string) {
  if (!postId) throw new Error("Missing post ID.");

  return `https://route-posts.routemisr.com/posts/${encodeURIComponent(postId)}/comments`;
}

function getHeaders() {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Please sign in again.");

  return { Authorization: `Bearer ${token}` };
}

export async function getAllComments(
  postId: string,
  page?: number,
  signal?: AbortSignal
) {
  return axios.get<CommentsResponse>(commentsUrl(postId), {
    headers: getHeaders(),
    params: page === undefined ? undefined : { page, limit },
    signal,
  });
}

export async function getCommentsPage(
  postId: string,
  page: number,
  signal: AbortSignal
) {
  const { data } = await getAllComments(postId, page, signal);
  const comments = data.data?.comments;
  const pagination = data.meta?.pagination;

  if (data.success === false || !Array.isArray(comments)) {
    throw new Error(data.message || "Could not load comments.");
  }

  let hasMore = comments.length === limit;

  if (pagination?.numberOfPages != null) {
    hasMore = page < pagination.numberOfPages;
  } else if (pagination?.total != null) {
    hasMore = page * limit < pagination.total;
  } else if (pagination?.nextPage !== undefined) {
    hasMore = Number(pagination.nextPage) > page;
  }

  return { comments, nextPage: hasMore ? page + 1 : undefined };
}

function commentBody(text: string) {
  const formData = new FormData();
  formData.append("content", text.trim());
  return formData;
}

export async function createComment(postId: string, text: string) {
  return axios.post(commentsUrl(postId), commentBody(text), {
    headers: getHeaders(),
  });
}

export async function updateComment(postId: string, commentId: string, text: string) {
  const url = `${commentsUrl(postId)}/${commentId}`;
  return axios.put(url, commentBody(text), { headers: getHeaders() });
}

export async function deleteComment(postId: string, commentId: string) {
  const url = `${commentsUrl(postId)}/${commentId}`;
  return axios.delete(url, { headers: getHeaders() });
}
