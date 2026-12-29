import { Skeleton } from "@heroui/react";

export default function ProfileSkeleton() {
  return (
    <main>
      <span role="status" className="sr-only">
        Loading profile…
      </span>

      <div aria-hidden="true" className="mx-auto max-w-7xl p-3 sm:p-6">
        <div className="overflow-hidden rounded-3xl bg-white pb-6 shadow-lg sm:pb-10">
          {/* Cover */}
          <div className="relative">
            <Skeleton className="h-52 w-full rounded-none bg-slate-200 sm:h-80" />
            <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
              <Skeleton className="h-10 w-32 rounded-xl bg-slate-300" />
            </div>
          </div>

          {/* Profile card */}
          <div className="relative mx-3 -mt-16 rounded-3xl bg-gradient-to-b from-slate-50 to-white p-4 shadow-lg sm:mx-12 sm:-mt-24 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-6">
              {/* Identity */}
              <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto sm:gap-5">
                <Skeleton className="size-20 shrink-0 rounded-full bg-slate-200 ring-8 ring-white sm:size-32" />
                <div className="min-w-0 flex-1 space-y-2 sm:w-72 sm:flex-none">
                  <Skeleton className="h-7 w-full rounded-lg bg-slate-200 sm:h-9" />
                  <Skeleton className="h-5 w-3/5 rounded-lg bg-slate-200 sm:h-6" />
                  <Skeleton className="h-7 w-48 max-w-full rounded-full bg-blue-100 sm:h-8" />
                </div>
              </div>

              {/* Stats */}
              <div className="grid w-full grid-cols-3 gap-2 sm:gap-4 xl:w-auto">
                {["followers", "following", "bookmarks"].map((stat) => (
                  <div
                    key={stat}
                    className="flex min-w-0 flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white px-2 py-4 shadow-sm sm:px-6 xl:min-w-36"
                  >
                    <Skeleton className="h-4 w-20 max-w-full rounded bg-slate-200" />
                    <Skeleton className="h-8 w-8 rounded-lg bg-slate-200" />
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-slate-100 p-5 md:col-span-2">
                <Skeleton className="h-6 w-16 rounded-lg bg-slate-200" />
                <div className="mt-4 flex items-center gap-3">
                  <Skeleton className="size-5 shrink-0 rounded bg-slate-200" />
                  <Skeleton className="h-5 w-64 rounded-lg bg-slate-200" />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Skeleton className="size-5 shrink-0 rounded-full bg-slate-200" />
                  <Skeleton className="h-5 w-40 rounded-lg bg-slate-200" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 md:grid-cols-1">
                {["posts", "saved"].map((counter) => (
                  <div
                    key={counter}
                    className="rounded-2xl border border-slate-100 bg-slate-100 p-5"
                  >
                    <Skeleton className="h-4 w-24 max-w-full rounded bg-slate-200" />
                    <Skeleton className="mt-2 h-8 w-8 rounded-lg bg-slate-200" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-3xl bg-white p-3 shadow-lg">
          <div className="flex min-w-0 gap-1 rounded-2xl bg-slate-100 p-1">
            <Skeleton className="h-12 w-36 rounded-xl bg-slate-200" />
            <Skeleton className="h-12 w-28 rounded-xl bg-slate-200" />
          </div>
          <Skeleton className="mr-3 h-7 w-8 shrink-0 rounded-full bg-blue-100" />
        </div>

        {/* Posts */}
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-lg">
          <Skeleton className="h-6 w-48 max-w-full rounded-lg bg-slate-200" />
        </div>
      </div>
    </main>
  );
}
