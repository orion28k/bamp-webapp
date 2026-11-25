import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Filter, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import { artworks, allGroups, artworkSlug, type GalleryArtwork, type MuralGroup } from "@/data/galleryArtworks";

const INITIAL_COUNT = 12;
const LOAD_MORE_COUNT = 12;

const categories = ["All", ...new Set(artworks.map((art) => art.category))];

interface GalleryImageProps {
  src: string;
  alt: string;
}

const GalleryImage = ({ src, alt }: GalleryImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full bg-muted overflow-hidden">
      {!isLoaded && <div className="absolute inset-0 bg-muted animate-pulse" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

interface MuralCarouselProps {
  group: MuralGroup;
  onImageClick: (img: GalleryArtwork) => void;
}

const MuralCarousel = ({ group, onImageClick }: MuralCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isMultiple = group.images.length > 1;
  const currentImage = group.images[currentIndex];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i - 1 + group.images.length) % group.images.length);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i + 1) % group.images.length);
  };

  return (
    <div className="relative w-full h-full" onClick={() => onImageClick(currentImage)}>
      <GalleryImage src={currentImage.src} alt={currentImage.alt} />
      {isMultiple && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-black/55 rounded-full text-white hover:bg-black/80 transition-all duration-200 opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-black/55 rounded-full text-white hover:bg-black/80 transition-all duration-200 opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="absolute top-2 right-2 z-20 px-2 py-0.5 bg-black/60 rounded-full text-white text-xs font-accent tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {currentIndex + 1} / {group.images.length}
          </div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {group.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(i);
                }}
                aria-label={`Go to image ${i + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  i === currentIndex ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const Gallery = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(() => {
    const cat = searchParams.get("category");
    return cat && categories.includes(cat) ? cat : "All";
  });

  const handleImageClick = (img: GalleryArtwork) => {
    navigate(`/gallery/${artworkSlug(img)}`);
  };

  const filteredGroups =
    activeCategory === "All"
      ? allGroups
      : allGroups.filter((group) =>
          group.images.some((img) => img.category === activeCategory)
        );

  return (
    <>
      <SEO
        title="Mural Gallery | 100+ Public Art Projects in Oakland & the Bay Area | BAMP"
        description="Browse BAMP's portfolio of 100+ murals across Oakland, San Francisco, and the Bay Area — from NBA All-Star installations to school corridors, community spaces, and activism art."
        canonical="/gallery"
        keywords="mural gallery, Oakland murals, Bay Area public art, BAMP murals, community murals, large-scale murals, street art Oakland"
        schema={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "BAMP Mural Gallery",
          description:
            "100+ large-scale public murals created by the Bay Area Mural Program (BAMP) across Oakland, San Francisco, and the greater Bay Area.",
          url: "https://thebamp.org/gallery",
          creator: {
            "@type": "NonprofitOrganization",
            name: "Bay Area Mural Program",
            alternateName: "BAMP",
            url: "https://thebamp.org",
          },
        }}
      />
      <PageHero
        title="Our Gallery"
        subtitle="Portfolio"
        description="Explore a selection of BAMP's public art projects across Oakland and the greater Bay Area, from neighborhood schools to NBA All-Star installations."
        backgroundImage="/images/murals/community-oaklandzoo.png"
        breadcrumbs={[{ label: "Gallery", href: "/gallery" }]}
        imagePosition="35% center"
        imageScale={1.25}
      />

      <GallerySection
        groups={filteredGroups}
        onImageClick={handleImageClick}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
      />
    </>
  );
};

interface GallerySectionProps {
  groups: MuralGroup[];
  onImageClick: (img: GalleryArtwork) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  categories: string[];
}

const GallerySection = ({
  groups,
  onImageClick,
  activeCategory,
  setActiveCategory,
  categories,
}: GallerySectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  useEffect(() => {
    setVisibleCount(INITIAL_COUNT);
  }, [groups]);

  const visibleGroups = groups.slice(0, visibleCount);
  const hasMore = visibleCount < groups.length;

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <Filter className="w-5 h-5 text-black" />
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              className={`rounded-full ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "border-border hover:bg-muted"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, index) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: (index % LOAD_MORE_COUNT) * 0.04,
                }}
                className="relative group cursor-pointer overflow-hidden rounded-xl"
              >
                <div className="aspect-square">
                  <MuralCarousel group={group} onImageClick={onImageClick} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bamp-charcoal/90 via-bamp-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-2">
                    {group.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {group.title}
                  </h3>
                  <p className="text-white text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {group.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {groups.length === 0 && (
          <div className="text-center py-20">
            <p className="text-black text-lg">
              No artworks found in this category.
            </p>
          </div>
        )}

        {/* Load More */}
        {hasMore && (
          <motion.div
            className="flex flex-col items-center gap-2 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm text-black">
              Showing {visibleCount} of {groups.length}
            </p>
            <Button
              onClick={() => setVisibleCount((v) => v + LOAD_MORE_COUNT)}
              variant="outline"
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 py-5"
            >
              Load More
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
