"use client";

import Image from "next/image";
import { useState } from "react";
import SongList from "@/components/songList";
import Topbar from "@/components/topbar";
import { artists, songs } from "@/lib/data/catalog";

export default function Discover() {
  // null shows every song.
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const shownSongs = selectedArtist ? artists.find((artist) => artist.name === selectedArtist)?.songs ?? [] : songs;

  return (
    <div className="flex flex-col h-full overflow-y-auto text-black dark:text-white">
      <Topbar />

      <h1 className="font-bold text-xl tracking-tighter px-4 mb-2">Browse by artist</h1>
      <div className="flex gap-4 overflow-x-auto px-4 pb-4">
        {artists.map((artist) => {
          const selected = artist.name === selectedArtist;
          return (
            <button
              key={artist.name}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedArtist(selected ? null : artist.name)}
              className="flex flex-col items-center gap-2 w-24 shrink-0"
            >
              <Image
                src={artist.songs[0].image}
                alt={artist.name}
                className={`w-20 h-20 rounded-full object-cover ring-2 ${selected ? "ring-orange-500" : "ring-transparent"}`}
              />
              <span className={`text-xs font-semibold text-center leading-tight ${selected ? "text-orange-500" : ""}`}>{artist.name}</span>
              <span className="text-[10px] text-zinc-400 -mt-2">
                {artist.songs.length} {artist.songs.length === 1 ? "song" : "songs"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mx-4 mb-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-4 mb-2">
          <h2 className="font-bold text-xl tracking-tighter">{selectedArtist ?? "All songs"}</h2>
          {selectedArtist && (
            <button type="button" onClick={() => setSelectedArtist(null)} className="text-xs font-medium text-orange-400">
              Show all
            </button>
          )}
        </div>
        <SongList songs={shownSongs} />
      </div>
    </div>
  );
}
