"use client"
import React from 'react'
import Link from "next/link";
import { GoGear, GoHomeFill } from 'react-icons/go';
import { RiCompassDiscoverLine } from 'react-icons/ri';
import { LuLibrary } from 'react-icons/lu';
import { IoMdHeartEmpty } from 'react-icons/io';
import { usePathname, useRouter } from 'next/navigation';
import { TiPlus } from 'react-icons/ti';
import { BiLogoSoundcloud } from 'react-icons/bi';
import { Em } from '@radix-ui/themes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { createPlaylist } from '@/store/playlistSlice';

export default function Navbar() {
  const location = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const playlists = useSelector((state: RootState) => state.playlists.list);

  const navList = [
    {
      icon: <GoHomeFill className='text-black dark:text-white' />,
      label: "Home",
      link: "/",
    },
    {
      icon: <RiCompassDiscoverLine className='text-black dark:text-white' />,
      label: "Discover",
      link: "/discover",
    },
    {
      icon: <LuLibrary className='text-black dark:text-white' />,
      label: "Library",
      link: "/library",
    },
    {
      icon: <IoMdHeartEmpty className='text-black dark:text-white' />,
      label: "Liked Songs",
      link: "/liked",
    },
    {
      icon: <GoGear className='text-black dark:text-white' />,
      label: "Settings",
      link: "/settings",
    },
  ];

  const handleCreatePlaylist = () => {
    const action = createPlaylist();
    dispatch(action);
    router.push(`/playlist/${action.payload.id}`);
  };

  return (
    <div className="w-60 py-4 bg-zinc-100 dark:bg-zinc-950 flex flex-col items-start border-r-2 border-zinc-200 dark:border-zinc-800">
      {/* <Image src={Logo} alt="logo" className="mb-8 ml-4" /> */}
      <div className="flex items-center gap-2 text-orange-500">
        <BiLogoSoundcloud className="mb-8 ml-4" size={48} />
        <div className="h-14 font-bold">
          Sound<Em>Bank</Em>
        </div>
      </div>
      <h5 className="text-zinc-400 ml-4 mb-2 font-semibold text-sm">Menu</h5>
      <nav className="flex flex-col w-full">
        {navList.map((item) => (
          <Link href={item.link} key={item.label} className={`flex items-center gap-2 p-2 px-4 ${item.link === location ? "bg-zinc-200 dark:bg-zinc-900 font-semibold" : "hover:bg-zinc-200 dark:hover:bg-zinc-900"}`}>
            <div>{item.icon}</div>
            <h6 className="text-xs text-black dark:text-white">{item.label}</h6>
          </Link>
        ))}
      </nav>

      <div className="p-2 px-4 w-full">
        <div className="border-b border-zinc-200 dark:border-gray-950 w-full"></div>
      </div>
      <h5 className="text-zinc-400 ml-4 my-2 font-semibold text-sm">Playlists</h5>
      <nav className="flex flex-col w-full">
        {playlists.map((playlist) => {
          const link = `/playlist/${playlist.id}`;
          return (
            <Link
              key={playlist.id}
              href={link}
              className={`flex items-center gap-2 p-2 px-4 ${link === location ? "bg-zinc-200 dark:bg-zinc-900 font-semibold" : "hover:bg-zinc-200 dark:hover:bg-zinc-900 hover:font-semibold"}`}
            >
              <div className={`w-5 h-5 shrink-0 bg-gradient-to-tr ${playlist.color} rounded-md`}></div>
              <span className="text-xs text-black dark:text-white truncate">{playlist.name}</span>
            </Link>
          );
        })}
        <button type="button" onClick={handleCreatePlaylist} className="flex items-center gap-2 p-2 px-4 text-xs text-orange-500 hover:bg-zinc-200 dark:hover:bg-zinc-900 hover:font-semibold">
          Create new playlist <TiPlus size={16} />
        </button>
      </nav>
    </div>
  );
}
