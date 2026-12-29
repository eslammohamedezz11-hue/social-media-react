import { useContext } from "react";
import { skipToken, useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Mail, Users, FileText, Bookmark, Camera } from "lucide-react";
import { UserContext } from "../Context/UserContext";
import ChangePassword from "../Components/ChangePassword";
import ProfileSkeleton from "../Components/ProfileSkeleton";
import PostCard from "../Components/Post/PostCard";
import type { PostI } from "../types/post";

type UserPostsResponse = {
  data: { posts: PostI[] };
  meta?: {
    pagination?: {
      total?: number;
      numberOfPages?: number;
      nextPage?: number | null;
    };
  };
};

const pageSize = 10;

async function getMyPosts(userId: string, page: number, signal: AbortSignal) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Please sign in again.");

  const { data } = await axios.get<UserPostsResponse>(
    `https://route-posts.routemisr.com/users/${encodeURIComponent(userId)}/posts`,
    {
      headers: { Authorization: `Bearer ${token}` },
      params: { page, limit: pageSize },
      signal,
    }
  );

  const posts = data.data.posts;
  const pagination = data.meta?.pagination;

  const myPosts = posts.filter((post) => post.user?._id === userId);

  let nextPage: number | undefined;
  if (pagination?.numberOfPages != null) {
    if (page < pagination.numberOfPages) nextPage = page + 1;
  } else if (pagination?.nextPage != null && pagination.nextPage > page) {
    nextPage = pagination.nextPage;
  } else if (pagination?.total != null) {
    if (page * pageSize < pagination.total) nextPage = page + 1;
  } else if (posts.length === pageSize && pagination?.nextPage !== null) {
    nextPage = page + 1;
  }

  return { posts: myPosts, total: pagination?.total, nextPage };
}

export default function Profile() {
  const { user } = useContext(UserContext);
  const userId = user?._id;
  const queryClient = useQueryClient();

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["myPosts", userId],
    queryFn: userId
      ? ({ pageParam, signal }) => getMyPosts(userId, pageParam, signal)
      : skipToken,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    retry: false,
  });

  if (!userId || !user) return <ProfileSkeleton />;

  const posts = data?.pages.flatMap((page) => page.posts) ?? [];
  const total = data?.pages[0]?.total;
  const count = data ? (total ?? (hasNextPage ? `${posts.length}+` : posts.length)) : "—";
  const savedCount = user.bookmarksCount ?? 0;

  async function refreshPosts() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["myPosts", userId] }),
      queryClient.invalidateQueries({ queryKey: ["allPosts"] }),
    ]);
  }

  const signInRequired =
    (axios.isAxiosError(error) && error.response?.status === 401) ||
    error?.message === "Please sign in again.";

  return (
    <main>
      <title>Profile</title>
      <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6">
        {/* Profile header */}
        <div className="overflow-hidden rounded-3xl bg-white pb-10 shadow-lg">
          <div className="relative h-48 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-400 sm:h-80">
            <button
              type="button"
              className="absolute right-6 top-6 flex items-center gap-2 rounded-xl bg-slate-900/50 px-4 py-2.5 text-sm font-bold text-white backdrop-blur hover:bg-slate-900/70"
            >
              <Camera size={18} />
              Add cover
            </button>
          </div>

          <div className="relative mx-3 -mt-20 rounded-3xl bg-gradient-to-b from-slate-50 to-white p-4 shadow-lg sm:mx-6 sm:-mt-24 sm:p-8 lg:mx-12">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex min-w-0 flex-wrap items-center gap-5">
                <img
                  src={user.photo}
                  alt={user.name}
                  className="h-24 w-24 shrink-0 rounded-full bg-slate-200 object-cover ring-8 ring-white sm:h-32 sm:w-32"
                />

                <div className="min-w-0">
                  <h2 className="break-words text-2xl font-bold text-slate-900 sm:text-4xl">
                    {user.name}
                  </h2>
                  <p className="break-words text-lg text-slate-400 sm:text-xl">
                    {user.username}
                  </p>

                  <span className="mt-2 flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-500">
                    <Users size={16} />
                    Route Posts member
                  </span>
                </div>
              </div>

              <div className="grid w-full grid-cols-3 gap-2 sm:w-auto sm:gap-4">
                {[
                  { label: "Followers", value: user.followersCount },
                  { label: "Following", value: user.followingCount },
                  { label: "Bookmarks", value: savedCount },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-slate-100 bg-white px-1 py-4 text-center shadow-sm sm:min-w-36 sm:px-6"
                  >
                    <p className="text-[10px] font-bold uppercase text-slate-600 sm:text-xs sm:tracking-wide">
                      {label}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                      {value ?? 0}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-slate-100 p-5 md:col-span-2">
                <h3 className="font-bold text-slate-900">About</h3>

                <div className="mt-4 flex items-center gap-3 text-slate-700">
                  <Mail size={18} className="shrink-0 text-slate-500" />
                  <span className="break-all">{user.email}</span>
                </div>

                <div className="mt-3 flex items-center gap-3 text-slate-700">
                  <Users size={18} className="shrink-0 text-slate-500" />
                  Active on Route Posts
                </div>

                <ChangePassword key={userId} email={user.email} />
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-900">
                    My posts
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{count}</p>
                </div>

                <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-900">
                    Saved posts
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{savedCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-5" aria-labelledby="my-posts-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white p-3 shadow-lg">
            <h2
              id="my-posts-heading"
              className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 font-bold text-blue-600"
            >
              <FileText size={20} />
              My Posts
              <span>{count}</span>
            </h2>

            <span className="mr-3 flex items-center gap-2 text-sm font-bold text-slate-600">
              <Bookmark size={18} />
              Saved {savedCount}
            </span>
          </div>

          <div className="mx-auto mt-5 max-w-2xl" aria-busy={isFetching}>
            {isPending && (
              <p role="status" className="rounded-3xl bg-white p-6 text-slate-500 shadow-lg">
                Loading your posts…
              </p>
            )}

            {posts.map((post) => (
              <PostCard key={post._id} post={post} getPosts={refreshPosts} />
            ))}

            {isError && (
              <div role="alert" className="rounded-3xl bg-white p-6 text-slate-700 shadow-lg">
                <p>
                  {signInRequired
                    ? "Please sign in again to view your posts."
                    : "Could not load your posts."}
                </p>
                <button
                  type="button"
                  disabled={isFetching}
                  onClick={() => void (isFetchNextPageError ? fetchNextPage() : refetch())}
                  className="mt-3 font-bold text-blue-600 hover:underline disabled:opacity-50"
                >
                  Try again
                </button>
              </div>
            )}

            {!isPending && !isError && !hasNextPage && posts.length === 0 && (
              <p className="rounded-3xl bg-white p-6 text-slate-500 shadow-lg">
                You have not posted yet.
              </p>
            )}

            {hasNextPage && !isError && (
              <button
                type="button"
                disabled={isFetching}
                onClick={() => void fetchNextPage()}
                className="mx-auto block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isFetchingNextPage ? "Loading…" : "Load more"}
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
