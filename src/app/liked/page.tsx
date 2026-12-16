"use client";

import Image from "next/image";
import Link from "next/link";
import { FaPauseCircle, FaPlay, FaPlayCircle } from "react-icons/fa";
import { IoMdHeart } from "react-icons/io";
import { TbArrowsShuffle } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import Topbar from "@/components/topbar";
import { Song } from "@/lib/types/song";
import { unlikedSong } from "@/store/likedSlice";
import { RootState } from "@/store/store";
import { playFromList, setPlaying, toggleShuffle } from "@/store/trackSlice";

export default function LikedSongs() {
  const dispatch = useDispatch();
  const likedTrack = useSelector((state: RootState) => state.liked.list);
  const currentTrack = useSelector((state: RootState) => state.track.currentTrack);
  const shuffle = useSelector((state: RootState) => state.track.shuffle);

  const isPlaying = (track: Song) => currentTrack?.id === track.id && !!currentTrack.isPlay;

  const handleTogglePlay = (track: Song, index: number) => {
    if (isPlaying(track)) {
      dispatch(setPlaying(false));
    } else {
      dispatch(playFromList({ list: likedTrack, index }));
    }
  };

  // Plays the list in order from the first song.
  const handlePlayAll = () => {
    if (shuffle) dispatch(toggleShuffle());
    dispatch(playFromList({ list: likedTrack, index: 0 }));
  };

  // Turns shuffle on and starts from a random song.
  const handleShufflePlay = () => {
    if (!shuffle) dispatch(toggleShuffle());
    dispatch(playFromList({ list: likedTrack, index: Math.floor(Math.random() * likedTrack.length) }));
  };

  const isEmpty = likedTrack.length === 0;

  return (
    <div className="flex flex-col h-full overflow-y-auto text-black dark:text-white">
      <Topbar />

      <div className="mx-4 mb-4 p-6 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-600 text-white flex items-end gap-6 shadow-lg">
        <div className="w-28 h-28 rounded-xl bg-white/20 grid place-items-center shrink-0">
          <IoMdHeart size={56} />
        </div>
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Playlist</p>
            <h1 className="text-4xl font-bold tracking-tighter">Liked Songs</h1>
            <p className="text-sm opacity-80">{likedTrack.length} songs</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePlayAll}
              disabled={isEmpty}
              className="flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold disabled:opacity-50"
            >
              <FaPlay size={10} /> Play
            </button>
            <button
              type="button"
              onClick={handleShufflePlay}
              disabled={isEmpty}
              className="flex items-center gap-2 rounded-full border border-white/70 px-4 py-2 text-xs font-semibold disabled:opacity-50"
            >
              <TbArrowsShuffle size={14} /> Shuffle
            </button>
          </div>
        </div>
      </div>

      <div className="mx-4 mb-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-lg">
        {isEmpty ? (
          <div className="flex flex-col items-center gap-2 p-10 text-center">
            <p className="font-semibold">No liked songs yet</p>
            <p className="text-xs text-zinc-400">Tap the heart on any song to save it here.</p>
            <Link href="/" className="mt-2 text-xs font-semibold text-orange-500">
              Browse songs
            </Link>
          </div>
        ) : (
          likedTrack.map((item, index) => {
            const active = currentTrack?.id === item.id;
            return (
              <div
                key={item.id}
                className={`group select-none flex items-center gap-4 p-2 px-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 ${index === likedTrack.length - 1 ? "rounded-b-2xl" : "border-b border-zinc-100 dark:border-zinc-800"} ${index === 0 ? "rounded-t-2xl" : ""}`}
              >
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
                  <h2 className={`font-bold text-sm truncate ${active ? "text-orange-500" : ""}`}>{item.title}</h2>
                  <h3 className="font-medium text-zinc-400 text-xs">{item.artist}</h3>
                </div>
                <button type="button" aria-label={`Remove ${item.title} from Liked Songs`} onClick={() => dispatch(unlikedSong(item.id))}>
                  <IoMdHeart className="text-red-500" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
