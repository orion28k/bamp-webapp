// Combined list behind the Featured Stories page and the homepage "Featured
// Artwork" tiles: news stories (pressPosts.ts, newest first) followed by mural
// stories (artworks.ts). Every story lives at /featured-stories/:slug.
import { artworks } from "./artworks";
import { sortedPressPosts, formatPressDate } from "./pressPosts";

export interface StorySummary {
  slug: string;
  title: string;
  image?: string;
  imageAlt: string;
  excerpt: string;
  artist?: string;
  location?: string;
  date?: string;
}

export const featuredStories: StorySummary[] = [
  ...sortedPressPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    image: p.coverImage,
    imageAlt: p.coverAlt,
    excerpt: p.excerpt,
    location: p.location,
    date: formatPressDate(p.date),
  })),
  ...artworks.map((a) => ({
    slug: a.slug,
    title: a.title,
    image: a.image,
    imageAlt: a.title,
    excerpt: a.description,
    artist: a.artist,
    location: a.location,
    date: a.year,
  })),
];

export const storyHref = (slug: string) => `/featured-stories/${slug}`;
