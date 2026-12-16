"use client";

import { DropdownMenu } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { LuListMusic } from "react-icons/lu";
import { TbPencil, TbPlus, TbTrash } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import CollectionHeader from "@/components/collectionHeader";
import SongList from "@/components/songList";
import Topbar from "@/components/topbar";
import { getSongs, songs as catalog } from "@/lib/data/catalog";
import { addSongToPlaylist, deletePlaylist, removeSongFromPlaylist, renamePlaylist } from "@/store/playlistSlice";
import { RootState } from "@/store/store";

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch();
  const playlist = useSelector((state: RootState) => state.playlists.list.find((item) => item.id === id));
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");

  if (!playlist) {
    return (
      <div className="flex flex-col h-full text-black dark:text-white">
        <Topbar />
        <div className="flex flex-col items-center gap-2 p-10 text-center">
          <p className="font-semibold">Playlist not found</p>
          <Link href="/library" className="text-xs font-semibold text-orange-500">
            Go to your library
          </Link>
        </div>
      </div>
    );
  }

  const playlistSongs = getSongs(playlist.songIds);
  const suggestions = catalog.filter((song) => !playlist.songIds.includes(song.id));

  const startEditing = () => {
    setName(playlist.name);
    setEditing(true);
  };

  const saveName = () => {
    dispatch(renamePlaylist({ id: playlist.id, name }));
    setEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${playlist.name}"? This cannot be undone.`)) {
      dispatch(deletePlaylist(playlist.id));
      router.push("/library");
    }
  };

  const title = editing ? (
    <input
      autoFocus
      value={name}
      aria-label="Playlist name"
      onChange={(event) => setName(event.target.value)}
      onBlur={saveName}
      onKeyDown={(event) => {
        if (event.key === "Enter") saveName();
        if (event.key === "Escape") setEditing(false);
      }}
      className="w-full bg-white/20 rounded-lg px-2 outline-none"
    />
  ) : (
    playlist.name
  );

  const actions = (
    <>
      <button type="button" onClick={startEditing} className="flex items-center gap-1 rounded-full border border-white/70 px-3 py-2 text-xs font-semibold">
        <TbPencil size={14} /> Rename
      </button>
      <button type="button" onClick={handleDelete} className="flex items-center gap-1 rounded-full border border-white/70 px-3 py-2 text-xs font-semibold">
        <TbTrash size={14} /> Delete
      </button>
    </>
  );

  return (
    <div className="flex flex-col h-full overflow-y-auto text-black dark:text-white">
      <Topbar />
      <CollectionHeader gradient={playlist.color} cover={<LuListMusic size={56} />} label="Playlist" title={title} songs={playlistSongs} actions={actions} />

      <div className="mx-4 mb-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-lg overflow-hidden">
        <SongList
          songs={playlistSongs}
          menuItems={(song) => (
            <DropdownMenu.Item color="red" onSelect={() => dispatch(removeSongFromPlaylist({ playlistId: playlist.id, songId: song.id }))}>
              Remove from this playlist
            </DropdownMenu.Item>
          )}
          empty={
            <div className="flex flex-col items-center gap-1 p-10 text-center">
              <p className="font-semibold">This playlist is empty</p>
              <p className="text-xs text-zinc-400">Add songs from the list below, or from the ⋮ menu on any song.</p>
            </div>
          }
        />
      </div>

      {suggestions.length > 0 && (
        <div className="mx-4 mb-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-lg">
          <h2 className="font-bold text-xl tracking-tighter px-4 pt-4 mb-2">Add songs</h2>
          {suggestions.map((song) => (
            <div key={song.id} className="flex items-center gap-4 p-2 px-4 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              <Image src={song.image} alt="album" className="rounded-md" width={40} height={40} />
              <div className="flex-1 overflow-hidden whitespace-nowrap">
                <p className="font-bold text-sm truncate">{song.title}</p>
                <p className="font-medium text-zinc-400 text-xs">{song.artist}</p>
              </div>
              <button
                type="button"
                aria-label={`Add ${song.title} to ${playlist.name}`}
                onClick={() => dispatch(addSongToPlaylist({ playlistId: playlist.id, songId: song.id }))}
                className="flex items-center gap-1 rounded-full border border-zinc-300 dark:border-zinc-700 px-3 py-1 text-xs font-semibold hover:border-orange-500 hover:text-orange-500"
              >
                <TbPlus size={12} /> Add
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
