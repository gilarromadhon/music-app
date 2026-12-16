"use client";

import Image from "next/image";
import React from "react";
import { FaPauseCircle, FaPlayCircle } from "react-icons/fa";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { Song } from "@/lib/types/song";
import { likedSong, unlikedSong } from "@/store/likedSlice";
import { RootState } from "@/store/store";
import { playFromList, setPlaying } from "@/store/trackSlice";
import SongMenu from "./songMenu";

type SongListProps = {
  songs: Song[];
  // Shown when `songs` is empty.
  empty?: React.ReactNode;
  // Extra ⋮ menu items for each song.
  menuItems?: (song: Song) => React.ReactNode;
};

// Numbered rows of songs. Playing a row uses the whole list as the queue.
export default function SongList({ songs, empty, menuItems }: SongListProps) {
  const dispatch = useDispatch();
  const likedTrack = useSelector((state: RootState) => state.liked.list);
  const currentTrack = useSelector((state: RootState) => state.track.currentTrack);

  const isLiked = (track: Song) => likedTrack.some((liked) => liked.id === track.id);
  const isPlaying = (track: Song) => currentTrack?.id === track.id && !!currentTrack.isPlay;

  const handleTogglePlay = (track: Song, index: number) => {
    if (isPlaying(track)) {
      dispatch(setPlaying(false));
    } else {
      dispatch(playFromList({ list: songs, index }));
    }
  };

  if (songs.length === 0) {
    return <>{empty}</>;
  }

  return (
    <div className="flex flex-col text-black dark:text-white">
      {songs.map((item, index) => (
        <div
          key={item.id}
          className={`group select-none flex items-center gap-4 p-2 px-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 ${index === songs.length - 1 ? "" : "border-b border-zinc-100 dark:border-zinc-800"}`}
        >
          {/* Shows the rank; on hover (or while this song plays) it becomes a play/pause button. */}
          <button
            type="button"
            aria-label={isPlaying(item) ? `Pause ${item.title}` : `Play ${item.title}`}
            onClick={() => handleTogglePlay(item, index)}
            className="w-6 grid place-items-center text-orange-400 font-bold"
          >
            {isPlaying(item) ? (
              <FaPauseCircle size={20} />
            ) : (
              <>
                <span className="group-hover:hidden">{String(index + 1).padStart(2, "0")}</span>
                <FaPlayCircle size={20} className="hidden group-hover:block" />
              </>
            )}
          </button>
          <Image src={item.image} alt="album" className="rounded-md" width={48} height={48} />
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <h2 className={`font-bold text-sm truncate ${currentTrack?.id === item.id ? "text-orange-500" : ""}`}>{item.title}</h2>
            <h3 className="font-medium text-zinc-400 text-xs">{item.artist}</h3>
          </div>
          <div className="flex items-center gap-2 text-black dark:text-zinc-500">
            <button
              type="button"
              aria-label={isLiked(item) ? `Remove ${item.title} from Liked Songs` : `Add ${item.title} to Liked Songs`}
              onClick={() => dispatch(isLiked(item) ? unlikedSong(item.id) : likedSong(item))}
            >
              {isLiked(item) ? <IoMdHeart className="text-red-500" /> : <IoMdHeartEmpty />}
            </button>
            <SongMenu song={item} extraItems={menuItems?.(item)} />
          </div>
        </div>
      ))}
    </div>
  );
}
