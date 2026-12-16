import { createSlice } from "@reduxjs/toolkit";
import Apt from "../../../public/album/apt.jpeg"
import Think from "../../../public/album/ithink.jpeg"
import YangTerdalam from "../../../public/album/terdalam.jpeg";
import Untungnya from "../../../public/album/untungnya.jpeg";
import Walking from "../../../public/album/walking.jpeg";
import { Song } from "@/lib/types/song";

interface SongState {
  songs: Song[];
}

const initialState: SongState = {
  songs: [],
};

const songSlice = createSlice({
  name: "songs",
  initialState,
  reducers: {
    setHardcodedTracks(state) {
      state.songs = [
        {
          id: 11,
          image: Apt,
          title: "APT",
          artist: "Bruno Mars",
          music: "/audio/apt.mp3",
        },
        {
          id: 12,
          image: Think,
          title: "I Think They Call This Love",
          artist: "Elliot James Reay",
          music: "/audio/think.mp3",
        },
        {
          id: 13,
          image: YangTerdalam,
          title: "Yang Terdalam",
          artist: "NOAH",
          music: "/audio/yangterdalam.mp3",
        },
        {
          id: 14,
          image: Untungnya,
          title: "Untungnya, hidup harus tetap berjalan",
          artist: "Bernadya",
          music: "/audio/untungnya.mp3",
        },
        {
          id: 15,
          image: Walking,
          title: "Walking Up Together With You",
          artist: "Ardhito Pramono",
          music: "/audio/walking.mp3",
        },
      ];
    },
  },
});

export const { setHardcodedTracks } = songSlice.actions;

export default songSlice.reducer;
