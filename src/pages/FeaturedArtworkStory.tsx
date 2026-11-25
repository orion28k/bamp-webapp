import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, User, Calendar, ArrowLeft } from "lucide-react";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import type { Artwork } from "@/data/artworks";

const BASE_URL = "https://thebamp.org";

const FeaturedArtworkStory = ({ artwork }: { artwork: Artwork }) => {
  const descriptionSnippet = artwork.description
    .replace(/\n/g, " ")
    .slice(0, 155)
    .trimEnd()
    .replace(/[.,]$/, "");

  const artworkSchema = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title,
    description: artwork.description.replace(/\n/g, " "),
    ...(artwork.image && { image: `${BASE_URL}${artwork.image}` }),
    url: `${BASE_URL}/featured-stories/${artwork.slug}`,
    artMedium: "Mural",
    artworkSurface: "Wall",
    dateCreated: artwork.year,
    locationCreated: {
      "@type": "Place",
      name: artwork.location,
    },
    creator: {
      "@type": "Organization",
      name: artwork.artist,
    },
    creator2: {
      "@type": "NonprofitOrganization",
      name: "Bay Area Mural Program",
      alternateName: "BAMP",
      url: BASE_URL,
    },
  };

  return (
    <>
      <SEO
        title={`${artwork.title} | BAMP Mural — ${artwork.location}`}
        description={`${descriptionSnippet}…`}
        canonical={`/featured-stories/${artwork.slug}`}
        ogType="article"
        keywords={`BAMP, Bay Area Mural Program, ${artwork.location}, mural, public art, ${artwork.artist}, ${artwork.year}`}
        {...(artwork.image && { ogImage: `${BASE_URL}${artwork.image}` })}
        schema={artworkSchema}
      />
      <PageHero
        title={artwork.title}
        subtitle="Featured Stories"
        backgroundImage={artwork.image}
        imagePosition={artwork.heroPosition ?? "center 40%"}
        breadcrumbs={[
          { label: "Featured Stories", href: "/featured-stories" },
          { label: artwork.title, href: `/featured-stories/${artwork.slug}` },
        ]}
      />
      <PostBody artwork={artwork} />
    </>
  );
};

const PostBody = ({ artwork }: { artwork: Artwork }) => {

  return (
    <article className="py-20 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <Link
          to="/featured-stories"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-12 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Featured Stories
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Metadata bar */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-10 pb-8 border-b border-border">
            {artwork.artist && (
              <div className="flex items-center gap-2 text-sm text-black">
                <User className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="font-semibold">{artwork.artist}</span>
              </div>
            )}
            {artwork.location && (
              <div className="flex items-center gap-2 text-sm text-black">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span>{artwork.location}</span>
              </div>
            )}
            {artwork.year && (
              <div className="flex items-center gap-2 text-sm text-black">
                <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
                <span>{artwork.year}</span>
              </div>
            )}
          </div>

          {/* Hero image */}
          {artwork.image ? (
            artwork.heroNaturalSize ? (
              <div className="rounded-2xl overflow-hidden mb-12 shadow-xl">
                <img src={artwork.image} alt={artwork.title} className="w-full h-auto block" />
              </div>
            ) : (
            <div className="rounded-2xl overflow-hidden mb-12 shadow-xl aspect-[3/2] bg-bamp-charcoal">
              <img src={artwork.image} alt={artwork.title} className={`w-full h-full ${artwork.heroFit === "contain" ? "object-contain" : "object-cover"}`} />
            </div>
            )
          ) : (
            <div className="rounded-2xl mb-12 aspect-[3/2] bg-bamp-charcoal flex items-center justify-center">
              <span className="font-accent text-white/40 text-xl tracking-widest uppercase">Image Coming Soon</span>
            </div>
          )}

          {/* Body text */}
          <div className="max-w-3xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              {artwork.title}
            </h1>
            <div className="font-body text-black text-lg leading-relaxed mb-10 flex flex-col gap-5">
              {artwork.description.split("\n\n").map((para, i) => (
                <div key={i} className="flex flex-col gap-5">
                  <p>{para}</p>
                  {artwork.image2 && artwork.image2AfterParagraph === i && (
                    <div className="rounded-2xl overflow-hidden shadow-xl aspect-[16/7]">
                      <img src={artwork.image2} alt={`${artwork.title} — detail`} className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {artwork.additionalImages && artwork.additionalImages.length > 0 && (
              <div className="flex flex-col gap-6 mb-10">
                {artwork.additionalImages.map((src, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden shadow-xl aspect-[16/7]">
                    <img src={src} alt={`${artwork.title} ${i + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}

            {artwork.image2 && artwork.image2AfterParagraph === undefined && (
              <div className="rounded-2xl overflow-hidden mb-6 shadow-xl aspect-[16/7]">
                <img src={artwork.image2} alt={`${artwork.title} — detail`} className="w-full h-full object-cover" />
              </div>
            )}

            {artwork.postImageText && (
              <p className="font-body text-black text-lg leading-relaxed mb-12">
                {artwork.postImageText}
              </p>
            )}

            {artwork.quotes && artwork.quotes.length > 0 && (
              <div className="flex flex-col gap-8 mt-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  In Their Own Words
                </h2>
                {artwork.quotes.map((quote, i) => (
                  <div key={i} className="flex flex-col gap-8">
                    <motion.blockquote
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                      className="bg-bamp-cream rounded-2xl p-8 relative"
                    >
                      <span className="font-display text-6xl text-primary/20 leading-none absolute top-4 left-6 select-none">
                        &ldquo;
                      </span>
                      <p className="font-body text-black text-base leading-relaxed italic mt-4 mb-4">
                        {quote.text}
                      </p>
                      <footer className="font-body text-sm font-bold text-primary">
                        — {quote.attribution}
                      </footer>
                    </motion.blockquote>
                    {artwork.betweenQuotesImage && i === 0 && (
                      <div className="rounded-2xl overflow-hidden shadow-xl aspect-[3/2]">
                        <img
                          src={artwork.betweenQuotesImage}
                          alt={`${artwork.title} — workshop`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </article>
  );
};

export default FeaturedArtworkStory;
