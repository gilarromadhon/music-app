"use client";

import React from "react";
import { FaPlay } from "react-icons/fa";
import { TbArrowsShuffle } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { Song } from "@/lib/types/song";
import { RootState } from "@/store/store";
import { playFromList, toggleShuffle } from "@/store/trackSlice";

type CollectionHeaderProps = {
  // Tailwind gradient classes, e.g. "from-orange-500 to-rose-600".
  gradient: string;
  cover: React.ReactNode;
  label: string;
  title: React.ReactNode;
  songs: Song[];
  // Extra buttons next to Play and Shuffle (rename, delete, ...).
  actions?: React.ReactNode;
};

// Header of a song collection (Liked Songs, a playlist) with Play and Shuffle buttons.
export default function CollectionHeader({ gradient, cover, label, title, songs, actions }: CollectionHeaderProps) {
  const dispatch = useDispatch();
  const shuffle = useSelector((state: RootState) => state.track.shuffle);
  const isEmpty = songs.length === 0;

  // Plays the list in order from the first song.
  const handlePlayAll = () => {
    if (shuffle) dispatch(toggleShuffle());
    dispatch(playFromList({ list: songs, index: 0 }));
  };

  // Turns shuffle on and starts from a random song.
  const handleShufflePlay = () => {
    if (!shuffle) dispatch(toggleShuffle());
    dispatch(playFromList({ list: songs, index: Math.floor(Math.random() * songs.length) }));
  };

  return (
    <div className={`mx-4 mb-4 p-6 rounded-2xl bg-gradient-to-br ${gradient} text-white flex items-end gap-6 shadow-lg`}>
      <div className="w-28 h-28 rounded-xl bg-white/20 grid place-items-center shrink-0">{cover}</div>
      <div className="flex flex-col gap-3 min-w-0 flex-1">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{label}</p>
          <div className="text-4xl font-bold tracking-tighter truncate">{title}</div>
          <p className="text-sm opacity-80">
            {songs.length} {songs.length === 1 ? "song" : "songs"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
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
          {actions}
        </div>
      </div>
    </div>
  );
}
