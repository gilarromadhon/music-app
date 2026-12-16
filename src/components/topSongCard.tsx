"use client";
import Image from "next/image";
import React from "react";
import { BsArrowDownCircle, BsArrowDownCircleFill } from "react-icons/bs";
import { FaPauseCircle, FaPlayCircle } from "react-icons/fa";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { TbDotsVertical } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { likedSong, unlikedSong } from "../store/likedSlice";
import { playFromList, setPlaying } from "../store/trackSlice";
import { RootState } from "../store/store";
import { Song } from "../lib/types/song";

export default function TopCardSong({ title, list }: { title: string; list: Array<Song> }) {
  const dispatch = useDispatch();
  const likedTrack = useSelector((state: RootState) => state.liked.list);
  const currentTrack = useSelector((state: RootState) => state.track.currentTrack);

  const isLiked = (track: Song) => likedTrack.some((liked) => liked.id === track.id);
  const isPlaying = (track: Song) => currentTrack?.id === track.id && !!currentTrack.isPlay;

  const handleToggleLike = (track: Song) => {
    if (isLiked(track)) {
      dispatch(unlikedSong(track.id));
    } else {
      dispatch(likedSong(track));
    }
  };

  const handleTogglePlay = (track: Song, index: number) => {
    if (isPlaying(track)) {
      dispatch(setPlaying(false));
    } else {
      dispatch(playFromList({ list, index }));
    }
  };

  return (
    <div className="flex flex-col bg-white dark:bg-zinc-950 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between w-full mb-4 px-4 pt-4">
        <h1 className="font-bold text-xl tracking-tighter text-black dark:text-white">{title}</h1>
        <p className="text-orange-400 text-xs font-medium cursor-pointer">See All</p>
      </div>
      {list.map((item, index) => (
        <div key={item.id} className={`group select-none flex flex-row flex-wrap items-center gap-4 p-2 px-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 ${index === list.length - 1 ? "" : "border-b border-zinc-100 dark:border-zinc-800"}`}>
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
            <h1 className={`font-bold text-sm text-ellipsis ${currentTrack?.id === item.id ? "text-orange-500" : "text-black dark:text-white"}`}>{item.title}</h1>
            <h4 className="font-medium text-zinc-400 text-xs">{item.artist}</h4>
          </div>
          <div className="flex gap-2 text-black dark:text-zinc-500">
            {item.isDownload ? <BsArrowDownCircleFill className="cursor-pointer text-blue-500" /> : <BsArrowDownCircle className="cursor-pointer" />}
            {isLiked(item) ? (
              <IoMdHeart className="cursor-pointer text-red-500" onClick={() => handleToggleLike(item)} />
            ) : (
              <IoMdHeartEmpty className="cursor-pointer" onClick={() => handleToggleLike(item)} />
            )}
            <TbDotsVertical className="cursor-pointer" />
          </div>
        </div>
      ))}
    </div>
  );
}
