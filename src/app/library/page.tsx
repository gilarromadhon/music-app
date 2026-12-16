"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoMdHeart } from "react-icons/io";
import { LuListMusic } from "react-icons/lu";
import { TbPlus } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import Topbar from "@/components/topbar";
import { createPlaylist } from "@/store/playlistSlice";
import { RootState } from "@/store/store";

const countLabel = (count: number) => `${count} ${count === 1 ? "song" : "songs"}`;

export default function Library() {
  const router = useRouter();
  const dispatch = useDispatch();
  const likedCount = useSelector((state: RootState) => state.liked.list.length);
  const playlists = useSelector((state: RootState) => state.playlists.list);

  const handleCreate = () => {
    const action = createPlaylist();
    dispatch(action);
    router.push(`/playlist/${action.payload.id}`);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto text-black dark:text-white">
      <Topbar />
      <h1 className="font-bold text-xl tracking-tighter px-4 mb-4">Your Library</h1>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-4 px-4 pb-4">
        <Link href="/liked" className="flex flex-col gap-2 p-2 rounded-2xl bg-white dark:bg-zinc-950 shadow-lg hover:bg-zinc-100 dark:hover:bg-zinc-900">
          <div className="aspect-square rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 grid place-items-center text-white">
            <IoMdHeart size={48} />
          </div>
          <div className="px-1">
            <p className="font-bold text-sm truncate">Liked Songs</p>
            <p className="text-xs text-zinc-400">{countLabel(likedCount)}</p>
          </div>
        </Link>

        {playlists.map((playlist) => (
          <Link
            key={playlist.id}
            href={`/playlist/${playlist.id}`}
            className="flex flex-col gap-2 p-2 rounded-2xl bg-white dark:bg-zinc-950 shadow-lg hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <div className={`aspect-square rounded-xl bg-gradient-to-br ${playlist.color} grid place-items-center text-white`}>
              <LuListMusic size={48} />
            </div>
            <div className="px-1">
              <p className="font-bold text-sm truncate">{playlist.name}</p>
              <p className="text-xs text-zinc-400">{countLabel(playlist.songIds.length)}</p>
            </div>
          </Link>
        ))}

        <button
          type="button"
          onClick={handleCreate}
          className="flex flex-col gap-2 p-2 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 text-orange-500 hover:border-orange-500"
        >
          <div className="aspect-square w-full rounded-xl grid place-items-center">
            <TbPlus size={40} />
          </div>
          <p className="px-1 text-left font-bold text-sm">Create playlist</p>
        </button>
      </div>
    </div>
  );
}
