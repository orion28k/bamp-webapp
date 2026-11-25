// BAMP news stories. Each post gets its own page at /featured-stories/:slug.
// Add new posts to the array; the Featured Stories page features the most
// recent one (by `date`) as the "Latest Story", ahead of the mural stories in
// artworks.ts. Slugs must not collide with artworks.ts slugs.

export type PressBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "imagePair"; images: { src: string; alt: string }[]; caption?: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "cta"; heading: string; text: string[]; label: string; href: string };

export interface PressPost {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2026-11-13"
  location?: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  body: PressBlock[];
}

export const pressPosts: PressPost[] = [
  {
    slug: "bamp-unveils-mural-banksy-exhibit-oakland",
    title: "BAMP Unveils Its Newest Mural at The Banksy Art Exhibit in Oakland",
    date: "2026-11-13",
    location: "Henry J. Kaiser Center for the Arts, Oakland",
    excerpt:
      "Hired by Kaiser Permanente, BAMP artists painted an original Oakland mural for The Banksy Art Exhibit, now open at the Henry J. Kaiser Center for the Arts.",
    coverImage: "/images/press/banksy-mural-wide.jpg",
    coverAlt: "BAMP's mural for The Banksy Art Exhibit, featuring Oakland City Hall, a DJ and an aerialist over a bright orange skyline",
    body: [
      {
        type: "paragraph",
        text: "The Bay Area Mural Program has unveiled its most recent piece at The Banksy Art Exhibit, now open at the Henry J. Kaiser Center for the Arts in Oakland. BAMP was hired by Kaiser Permanente to create an original mural for the exhibit, bringing a homegrown Oakland voice into a show built around one of the most famous street artists in the world.",
      },
      {
        type: "paragraph",
        text: "The exhibit brings together more than 60 authenticated Banksy works, including pieces like Girl with Balloon, Flower Thrower and Rude Copper. Visitors now also encounter work made right here in the Bay Area, by the artists who paint the walls of the city they're standing in.",
      },
      {
        type: "imagePair",
        images: [
          { src: "/images/press/banksy-artists-painting.jpg", alt: "BAMP artists painting the mural together" },
          { src: "/images/press/banksy-mural-detail-dj.jpg", alt: "Mural detail of a DJ at the turntables in front of Oakland City Hall" },
        ],
        caption: "BAMP artists at work, and a detail from the finished wall.",
      },
      {
        type: "paragraph",
        text: "Painted in bold oranges, yellows and blues, the mural is a love letter to Oakland: City Hall and the downtown skyline, a DJ at the turntables, an aerialist in flight, and graffiti lettering spelling out LOVE, BAMP and OAKLAND across the wall.",
      },
      {
        type: "image",
        src: "/images/press/banksy-crew-at-work.jpg",
        alt: "Four BAMP artists painting the BAMP and OAKLAND lettering on the mural",
        caption: "The BAMP crew bringing the wall to life.",
      },
      {
        type: "paragraph",
        text: "For BAMP, the project continues a mission that started on Oakland's streets: putting public art where people live, work and gather, and creating opportunities for local artists on the biggest stages available. Seeing a Bay Area mural alongside internationally known street art is a reminder that world-class work is being made in our own neighborhoods every day.",
      },
      {
        type: "cta",
        heading: "See It in Person",
        text: [
          "The Banksy Art Exhibit runs November 13 through January 3 at the Henry J. Kaiser Center for the Arts, 10 10th Street, Oakland, CA 94607.",
          "Visit the exhibit's website for tickets, dates and times.",
        ],
        label: "Visit The Banksy Exhibit",
        href: "https://thebanksyexhibit.com/oakland",
      },
    ],
  },
];

export const sortedPressPosts = [...pressPosts].sort((a, b) => b.date.localeCompare(a.date));

export const getPressPostBySlug = (slug: string) => pressPosts.find((p) => p.slug === slug);

export const formatPressDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
