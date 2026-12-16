// Saved state is read back from localStorage, which may have been written by another
// version of the app on the same origin (for example the Deezer branch on localhost).
// These functions keep only data this version understands, so bad data cannot crash a page.
import { getSongs } from "../lib/data/catalog";
import { Song } from "../lib/types/song";
import { LikedState } from "./likedSlice";
import { initialPlaylistState, PlaylistState } from "./playlistSlice";
import { initialTrackState, TrackState } from "./trackSlice";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

// Ids of the items in a saved song list.
function songIdsOf(songs: unknown): number[] {
  if (!Array.isArray(songs)) return [];
  return songs.map((song) => (isRecord(song) ? song.id : undefined)).filter((id): id is number => typeof id === "number");
}

// Saved songs are replaced by the catalog version; unknown songs are dropped.
export function sanitizeLiked(saved: unknown): LikedState {
  return { list: getSongs(songIdsOf(isRecord(saved) ? saved.list : undefined)) };
}

export function sanitizePlaylists(saved: unknown): PlaylistState {
  const list = isRecord(saved) ? saved.list : undefined;
  if (!Array.isArray(list)) return initialPlaylistState;
  return {
    list: list.filter(isRecord).map((playlist, index) => {
      const ids = Array.isArray(playlist.songIds)
        ? playlist.songIds.filter((id): id is number => typeof id === "number")
        : songIdsOf(playlist.songs); // Deezer branch format: { songs: Song[] }
      return {
        id: typeof playlist.id === "string" ? playlist.id : `playlist-${index}`,
        name: typeof playlist.name === "string" && playlist.name ? playlist.name : `My Playlist #${index + 1}`,
        color: typeof playlist.color === "string" ? playlist.color : initialPlaylistState.list[0].color,
        songIds: getSongs(ids).map((song) => song.id),
      };
    }),
  };
}

// Restores the player paused. If the saved track or queue holds songs this version does not
// know, the player is reset, keeping only the shuffle and repeat settings.
export function sanitizeTrack(saved: unknown): TrackState {
  if (!isRecord(saved)) return initialTrackState;
  const settings = {
    shuffle: typeof saved.shuffle === "boolean" ? saved.shuffle : initialTrackState.shuffle,
    repeat: saved.repeat === "all" || saved.repeat === "one" ? saved.repeat : initialTrackState.repeat,
  };
  const reset: TrackState = { ...initialTrackState, ...settings };

  const savedQueue = Array.isArray(saved.queue) ? saved.queue : [];
  const queue = getSongs(songIdsOf(savedQueue));
  const [current] = saved.currentTrack ? getSongs(songIdsOf([saved.currentTrack])) : [];
  if (!current || queue.length !== savedQueue.length) return reset;

  const order = Array.isArray(saved.order) ? saved.order : [];
  const position = typeof saved.position === "number" ? saved.position : -1;
  const orderValid = order.length === queue.length && order.every((index) => Number.isInteger(index) && index >= 0 && index < queue.length);
  if (!orderValid || position < 0 || position >= order.length) return reset;

  return {
    ...settings,
    currentTrack: { ...current, isPlay: false } as Song,
    queue,
    order: order as number[],
    position,
    playId: typeof saved.playId === "number" ? saved.playId : 0,
  };
}
