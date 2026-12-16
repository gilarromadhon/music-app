"use client";

import Topbar from "../components/topbar";
import TopCardSong from "../components/topSongCard";
import RecommendedSection from "@/components/recommendedSection";
import { globalChart, indonesiaChart } from "@/lib/data/catalog";

export default function Home() {
  return (
    <div className="flex flex-col text-black shadow-lg h-full overflow-y-auto">
      <Topbar />
      <RecommendedSection />
      <div className="grid grid-cols-2 gap-4 flex-1 px-4 pb-4">
        <TopCardSong title="TOP 10 Global" list={globalChart} />
        <TopCardSong title="TOP 10 Indonesia" list={indonesiaChart} />
      </div>
    </div>
  );
}
