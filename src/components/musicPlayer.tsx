"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";
import { TbArrowsShuffle, TbRepeat, TbRepeatOnce } from "react-icons/tb";
import { RxTrackNext, RxTrackPrevious } from "react-icons/rx";
import { FaPauseCircle, FaPlayCircle } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { cycleRepeat, nextTrack, previousTrack, removeTrack, toggleShuffle, togglePlayPause, trackEnded } from "../store/trackSlice";
import { likedSong, unlikedSong } from "../store/likedSlice";
import { useGlobalAudioPlayer } from "react-use-audio-player";
import { formatDuration } from "../lib/utils/misc";
import { Slider, Tooltip } from "@radix-ui/themes";
import { Song } from "../lib/types/song";

const FALLBACK_AUDIO = "/audio/bernadya.mp3";

export default function MusicPlayer() {
  const dispatch = useDispatch();
  const { currentTrack, playId, position: queuePosition, order, shuffle, repeat } = useSelector((state: RootState) => state.track);

  const likedTrack = useSelector((state: RootState) => state.liked.list);

  // Redux (currentTrack.isPlay) is the single source of truth; the audio element only follows it.
  const { play, pause, stop, loop, duration, seek, playing, isReady, getPosition, load } = useGlobalAudioPlayer();
  const [position, setPosition] = useState<number>(0);
  // Last play/pause state sent to the audio, so play() is never called twice (it would overlap the sound).
  const appliedRef = useRef<boolean | null>(null);

  const trackId = currentTrack?.id;
  const src = currentTrack?.music || FALLBACK_AUDIO;
  const wantPlay = !!currentTrack?.isPlay;

  const handleLike = (track: Song) => {
    dispatch(likedSong(track));
  };

  const handleUnlike = (track: Song) => {
    dispatch(unlikedSong(track.id));
  };

  const handleTogglePlay = () => {
    dispatch(togglePlayPause());
  };

  const handleRemoveTrack = () => {
    dispatch(removeTrack());
  };

  const canGoBack = queuePosition > 0 || repeat === "all";
  const canGoForward = order.length > 0;

  // Like most players: after 3 seconds, or on the first track, Previous restarts the current track.
  const handlePrevious = () => {
    if (!currentTrack) return;
    if (getPosition() > 3 || !canGoBack) {
      seek(0);
      setPosition(0);
    } else {
      dispatch(previousTrack());
    }
  };

  const handleNext = () => {
    dispatch(nextTrack());
  };

  // Load the audio whenever a track starts from the beginning (playId changes), not on play/pause.
  useEffect(() => {
    appliedRef.current = null;
    setPosition(0);
    if (trackId === undefined) {
      stop();
      return;
    }
    load(src, {
      format: "mp3",
      onend: () => {
        dispatch(trackEnded());
      },
    });
  }, [playId, trackId, src, load, stop, dispatch]);

  // Repeat one loops the audio itself, so the track never ends.
  useEffect(() => {
    loop(repeat === "one");
  }, [repeat, playId, loop]);

  // Sync the audio with the Redux play state. pause() keeps the position, unlike stop().
  useEffect(() => {
    if (trackId === undefined || !isReady) return;
    if (appliedRef.current === wantPlay) return;
    appliedRef.current = wantPlay;
    if (wantPlay) {
      play();
    } else {
      pause();
    }
  }, [trackId, wantPlay, isReady, play, pause]);

  // Update the progress bar on each frame, only while audio is playing.
  useEffect(() => {
    setPosition(getPosition());
    if (!playing) return;

    let frame = requestAnimationFrame(function tick() {
      setPosition(getPosition());
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, getPosition]);

  return (
    <div className="px-4 h-[340px] w-full">
      <div className="bg-zinc-800 shadow-lg flex flex-col p-1 rounded-2xl h-full w-full relative">
        <div className="absolute top-2 right-2">{!currentTrack ? "" : <IoCloseCircle className="shadow-lg rounded-full text-black" size={28} onClick={handleRemoveTrack} />}</div>
        {!currentTrack ? (
          <div className="rounded-xl aspect-video h-full w-full object-cover object-top bg-black grid place-items-center text-xs">No Track Playing</div>
        ) : (
          <Image src={currentTrack.image} alt="album" className="rounded-xl aspect-video h-full w-full object-cover object-top" />
        )}
        <div className="flex flex-col justify-between">
          <div className="flex justify-between items-center p-2 gap-2 mb-2">
            <div className="w-11/12 overflow-hidden whitespace-nowrap">
              <h1 className="font-bold text-sm mt-2 truncate running-text">{!currentTrack ? "No Title" : currentTrack.title}</h1>
              <h4 className="font-medium text-zinc-400 text-xs">{!currentTrack ? "No Artist" : currentTrack.artist}</h4>
            </div>
            <div className="w-1/12">
              {currentTrack && likedTrack.some((track) => track.id === currentTrack.id) ? (
                <IoMdHeart className="cursor-pointer text-red-500" onClick={() => handleUnlike(currentTrack)} />
              ) : (
                <IoMdHeartEmpty className="cursor-pointer" onClick={() => currentTrack && handleLike(currentTrack)} />
              )}
            </div>
          </div>
          <div className="w-full px-2">
            <Slider
              value={[position]}
              max={duration}
              size="1"
              variant="soft"
              color="orange"
              onValueChange={([values]) => {
                setPosition(values);
                seek(values);
              }}
              className="w-full"
            />
            <div className="flex flex-row justify-between text-xs mt-1">
              <p>{formatDuration(position, position > 3600 ? "hh:mm:ss" : "mm:ss")}</p>
              <p>{formatDuration(duration, duration > 3600 ? "hh:mm:ss" : "mm:ss")}</p>
            </div>
          </div>
          <div className="flex flex-row items-center justify-between p-2">
            <Tooltip content={shuffle ? "Shuffle: on" : "Shuffle: off"}>
              <button type="button" aria-label="Shuffle" aria-pressed={shuffle} onClick={() => dispatch(toggleShuffle())} className={shuffle ? "text-orange-500" : ""}>
                <TbArrowsShuffle />
              </button>
            </Tooltip>
            <Tooltip content="Previous">
              <button type="button" aria-label="Previous" onClick={handlePrevious} disabled={!currentTrack} className="disabled:opacity-40">
                <RxTrackPrevious />
              </button>
            </Tooltip>

            {!currentTrack ? (
              <FaPlayCircle size={28} className="opacity-40" />
            ) : wantPlay ? (
              <FaPauseCircle size={28} className="cursor-pointer" onClick={handleTogglePlay} />
            ) : (
              <FaPlayCircle size={28} className="cursor-pointer" onClick={handleTogglePlay} />
            )}

            <Tooltip content="Next">
              <button type="button" aria-label="Next" onClick={handleNext} disabled={!canGoForward} className="disabled:opacity-40">
                <RxTrackNext />
              </button>
            </Tooltip>
            <Tooltip content={repeat === "off" ? "Repeat: off" : repeat === "all" ? "Repeat: all" : "Repeat: one"}>
              <button type="button" aria-label="Repeat" onClick={() => dispatch(cycleRepeat())} className={repeat === "off" ? "" : "text-orange-500"}>
                {repeat === "one" ? <TbRepeatOnce /> : <TbRepeat />}
              </button>
            </Tooltip>
          </div>
        </div>
      </div>
    </div>
  );
}
