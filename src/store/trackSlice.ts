import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Song } from "../lib/types/song";

export type RepeatMode = "off" | "all" | "one";

export interface TrackState {
  currentTrack: Song | null;
  // The list the current track was started from (Recommended, Top 10, Liked, ...).
  queue: Song[];
  // Play order as indexes into `queue`: in sequence, or shuffled when `shuffle` is on.
  order: number[];
  // Index into `order` of the current track.
  position: number;
  shuffle: boolean;
  repeat: RepeatMode;
  // Increases every time a track starts from the beginning, so the player knows to (re)load audio.
  playId: number;
}

export const initialTrackState: TrackState = {
  currentTrack: null,
  queue: [],
  order: [],
  position: 0,
  shuffle: false,
  repeat: "off",
  playId: 0,
};

// Small seeded PRNG: the random seed comes from the action, so reducers stay pure.
function seededRandom(seed: number) {
  let t = Math.floor(seed * 2 ** 32);
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Returns the play order and the position of `startIndex` in it.
// When shuffled, the starting track goes first and the rest follow in random order.
function buildOrder(length: number, startIndex: number, shuffle: boolean, seed: number) {
  const indexes = Array.from({ length }, (_, i) => i);
  if (!shuffle) {
    return { order: indexes, position: startIndex };
  }
  const rest = indexes.filter((i) => i !== startIndex);
  const random = seededRandom(seed);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return { order: [startIndex, ...rest], position: 0 };
}

function startAt(state: TrackState, position: number) {
  state.position = position;
  state.currentTrack = { ...state.queue[state.order[position]], isPlay: true };
  state.playId += 1;
}

export const trackSlice = createSlice({
  name: "track",
  initialState: initialTrackState,
  reducers: {
    // Plays `list[index]` and uses the whole list as the queue.
    playFromList: {
      reducer: (state, action: PayloadAction<{ list: Song[]; index: number; seed: number }>) => {
        const { list, index, seed } = action.payload;
        const song = list[index];
        if (!song) return;

        state.queue = list;
        const { order, position } = buildOrder(list.length, index, state.shuffle, seed);
        state.order = order;

        if (state.currentTrack?.id === song.id) {
          // Same song already loaded: keep its position and just resume.
          state.position = position;
          state.currentTrack.isPlay = true;
        } else {
          startAt(state, position);
        }
      },
      prepare: (payload: { list: Song[]; index: number }) => ({
        payload: { ...payload, seed: Math.random() },
      }),
    },
    setPlaying: (state, action: PayloadAction<boolean>) => {
      if (state.currentTrack) {
        state.currentTrack.isPlay = action.payload;
      }
    },
    togglePlayPause: (state) => {
      if (state.currentTrack) {
        state.currentTrack.isPlay = !state.currentTrack.isPlay;
      }
    },
    // Next button. At the end of the queue it wraps to the start; it keeps playing only with repeat all.
    nextTrack: (state) => {
      if (!state.currentTrack || state.order.length === 0) return;
      if (state.position < state.order.length - 1) {
        startAt(state, state.position + 1);
      } else {
        startAt(state, 0);
        state.currentTrack.isPlay = state.repeat === "all";
      }
    },
    // Previous button: goes one track back (wraps to the end only with repeat all).
    previousTrack: (state) => {
      if (!state.currentTrack || state.order.length === 0) return;
      if (state.position > 0) {
        startAt(state, state.position - 1);
      } else if (state.repeat === "all") {
        startAt(state, state.order.length - 1);
      }
    },
    // Called when the audio reaches its end.
    trackEnded: (state) => {
      if (!state.currentTrack) return;
      if (state.repeat === "one") return; // the player loops the audio itself
      if (state.position < state.order.length - 1) {
        startAt(state, state.position + 1);
      } else if (state.repeat === "all") {
        startAt(state, 0);
      } else {
        state.currentTrack.isPlay = false;
      }
    },
    toggleShuffle: {
      reducer: (state, action: PayloadAction<{ seed: number }>) => {
        state.shuffle = !state.shuffle;
        if (state.order.length === 0) return;
        const currentIndex = state.order[state.position];
        const { order, position } = buildOrder(state.queue.length, currentIndex, state.shuffle, action.payload.seed);
        state.order = order;
        state.position = position;
      },
      prepare: () => ({ payload: { seed: Math.random() } }),
    },
    // Cycles off -> all -> one -> off.
    cycleRepeat: (state) => {
      state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
    },
    removeTrack: (state) => {
      state.currentTrack = null;
      state.queue = [];
      state.order = [];
      state.position = 0;
    },
  },
});

export const { playFromList, setPlaying, togglePlayPause, nextTrack, previousTrack, trackEnded, toggleShuffle, cycleRepeat, removeTrack } =
  trackSlice.actions;
export default trackSlice.reducer;
