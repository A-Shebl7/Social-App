import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "flowbite-react";
import { IoBookmarkOutline, IoCameraOutline, IoDocumentTextOutline, IoMailOutline, IoPeopleOutline } from "react-icons/io5";
import { getProfile } from "./api/profile.api";
import { useParams } from "react-router-dom";
import { DecodeFun } from "../../Utilities/decode-fun";
import { getUserPosts } from "../posts/apis/get-posts.api";
import FeedItem from "../Feed/Components/FeedItem";


type Tab = "posts" | "saved";

export default function Profile() {
  const [tab, setTab] = useState<Tab>("posts");
  const { id } = useParams<{ id: string }>();

  const { data, isLoading } = useQuery({
    queryKey: [`profile`, id],
    queryFn: () => getProfile(id!),
    enabled: !!id,
  });

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: [`myposts`, id],
    queryFn: () => getUserPosts(id!),
    enabled: !!id,
  });
  const posts = postsData?.data?.posts ?? [];

  if (isLoading)
    return (
      <div className="flex justify-center py-20">
        <Spinner size="xl" />
      </div>
    );

  const isMyProfile = id === DecodeFun();

  const user = data?.data?.user
  if (!user) return null

  const { cover, email, username, photo, name, followersCount, followingCount, bookmarksCount } = user

  const stats = [
    { value: followersCount, label: "Followers" },
    { value: followingCount, label: "Following" },
    { value: bookmarksCount, label: "Bookmarks" },
  ];

  const count = tab === "posts" ? posts.length : bookmarksCount

  const tabClass = (active: boolean) =>
    `flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${active
      ? "bg-white text-blue-600 shadow-sm"
      : "bg-transparent text-slate-700 hover:text-blue-600"
    }`;

  return (
    <div className="mx-auto max-w-7xl py-6">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <div className="relative h-60 bg-linear-to-r from-slate-900 via-blue-900 to-sky-400">
          {cover && <img src={cover} alt="Cover" className="h-full w-full object-cover" />}
          {isMyProfile && (<button
            type="button"
            className="absolute right-3 top-3 flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-800/90 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
          >
            <IoCameraOutline size={14} />
            Add cover
          </button>
          )}
        </div>

        <div className="px-8 pb-8">
          <div className="-mt-16 rounded-3xl bg-linear-to-b from-white/90 to-white p-7 backdrop-blur-sm">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex items-center gap-5">
                <img
                  src={photo}
                  alt={name}
                  className="h-28 w-28 shrink-0 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-blue-200"
                />
                <div className="min-w-0">
                  <h1 className="wrap-break-word text-3xl font-extrabold text-slate-900">{name}</h1>
                  <p className="text-lg text-slate-500">@{username}</p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    <IoPeopleOutline size={14} />
                    Route Posts member
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="w-42 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-center"
                  >
                    <p className="text-xs font-semibold uppercase text-slate-500">{s.label}</p>
                    <p className="mt-1 text-3xl font-extrabold text-slate-900">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-2">
                <h2 className="text-sm font-bold text-slate-900">About</h2>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                  <IoMailOutline size={18} />
                  <span className="wrap-break-word">{email}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <IoPeopleOutline size={18} />
                  Active on Route Posts
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase text-[#00298d]">My Posts</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">{posts.length}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase text-[#00298d]">Saved Posts</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">{bookmarksCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
          <button type="button" className={tabClass(tab === "posts")} onClick={() => setTab("posts")}>
            <IoDocumentTextOutline size={18} />
            My Posts
          </button>
          <button type="button" className={tabClass(tab === "saved")} onClick={() => setTab("saved")}>
            <IoBookmarkOutline size={18} />
            Saved
          </button>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600">
          {count}
        </span>
      </div>

      {tab === "posts" && (
        <div className="mt-4">
          {postsLoading && (
            <div className="flex justify-center py-10">
              <Spinner size="lg" />
            </div>
          )}
          {!postsLoading && posts.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              No posts yet.
            </div>
          )}
          {posts.map((post) => (
            <FeedItem key={post._id} postCard={post} />
          ))}
        </div>
      )}

      {tab === "saved" && bookmarksCount === 0 && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
          You have not saved any posts yet.
        </div>
      )}
    </div>
  )
}