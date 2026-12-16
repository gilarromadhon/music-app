import { createSlice, nanoid } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { PLAYLIST_COLORS } from "../lib/data/playlistColors";

export interface Playlist {
  id: string;
  name: string;
  // Tailwind gradient classes for the cover.
  color: string;
  // Song ids from the catalog (src/lib/data/catalog.ts).
  songIds: number[];
}

export interface PlaylistState {
  list: Playlist[];
}

export const initialPlaylistState: PlaylistState = {
  list: [
    { id: "mei", name: "Mei Playlist", color: PLAYLIST_COLORS[0], songIds: [] },
    { id: "juni", name: "Juni Playlist", color: PLAYLIST_COLORS[1], songIds: [] },
    { id: "july", name: "July Playlist", color: PLAYLIST_COLORS[2], songIds: [] },
  ],
};

const findPlaylist = (state: PlaylistState, id: string) => state.list.find((playlist) => playlist.id === id);

export const playlistSlice = createSlice({
  name: "playlists",
  initialState: initialPlaylistState,
  reducers: {
    // Read the new id from the returned action: const action = createPlaylist(); dispatch(action); action.payload.id
    createPlaylist: {
      reducer: (state, action: PayloadAction<{ id: string; name?: string; songId?: number }>) => {
        const { id, name, songId } = action.payload;
        state.list.push({
          id,
          name: name?.trim() || `My Playlist #${state.list.length + 1}`,
          color: PLAYLIST_COLORS[state.list.length % PLAYLIST_COLORS.length],
          songIds: songId === undefined ? [] : [songId],
        });
      },
      prepare: (options: { name?: string; songId?: number } = {}) => ({
        payload: { id: nanoid(), ...options },
      }),
    },
    renamePlaylist: (state, action: PayloadAction<{ id: string; name: string }>) => {
      const playlist = findPlaylist(state, action.payload.id);
      const name = action.payload.name.trim();
      if (playlist && name) playlist.name = name;
    },
    deletePlaylist: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter((playlist) => playlist.id !== action.payload);
    },
    addSongToPlaylist: (state, action: PayloadAction<{ playlistId: string; songId: number }>) => {
      const playlist = findPlaylist(state, action.payload.playlistId);
      if (playlist && !playlist.songIds.includes(action.payload.songId)) {
        playlist.songIds.push(action.payload.songId);
      }
    },
    removeSongFromPlaylist: (state, action: PayloadAction<{ playlistId: string; songId: number }>) => {
      const playlist = findPlaylist(state, action.payload.playlistId);
      if (playlist) {
        playlist.songIds = playlist.songIds.filter((id) => id !== action.payload.songId);
      }
    },
  },
});

export const { createPlaylist, renamePlaylist, deletePlaylist, addSongToPlaylist, removeSongFromPlaylist } = playlistSlice.actions;
export default playlistSlice.reducer;
