import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Paintbrush, Building2, Heart, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { featuredStories, storyHref } from "@/data/featuredStories";
import SEO from "@/components/SEO";

// Hero Carousel
const SLIDE_INTERVAL = 6000;

interface HeroSlide {
  id: string;
  bg: string;
  bgPosition: string;
  bgAlt: string;
  /** Optional multi-image background, shown side by side (e.g. a triptych). */
  bgPanels?: { src: string; position?: string }[];
  flipBg?: boolean;
  subtitle?: string;
  titleLine1: string;
  titleGradient: string;
  titleLine3?: string;
  description: string;
  ctas: { label: string; href: string }[];
}

const heroSlides: HeroSlide[] = [
  {
    id: "bamp",
    bg: "/images/heroes/mural-tour-downtown-oakland.jpg",
    bgPosition: "90% top",
    bgAlt: "A guide in a colorful jacket leading a group past murals in downtown Oakland",
    titleLine1: "We Are The",
    titleGradient: "Bay Area",
    titleLine3: "Mural Program",
    description:
      "The Bay Area Mural Program is an award-winning nonprofit public art organization delivering large-scale murals for communities, schools, and partners across the Bay Area and beyond.",
    ctas: [{ label: "Featured Stories", href: "/featured-stories" }],
  },
  {
    id: "donors",
    bg: "/images/heroes/donors-thank-you.jpg",
    bgPosition: "center top",
    bgAlt: "BAMP supporters gathered in downtown Oakland in front of a Stephen Curry mural",
    titleLine1: "Thanks to",
    titleGradient: "Our Donors",
    description:
      "Your generosity brings public art to life across the Bay Area. Thank you for supporting our artists, our youth, and our communities.",
    ctas: [{ label: "Donate", href: "/donate" }],
  },
  {
    id: "valkyries",
    bg: "/images/murals/sports-illuminaries-valkyries.png",
    bgPosition: "center center",
    bgAlt: "BAMP's three Golden State Valkyries murals in Oakland and San Francisco",
    bgPanels: [
      { src: "/images/murals/sports-valkieriesunitedplayas1.jpg", position: "center 40%" },
      { src: "/images/murals/sports-illuminaries-valkyries.png", position: "35% center" },
      { src: "/images/murals/IMG_3342.jpg", position: "center 45%" },
    ],
    subtitle: "Congratulations, Golden State Valkyries",
    titleLine1: "WNBA",
    titleGradient: "Champions",
    description:
      "BAMP congratulates the Golden State Valkyries on their championship win! We're proud to have painted murals celebrating this team and its fans, and we're cheering along with the whole Bay Area.",
    ctas: [{ label: "See Our Sports Murals", href: "/gallery" }],
  },
  {
    id: "gala",
    bg: "/images/gala/gala-2023-ballroom.jpg",
    bgPosition: "center 40%",
    bgAlt: "Guests gathered in the ballroom at BAMP's 2023 Oakland Artist Gala",
    subtitle: "Coming Soon: 2028 Gala",
    titleLine1: "The Oakland",
    titleGradient: "Artist Gala",
    description:
      "Oakland's Art. Oakland's Impact. Our Community. Help us bring back the gala celebrating the artists and organizers making a lasting impact through public art.",
    ctas: [{ label: "Learn More", href: "/gala" }],
  },
  {
    id: "gallery",
    bg: "/images/murals/All Star BAMP Timothy B .jpeg",
    bgPosition: "center center",
    bgAlt: "NBA All-Star mural by BAMP artist Timothy B. painted for NBA All-Star Weekend in San Francisco",
    titleLine1: "",
    titleGradient: "Gallery",
    description:
      "We have created over 100 murals and counting throughout the California area. Tap to see more.",
    ctas: [{ label: "View Murals", href: "/gallery" }],
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % heroSlides.length),
      SLIDE_INTERVAL
    );
    return () => clearInterval(t);
  }, [paused, current]);

  const prev = () => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((c) => (c + 1) % heroSlides.length);

  const slide = heroSlides[current];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background images with crossfade */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id + "-bg"}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        >
          {slide.bgPanels ? (
            <div className="w-full h-full grid grid-cols-1 md:grid-cols-3" role="img" aria-label={slide.bgAlt}>
              {slide.bgPanels.map((panel, i) => (
                <img
                  key={panel.src}
                  src={panel.src}
                  alt=""
                  className={`w-full h-full object-cover ${i > 0 ? "hidden md:block" : ""}`}
                  style={{ objectPosition: panel.position ?? "center center" }}
                />
              ))}
            </div>
          ) : (
            <img
              src={slide.bg}
              alt={slide.bgAlt}
              className="w-full h-full object-cover"
              style={{ objectPosition: slide.bgPosition, transform: slide.flipBg ? "scaleX(-1)" : undefined }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-bamp-charcoal/80 via-bamp-charcoal/60 to-bamp-charcoal/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-bamp-charcoal/70 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      {/* Slide content */}
      <div className="relative z-10 container mx-auto pl-20 md:pl-24 pr-6 pt-20 pb-32">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              {slide.subtitle && (
                <p className="text-white font-semibold uppercase tracking-widest text-sm mb-4">
                  {slide.subtitle}
                </p>
              )}
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[1.2] mb-6">
                {slide.titleLine1}
                <span className="block text-gradient pb-4">{slide.titleGradient}</span>
                {slide.titleLine3 && <span className="block">{slide.titleLine3}</span>}
              </h1>
              <p className="text-lg md:text-xl text-white max-w-2xl mb-10 leading-relaxed">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {slide.ctas.map((cta) => (
                  <Link key={cta.href} to={cta.href}>
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 rounded-full text-lg group"
                    >
                      {cta.label}
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center backdrop-blur-sm transition-all duration-200"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center backdrop-blur-sm transition-all duration-200"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? "w-8 h-2 bg-primary"
                : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

// Impact Stats Section
const ImpactStats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { number: "100+", label: "Murals Created" },
    { number: "30+", label: "Communities Served" },
    { number: "130+", label: "Artists Empowered" },
    { number: "10+", label: "Years of Impact" },
  ];

  return (
    <section ref={ref} className="relative py-12">
      <div className="container mx-auto px-6">
        <div className="bg-primary rounded-2xl shadow-2xl px-8 py-12 md:px-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
            }} />
          </div>
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-accent text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-white font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      title: "Community Engagement",
      description: "We work directly with communities to understand their stories and create murals that reflect their unique identities.",
      image: "/images/murals/IMG_0999.jpg",
      link: "/about",
    },
    {
      title: "Inspiring Murals",
      description: "From NBA All-Star Weekend projects to The Golden State Warriors, The Valkyries, and Jordan Brand, our team of talented artists create large-scale murals for leading brands and organizations.",
      image: "/images/murals/sports-all-star-bamp-timothy-b-2.jpeg",
      link: "/gallery",
    },
    {
      title: "Public Art at Scale",
      description: "From school corridors to corporate installations, BAMP delivers professional large-scale mural production insured, licensed, and experienced in project management from concept to completion.",
      image: "/images/murals/art-as-a-lifelong-path.png",
      link: "/services",
    },
  ];

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-muted/50 -skew-x-12 origin-top-right" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-primary font-semibold uppercase tracking-widest text-sm mb-4 block">
            About BAMP
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            The Bay Area's Leading
            <span className="text-primary"> Public Art Organization</span>
          </h2>
          <p className="text-black text-lg leading-relaxed">
            Since our founding, BAMP has completed over 100 murals across the Bay Area, partnering with organizations such as the{" "}
            <a href="https://www.nba.com/warriors" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">Golden State Warriors</a>,{" "}
            <a href="https://global.rakuten.com/corp/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">Rakuten</a>, and{" "}
            <a href="https://www.ymcaeastbay.org/health-and-fitness/oakland-ymca?date=2026-06-03&page=1&sort=ASC__start_date" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">YMCA</a>{" "}
            while remaining rooted in neighborhood collaboration. We collaborate with local leaders, schools, and national brands to create murals that reflect the identity and priorities of each project.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link key={feature.title} to={feature.link}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-black leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </Link>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Link to="/about">
            <Button variant="outline" className="rounded-full px-8 py-6 group">
              Learn More About Us
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// YouTube Videos Section
const YouTubeVideosSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const videos = [
    {
      thumbnail: "https://img.youtube.com/vi/YuuqAnalo8U/maxresdefault.jpg",
      title: "Eastmont Mall Mural",
      description: "BAMP transforms Oakland's Eastmont Mall entrance with a stunning community mural.",
      url: "https://www.youtube.com/watch?v=YuuqAnalo8U",
    },
    {
      thumbnail: "https://img.youtube.com/vi/hgb9ypQwan4/maxresdefault.jpg",
      title: "Natty Rebel: Art Basel Arrest",
      description: "The wild story of painting in Wynwood and getting arrested with the art still wet.",
      url: "https://www.youtube.com/watch?v=hgb9ypQwan4",
    },
    {
      thumbnail: "https://img.youtube.com/vi/K3Vrfy6Pbms/maxresdefault.jpg",
      title: "Joshua Mays: Visionary Worlds",
      description: "Philadelphia muralist on creative discipline, AI, and the Ogaruth universe.",
      url: "https://www.youtube.com/watch?v=K3Vrfy6Pbms",
    },
    {
      thumbnail: "https://img.youtube.com/vi/4zm7NvAGdmE/maxresdefault.jpg",
      title: "David Burke: Four Decades of Art",
      description: "Oakland muralist Hungry Ghost on healing communities through public art.",
      url: "https://www.youtube.com/watch?v=4zm7NvAGdmE",
    },
  ];

  return (
    <section id="videos" ref={ref} className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            From Our YouTube
          </h2>
          <p className="text-black text-lg leading-relaxed">
            Dive deeper into our work, meet our artists, and see the impact
            of community-driven art through our video content.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <motion.a
              key={video.title}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group block"
            >
              <div className="relative rounded-2xl overflow-hidden mb-4 aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-bamp-charcoal/0 group-hover:bg-bamp-charcoal/50 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Play className="w-7 h-7 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {video.title}
              </h3>
              <p className="text-black text-sm leading-relaxed">
                {video.description}
              </p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.youtube.com/@UrbanArtistTalk"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 group">
              Visit Our YouTube Channel
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

// Featured Work Section
const FeaturedWork = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" ref={ref} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Featured Stories
          </h2>
          <p className="text-black text-lg leading-relaxed">
            Explore a selection of BAMP's public art projects across Oakland and the greater Bay Area, from neighborhood schools to NBA All-Star installations.
          </p>
        </motion.div>

      </div>

      {/* Wider than .container so each tile is ~1.25x its old size on large screens */}
      <div className="mx-auto px-6 max-w-[1660px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredStories.slice(0, 4).map((story, index) => (
            <Link key={story.slug} to={storyHref(story.slug)} aria-label={story.title}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square"
              >
                {story.image ? (
                  <img
                    src={story.image}
                    alt={story.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-bamp-charcoal flex items-center justify-center">
                    <span className="font-accent text-white/30 text-xs tracking-widest uppercase text-center px-2">Image Coming Soon</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-bamp-charcoal/60 flex items-center justify-center p-6 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                  <span className="font-body text-bamp-gold text-base lg:text-lg font-semibold leading-snug line-clamp-3 drop-shadow-md text-center">
                    {story.title}
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Link to="/featured-stories">
            <Button variant="outline" className="rounded-full px-8 py-6 group">
              View Featured Stories
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};


// Partners Section
const Partners = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const partners = [
    { name: "Golden State Warriors", logo: "/images/partners/golden-state-warriors.png" },
    { name: "Golden State Valkyries", logo: "/images/partners/golden-state-valkyries.png" },
    { name: "YMCA", logo: "/images/partners/ymca.png" },
    { name: "Square", logo: "/images/partners/square.png" },
    { name: "Amazon", logo: "/images/partners/amazon.png" },
    { name: "Rakuten", logo: "/images/partners/rakuten.png" },
    { name: "Planet Fitness", logo: "/images/partners/planet-fitness.png" },
    { name: "GivePower", logo: "/images/partners/givepower.png" },
  ];

  return (
    <section ref={ref} className="py-24 bg-muted overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-primary font-semibold uppercase tracking-widest text-sm mb-4 block">
            Trusted By
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Our Partners & Collaborators
          </h2>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted to-transparent z-10" />
        
        <div className="flex w-max animate-marquee md:animate-marquee-slow">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex-shrink-0 mx-8 w-32 h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/murals/IMG_1135.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Commission a Mural
          </h2>
          <p className="text-white text-lg md:text-xl mb-10">
            BAMP is insured, licensed, and experienced in large-scale mural project management. Whether you're a brand, school, or municipality — let's build something together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 rounded-full text-lg group"
              >
                Start a Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Who It's For Section
const WhoItsFor = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const pathways = [
    {
      icon: Paintbrush,
      title: "Commission a Mural",
      description: "Work with BAMP's professional team to design and install a large-scale mural for your space.",
      cta: "Start a Project",
      href: "/services",
    },
    {
      icon: Building2,
      title: "Partner With Us",
      description: "Corporate, institutional, and brand partnerships that create real community impact.",
      cta: "Partner With Us",
      href: "/contact",
    },
    {
      icon: Heart,
      title: "Support Our Work",
      description: "Fuel youth programs, school murals, and community installations through your donation.",
      cta: "Donate",
      href: "/donate",
    },
    {
      icon: Users,
      title: "Join as an Artist",
      description: "BAMP works with artists, organizers, and educators ready to produce real public projects.",
      cta: "Join the Team",
      href: "/join-the-team",
    },
  ];

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-muted">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold uppercase tracking-widest text-sm mb-4 block">
            Get Involved
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            What Brings You Here?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pathways.map((path, index) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={path.href} className="group block h-full">
                <div className="bg-card rounded-2xl p-8 h-full flex flex-col shadow-sm hover:shadow-lg transition-shadow duration-300 border border-border hover:border-primary/30">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <path.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">
                    {path.title}
                  </h3>
                  <p className="text-black text-sm leading-relaxed flex-1 mb-6">
                    {path.description}
                  </p>
                  <span className="inline-flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                    {path.cta}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "NonprofitOrganization",
  name: "Bay Area Mural Program",
  alternateName: "BAMP",
  url: "https://thebamp.org",
  logo: "https://thebamp.org/bamp-logo.png",
  description:
    "Award-winning nonprofit public art organization delivering large-scale murals for communities, schools, and partners across the Bay Area and beyond.",
  areaServed: "Bay Area, California",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Oakland",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.instagram.com/bamp_art",
    "https://www.youtube.com/@UrbanArtistTalk",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "camp@thebamp.org",
    contactType: "customer service",
  },
};

// Main Index Page
const Index = () => {
  return (
    <>
      <SEO
        title="Bay Area Mural Program | Public Art & Community Murals in Oakland, CA"
        description="BAMP is an award-winning nonprofit delivering large-scale murals for communities, schools, and brands across the Bay Area. Partners include the Golden State Warriors, Rakuten, and YMCA."
        canonical="/"
        schema={organizationSchema}
      />
      <Hero />
      <AboutSection />
      <Partners />
      <FeaturedWork />
      <ImpactStats />
      <WhoItsFor />
      <YouTubeVideosSection />
      <CTASection />
    </>
  );
};

export default Index;
