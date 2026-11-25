export interface Quote {
  text: string;
  attribution: string;
}

export interface Artwork {
  slug: string;
  image?: string;
  image2?: string;
  image2AfterParagraph?: number;
  additionalImages?: string[];
  postImageText?: string;
  heroPosition?: string;
  heroFit?: "cover" | "contain";
  heroNaturalSize?: boolean;
  title: string;
  description: string;
  location: string;
  artist: string;
  year: string;
  betweenQuotesImage?: string;
  quotes?: Quote[];
}

export const artworks: Artwork[] = [
  {
    slug: "our-stories-in-the-stars",
    image: "/images/murals/featured-malcolm-x-academy-mural.jpg",
    title: "Our Stories in the Stars",
    description:
      "The Bay Area Mural Program (BAMP) partnered with Malcolm X Academy art teacher Selina Lee and the graduating fifth-grade class to create a vibrant legacy through a grant from the San Francisco Education Fund. Through an interactive painting workshop, a facilitated design process and BAMP mentorship visits, students designed a 6′ × 16′ mural titled Our Stories in the Stars, which now serves as a centerpiece in the school's entryway. The scene symbolizes the limitless future of the scholars, weaving in specific cultural and personal symbols that reflect their unique experiences and resilience. In a particularly serendipitous circumstance, the mural was completed on May 19, Malcolm X's birthday.",
    betweenQuotesImage: "/images/murals/schools-malcolm-x-workshop.png",
    quotes: [
      {
        text: "It was honestly so beautiful to witness the students coming together, supporting one another, and truly collaborating throughout the process. Seeing their ideas transform into something real and lasting meant a lot, not just for the students, but for all of us at MXA.",
        attribution: "Selina Lee, Art Teacher, Malcolm X Academy",
      },
      {
        text: "Thank you to the BAMP team and to Ms. Selina for bringing this inspiring opportunity to our scholars. It was wonderful to see the partnership, creativity, and joy among our students throughout this experience. To top it all off, our school now has a lasting piece of memorabilia from this inspiring class that will continue to remind us of the collaboration and artistic expression our 5th graders shared together.",
        attribution: "Principal Kerri Seow, Malcolm X Academy",
      },
    ],
    location: "Malcolm X Academy, San Francisco, CA",
    artist: "Jordan Wiebe, Selina Lee, and Malcolm X Academy Students",
    year: "2026",
  },
  {
    slug: "hoop-dreams",
    image: "/images/murals/sports-all-star-bamp-timothy-b-2.jpeg",
    additionalImages: [
      "/images/murals/sports-all-star-bamp-timothy-b-4.jpeg",
      "/images/murals/sports-all-star-bamp-timothy-b-3.jpeg",
    ],
    title: "Hoop Dreams",
    description:
      '"Hoop Dreams" was unveiled during NBA All-Star Weekend 2025 as part of a larger effort to highlight the creativity, culture, and identity of the Bay Area through public art. The mural reflects the connection between basketball, community, and self-expression while celebrating the energy and diversity that continue to shape the region. As visitors from around the world gathered for All-Star festivities, murals like "Hoop Dreams" helped ensure local artists and neighborhood stories remained at the center of the celebration. (nba.com)\n\nBeyond the artwork itself, "Hoop Dreams" represents the impact murals can have within a community. Public art has the ability to inspire young people, create conversation, and transform everyday spaces into places of connection and pride. Through projects like this, BAMP continues its mission of uplifting artists and communities while using murals as a tool for storytelling, culture, and opportunity.',
    location: "Downtown Oakland, CA",
    artist: "Timothy B & BAMP",
    year: "2025",
  },
  {
    slug: "oakland-zoo",
    image: "/images/murals/community-oakland-zoo-1.jpg",
    heroNaturalSize: true,
    image2: "/images/murals/community-oakland-zoo-2.jpg",
    image2AfterParagraph: 0,
    title: "Oakland Zoo",
    description:
      'The Bay Area Mural Program team recently completed a mural installation for the lower gondola station at the Oakland Zoo, helping transform the California Trail experience into something even more colorful and immersive for visitors. Positioned at the base of the gondola ride, the mural welcomes guests as they begin their journey up the hill and serves as a visual celebration of California\'s native wildlife and landscapes.\n\nWorking from a design developed by the zoo, BAMP brought the artwork to life through large-scale mural production and installation. The piece features animals visitors encounter throughout the California Trail experience, including bison, condors, bears, and hummingbirds, all set within vibrant California-inspired scenery that reflects the natural beauty of the region.\n\nProjects like this are a reminder of how public art can enhance shared spaces and create memorable experiences for families, students, and visitors of all ages. We\'re grateful to have collaborated on a project that connects art, education, nature, and community in such a unique setting, and proud to continue bringing large-scale artwork to public spaces across the Bay Area.',
    location: "Oakland Zoo, Oakland, CA",
    artist: "Andre Jahmora, Rachel Wolfe, and Oakland Zoo",
    year: "2025",
  },
  {
    slug: "the-black-port",
    image: "/images/murals/community-black-port-1.jpg",
    image2: "/images/murals/community-black-port-2.jpg",
    heroPosition: "right 90%",
    title: "The Black Port",
    description:
      "In the shadows of the coliseum sits a new mural visible from the Hegenberger bridge. The Black Port commissioned by Black Cultural Zone acts as a representation of the black labor force in our area. It also serves as a reminder of the importance of career-oriented role models in underrepresented environments.",
    postImageText:
      "Check this mural out at one of Black Cultural Zone's new buildings and experience it for yourself.",
    location: "Black Cultural Zone, Oakland, CA",
    artist: "BAMP",
    year: "2026",
  },
  {
    slug: "bamp-x-eoydc-youth-mural-project",
    image: "/images/murals/community-eoydc-mural.jpg",
    title: "BAMP x EOYDC Youth Mural Project",
    description:
      "We recently partnered with EOYDC to create a collaborative mural inspired directly by the ideas and voices of EOYDC youth.\n\nAs part of the project, our team led an eight-week workshop series with youth participants focused on creativity, collaboration, and mural-making, with support from Jamani working closely alongside the youth throughout the process. The final mural design was developed using themes shared by the participants, including community, music, sports, dance, love, and East Oakland pride.\n\nUsing a simplified paint-by-number style, youth were able to actively participate in bringing the wall to life alongside our artist team. Over two weeks on-site, the project became more than just a mural. It became a creative experience centered around mentorship, self-expression, and community connection.\n\nWe're grateful to the youth and staff at EOYDC for trusting us with this project and excited to continue creating public art that uplifts local voices.",
    location: "East Oakland, CA",
    artist: "BAMP & EOYDC Youth",
    year: "2026",
  },
];

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}
