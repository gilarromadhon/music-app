"use client";

import { DropdownMenu } from "@radix-ui/themes";
import React from "react";
import { TbDotsVertical } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { Song } from "@/lib/types/song";
import { likedSong, unlikedSong } from "@/store/likedSlice";
import { addSongToPlaylist, createPlaylist } from "@/store/playlistSlice";
import { RootState } from "@/store/store";

// The ⋮ menu of a song row. `extraItems` adds page-specific actions, such as "Remove from this playlist".
export default function SongMenu({ song, extraItems }: { song: Song; extraItems?: React.ReactNode }) {
  const dispatch = useDispatch();
  const playlists = useSelector((state: RootState) => state.playlists.list);
  const isLiked = useSelector((state: RootState) => state.liked.list.some((liked) => liked.id === song.id));

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <button type="button" aria-label={`More options for ${song.title}`} className="cursor-pointer">
          <TbDotsVertical />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content size="1" color="orange">
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Add to playlist</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            {playlists.map((playlist) => {
              const added = playlist.songIds.includes(song.id);
              return (
                <DropdownMenu.Item key={playlist.id} disabled={added} onSelect={() => dispatch(addSongToPlaylist({ playlistId: playlist.id, songId: song.id }))}>
                  {playlist.name}
                  {added ? " ✓" : ""}
                </DropdownMenu.Item>
              );
            })}
            {playlists.length > 0 && <DropdownMenu.Separator />}
            <DropdownMenu.Item onSelect={() => dispatch(createPlaylist({ songId: song.id }))}>+ New playlist</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Item onSelect={() => dispatch(isLiked ? unlikedSong(song.id) : likedSong(song))}>
          {isLiked ? "Remove from Liked Songs" : "Add to Liked Songs"}
        </DropdownMenu.Item>
        {extraItems}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
