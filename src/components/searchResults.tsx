"use client";

import SongList from "@/components/songList";
import Topbar from "@/components/topbar";
import { searchSongs } from "@/lib/data/catalog";

export default function SearchResults({ query }: { query: string }) {
  const results = searchSongs(query);
  const trimmed = query.trim();

  return (
    <div className="flex flex-col h-full overflow-y-auto text-black dark:text-white">
      <Topbar initialQuery={query} />
      <div className="mx-4 mb-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-lg overflow-hidden">
        <h1 className="font-bold text-xl tracking-tighter px-4 pt-4 mb-2">
          {trimmed ? `Results for "${trimmed}"` : "Search"}
        </h1>
        <SongList
          songs={results}
          empty={
            <p className="px-4 pb-6 text-xs text-zinc-400">
              {trimmed ? "No songs or artists match your search." : "Type a song title or an artist name in the search bar."}
            </p>
          }
        />
      </div>
    </div>
  );
}
