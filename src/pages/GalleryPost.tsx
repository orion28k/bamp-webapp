import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, User, Calendar, ArrowLeft, Tag } from "lucide-react";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import { artworks, allGroups, artworkSlug, legacyGallerySlugs, getBaseTitle, type GalleryArtwork } from "@/data/galleryArtworks";

const BASE_URL = "https://thebamp.org";

const GalleryPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const artwork = artworks.find((a) => artworkSlug(a) === slug);

  if (!artwork) {
    const renamed = slug ? legacyGallerySlugs[slug] : undefined;
    return <Navigate to={renamed ? `/gallery/${renamed}` : "/gallery"} replace />;
  }

  const group = allGroups.find((g) => g.images.some((img) => artworkSlug(img) === slug));
  const groupImages = group ? group.images : [artwork];

  // Related: same category, different mural group
  const groupBaseTitle = getBaseTitle(artwork.title);
  const related = artworks
    .filter((a) => a.category === artwork.category && getBaseTitle(a.title) !== groupBaseTitle)
    .slice(0, 4);

  const description = [
    `${getBaseTitle(artwork.title)} mural`,
    artwork.artist ? `by ${artwork.artist}` : null,
    artwork.location ? `in ${artwork.location}` : null,
    artwork.year ? `(${artwork.year})` : null,
    `— a BAMP public art project.`,
  ]
    .filter(Boolean)
    .join(" ")
    .slice(0, 155);

  const schema = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: getBaseTitle(artwork.title),
    description,
    image: `${BASE_URL}${artwork.src}`,
    url: `${BASE_URL}/gallery/${slug}`,
    artMedium: "Mural",
    artworkSurface: "Wall",
    ...(artwork.year && { dateCreated: artwork.year }),
    locationCreated: {
      "@type": "Place",
      name: artwork.location,
    },
    creator: {
      "@type": "Organization",
      name: artwork.artist,
    },
    contributor: {
      "@type": "NonprofitOrganization",
      name: "Bay Area Mural Program",
      alternateName: "BAMP",
      url: BASE_URL,
    },
  };

  return (
    <>
      <SEO
        title={`${getBaseTitle(artwork.title)} | BAMP Mural Gallery`}
        description={description}
        canonical={`/gallery/${slug}`}
        ogType="article"
        keywords={`BAMP, Bay Area Mural Program, ${artwork.location}, ${artwork.category} mural, public art, ${artwork.artist}${artwork.year ? `, ${artwork.year}` : ""}`}
        ogImage={`${BASE_URL}${artwork.src}`}
        schema={schema}
      />
      <PageHero
        title={getBaseTitle(artwork.title)}
        subtitle={artwork.category}
        backgroundImage={artwork.src}
        breadcrumbs={[
          { label: "Gallery", href: "/gallery" },
          { label: getBaseTitle(artwork.title), href: `/gallery/${slug}` },
        ]}
      />
      <PostBody artwork={artwork} groupImages={groupImages} related={related} />
    </>
  );
};

const PostBody = ({
  artwork,
  groupImages,
  related,
}: {
  artwork: GalleryArtwork;
  groupImages: GalleryArtwork[];
  related: GalleryArtwork[];
}) => {
  return (
    <article className="py-20 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-12 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Metadata bar */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-10 pb-8 border-b border-border">
            <div className="flex items-center gap-2 text-sm text-black">
              <Tag className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="font-semibold">{artwork.category}</span>
            </div>
            {artwork.artist && (
              <div className="flex items-center gap-2 text-sm text-black">
                <User className="w-4 h-4 text-primary flex-shrink-0" />
                <span>{artwork.artist}</span>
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

          {/* All images in this mural group */}
          <div className="flex flex-col gap-8 mb-12">
            {groupImages.map((img) => (
              <figure
                key={img.src}
                className="rounded-2xl overflow-hidden shadow-xl bg-bamp-charcoal"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto block"
                />
                <figcaption className="px-5 py-3 text-sm text-white font-body border-t border-white/10">
                  <span className="font-semibold">{img.title}</span>
                  {img.artist && <> &middot; {img.artist}</>}
                  {img.location && <>, {img.location}</>}
                  {img.year && <> ({img.year})</>}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Related murals */}
          {related.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                More {artwork.category} Murals
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((rel) => (
                  <Link
                    key={rel.src}
                    to={`/gallery/${artworkSlug(rel)}`}
                    className="group rounded-xl overflow-hidden aspect-square block"
                  >
                    <img
                      src={rel.src}
                      alt={rel.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
};

export default GalleryPost;
