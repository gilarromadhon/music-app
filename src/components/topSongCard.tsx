"use client";
import React from "react";
import { Song } from "../lib/types/song";
import SongList from "./songList";

export default function TopCardSong({ title, list }: { title: string; list: Array<Song> }) {
  return (
    <div className="flex flex-col bg-white dark:bg-zinc-950 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between w-full mb-4 px-4 pt-4">
        <h1 className="font-bold text-xl tracking-tighter text-black dark:text-white">{title}</h1>
        <p className="text-orange-400 text-xs font-medium cursor-pointer">See All</p>
      </div>
      <SongList songs={list} />
    </div>
  );
}
