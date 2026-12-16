import SearchResults from "@/components/searchResults";

// Server page so the query comes from the URL (/search?q=...) without a Suspense boundary.
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = Array.isArray(q) ? q[0] ?? "" : q ?? "";
  return <SearchResults query={query} />;
}
