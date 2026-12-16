// All songs in the app. Pages pick from this list by id instead of keeping their own copies.
import Apt from "../../../public/album/apt.jpeg";
import Think from "../../../public/album/ithink.jpeg";
import YangTerdalam from "../../../public/album/terdalam.jpeg";
import Untungnya from "../../../public/album/untungnya.jpeg";
import Walking from "../../../public/album/walking.jpeg";
import { Song } from "../types/song";

export const songs: Song[] = [
  // Top 10 songs. No audio files yet: the player falls back to /audio/bernadya.mp3.
  { id: 1, image: YangTerdalam, title: "Sialnya, hidup terus berjalan", artist: "Bernadya" },
  { id: 2, image: YangTerdalam, title: "Terlintas", artist: "Bernadya" },
  { id: 3, image: YangTerdalam, title: "Lama - lama", artist: "Bernadya" },
  { id: 4, image: YangTerdalam, title: "Satu Bulan", artist: "Bernadya" },
  { id: 5, image: YangTerdalam, title: "Kini mereka tahu", artist: "Bernadya" },
  { id: 6, image: YangTerdalam, title: "Masa sepi", artist: "Bernadya" },
  { id: 7, image: YangTerdalam, title: "Untungnya, bumi terus berputar", artist: "Bernadya" },

  // Recommended songs, with audio in public/audio.
  { id: 11, image: Apt, title: "APT", artist: "Bruno Mars", music: "/audio/apt.mp3" },
  { id: 12, image: Think, title: "I Think They Call This Love", artist: "Elliot James Reay", music: "/audio/think.mp3" },
  { id: 13, image: YangTerdalam, title: "Yang Terdalam", artist: "NOAH", music: "/audio/yangterdalam.mp3" },
  { id: 14, image: Untungnya, title: "Untungnya, hidup harus tetap berjalan", artist: "Bernadya", music: "/audio/untungnya.mp3" },
  { id: 15, image: Walking, title: "Walking Up Together With You", artist: "Ardhito Pramono", music: "/audio/walking.mp3" },
];

const byId = new Map(songs.map((song) => [song.id, song]));

export function getSongs(ids: number[]): Song[] {
  return ids.map((id) => byId.get(id)).filter((song): song is Song => song !== undefined);
}

export const recommendedSongs = getSongs([11, 12, 13, 14, 15]);
export const globalChart = getSongs([1, 2, 3, 4]);
export const indonesiaChart = getSongs([4, 5, 6, 7]);

// Case-insensitive match on title or artist.
export function searchSongs(query: string): Song[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return songs.filter((song) => song.title.toLowerCase().includes(q) || song.artist.toLowerCase().includes(q));
}

export type Artist = { name: string; songs: Song[] };

// Artists in catalog order, each with their songs.
export const artists: Artist[] = Array.from(
  songs.reduce((map, song) => {
    map.set(song.artist, [...(map.get(song.artist) ?? []), song]);
    return map;
  }, new Map<string, Song[]>()),
  ([name, artistSongs]) => ({ name, songs: artistSongs })
);
