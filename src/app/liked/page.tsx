"use client";

import Link from "next/link";
import { IoMdHeart } from "react-icons/io";
import { useSelector } from "react-redux";
import CollectionHeader from "@/components/collectionHeader";
import SongList from "@/components/songList";
import Topbar from "@/components/topbar";
import { RootState } from "@/store/store";

export default function LikedSongs() {
  const likedTrack = useSelector((state: RootState) => state.liked.list);

  return (
    <div className="flex flex-col h-full overflow-y-auto text-black dark:text-white">
      <Topbar />
      <CollectionHeader gradient="from-orange-500 to-rose-600" cover={<IoMdHeart size={56} />} label="Playlist" title="Liked Songs" songs={likedTrack} />
      <div className="mx-4 mb-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-lg overflow-hidden">
        <SongList
          songs={likedTrack}
          empty={
            <div className="flex flex-col items-center gap-2 p-10 text-center">
              <p className="font-semibold">No liked songs yet</p>
              <p className="text-xs text-zinc-400">Tap the heart on any song to save it here.</p>
              <Link href="/" className="mt-2 text-xs font-semibold text-orange-500">
                Browse songs
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
