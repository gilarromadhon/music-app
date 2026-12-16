"use client"
import { Avatar } from '@radix-ui/themes';
import { usePathname, useRouter } from 'next/navigation';
import React, { useState } from 'react'

const searchUrl = (query: string) => (query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");

// `initialQuery` fills the search box on /search, where the query comes from the URL.
export default function Topbar({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);

  // On /search the results update while typing; elsewhere typing opens /search.
  const handleChange = (value: string) => {
    setQuery(value);
    if (pathname === "/search") {
      router.replace(searchUrl(value));
    } else if (value.trim()) {
      router.push(searchUrl(value));
    }
  };

  return (
    <div className="flex justify-between items-center p-4">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          router.push(searchUrl(query));
        }}
      >
        <input
          type="search"
          value={query}
          onChange={(event) => handleChange(event.target.value)}
          aria-label="Search by artist, song or albums"
          placeholder="Search by artist, song or albums"
          autoFocus={pathname === "/search"}
          className="text-black dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-700 w-60 p-2 px-4 text-xs bg-zinc-100 dark:bg-zinc-900"
        />
      </form>
      <div className="flex items-center gap-2 p-1 rounded-3xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-xs w-24 text-black dark:text-white">
        <Avatar
          src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop"
          fallback="A"
          size="1"
          radius="full"
        />
        <h1>Gilar</h1>
      </div>
    </div>
  );
}
