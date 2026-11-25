import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Handshake, Share2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";

// TODO: replace with the dedicated gala fundraiser link once it's live
const DONATION_URL = "/donate";
const GALA_YEAR = 2028;
const RECAP_YEAR = 2023;

const img = (name: string) => `/images/gala/gala-${RECAP_YEAR}-${name}.jpg`;

const recapPhotos = [
  { src: img("stage-honorees"), alt: "Honorees gathered on stage at the Oakland Artist Gala" },
  { src: img("gold-gown"), alt: "Guest in a gold gown at the Oakland Artist Gala" },
  { src: img("dinner-crowd"), alt: "Guests seated for dinner in the gala ballroom" },
  { src: img("award"), alt: "Award recipients posing with their honors" },
  { src: img("balloon-wall"), alt: "Guests posing in front of the black and gold balloon wall" },
  { src: img("stage-performer"), alt: "Vocalist performing on stage" },
  { src: img("celebration"), alt: "Guests celebrating together" },
  { src: img("speech"), alt: "Andre Jahmora addressing the gala audience" },
  { src: img("guests-group"), alt: "Group of guests dressed in formalwear" },
  { src: img("dance-floor"), alt: "Guests dancing in front of the stage" },
  { src: img("bar-toast"), alt: "Guests raising a toast at the bar" },
  { src: img("arrival"), alt: "Guests arriving at the gala" },
  { src: img("finale"), alt: "Honorees and guests lined up on stage for the finale" },
  { src: img("portrait"), alt: "Guest in a black gown and hat seated at the bar" },
  { src: img("family"), alt: "Guests in red and gold gowns" },
  { src: img("cheers"), alt: "Guests cheering at the bar" },
  { src: img("auction"), alt: "Live auction item being presented" },
];

const Gala = () => {
  return (
    <>
      <SEO
        title={`Oakland Artist Gala ${GALA_YEAR} | Bay Area Mural Program`}
        description={`Help bring back the Oakland Artist Gala, presented by Bay Area Mural Program. Celebrating Oakland arts organizations and individuals making a lasting impact through public art. Recap our ${RECAP_YEAR} gala and support the ${GALA_YEAR} celebration.`}
        canonical="/gala"
        ogImage={`https://thebamp.org${img("ballroom")}`}
      />
      <PageHero
        title="Oakland Artist Gala"
        subtitle={`Coming Soon: ${GALA_YEAR} Gala`}
        description="Oakland's Art. Oakland's Impact. Our Community."
        backgroundImage={img("ballroom")}
        breadcrumbs={[{ label: "Gala", href: "/gala" }]}
        imagePosition="center 40%"
      >
        <a href={DONATION_URL}>
          <Button
            size="lg"
            className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 rounded-full text-lg group"
          >
            Support the Gala
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </a>
      </PageHero>
      <ComingSoon />
      <BringItBack />
      <WhyPublicArt />
      <Recap />
      <GetInvolved />
      <Letter />
    </>
  );
};

const ComingSoon = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-14 md:py-16 bg-bamp-gold">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
      >
        <div>
          <div className="font-accent text-6xl md:text-8xl text-bamp-charcoal leading-none">Coming Soon</div>
          <p className="font-display text-2xl md:text-3xl font-bold text-bamp-charcoal mt-2">
            The {GALA_YEAR} Oakland Artist Gala
          </p>
          <p className="text-black text-lg mt-3 max-w-xl">
            Help us bring the celebration back. Every contribution moves us closer.
          </p>
        </div>
        <Link to="/donate" className="shrink-0">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 rounded-full text-lg group"
          >
            <Heart className="w-5 h-5 mr-2" />
            Donate to the {GALA_YEAR} Gala
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </motion.div>
    </section>
  );
};

const BringItBack = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Help Bring Back the
              <span className="text-primary"> Oakland Artist Gala</span>
            </h2>
            <p className="text-black text-lg leading-relaxed mb-4">
              In {RECAP_YEAR}, Bay Area Mural Program brought our community together for the Oakland
              Artist Gala. Now, we're ready to bring that celebration back—and we need your support.
            </p>
            <p className="text-black text-lg leading-relaxed mb-8">
              The Oakland Artist Gala will highlight Oakland arts organizations and individuals making a
              lasting impact through public art. From murals that tell our stories to community projects
              that create opportunities for young artists, their work deserves recognition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={DONATION_URL}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 rounded-full group">
                  Donate Now
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#recap">
                <Button size="lg" variant="outline" className="font-semibold px-8 rounded-full border-foreground/20">
                  See the {RECAP_YEAR} Recap
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src={img("stage-honorees")}
                alt="Honorees on stage at the Oakland Artist Gala"
                loading="lazy"
                className="col-span-2 w-full aspect-[16/9] object-cover rounded-2xl"
              />
              <img
                src={img("speech")}
                alt="Andre Jahmora speaking at the gala"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover rounded-2xl"
              />
              <img
                src={img("balloon-wall")}
                alt="Guests at the gala balloon wall"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-bamp-gold rounded-2xl px-5 py-4 shadow-2xl">
              <div className="font-accent text-4xl text-bamp-charcoal leading-none">{GALA_YEAR}</div>
              <div className="font-accent text-base text-bamp-charcoal">Coming soon</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const WhyPublicArt = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const statements = [
    "It preserves Oakland's history.",
    "It celebrates our culture.",
    "It turns everyday spaces into places of pride and connection.",
  ];

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-bamp-charcoal overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="font-display text-[2.6rem] sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] max-w-5xl mb-16 lg:mb-24"
        >
          Public art gives our neighborhoods a{" "}
          <span className="italic text-bamp-gold">voice.</span>
        </motion.h2>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <motion.figure
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <img
              src={img("host-address")}
              alt="Speaker addressing guests in the ballroom at the Oakland Artist Gala"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
            <figcaption className="mt-4 font-accent text-lg tracking-wider text-bamp-gold">
              Oakland Artist Gala · {RECAP_YEAR}
            </figcaption>
          </motion.figure>

          <div className="lg:col-span-7">
            <ol>
              {statements.map((statement, index) => (
                <motion.li
                  key={statement}
                  initial={{ opacity: 0, x: 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.35 + index * 0.15 }}
                  className="flex items-baseline gap-6 md:gap-10 border-t border-white/20 py-8"
                >
                  <span className="font-accent text-4xl md:text-5xl text-bamp-gold shrink-0">
                    0{index + 1}
                  </span>
                  <span className="font-display text-2xl md:text-4xl text-white leading-snug">
                    {statement}
                  </span>
                </motion.li>
              ))}
            </ol>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="border-t border-white/20 pt-8 text-white text-lg leading-relaxed max-w-xl"
            >
              Behind that work are artists, organizers, and community members whose dedication helps
              Oakland thrive. The gala is our chance to honor them.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Recap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + recapPhotos.length) % recapPhotos.length)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <section id="recap" ref={ref} className="py-24 lg:py-32 bg-bamp-cream scroll-mt-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-black mb-6">
            Oakland Artist Gala {RECAP_YEAR} Recap
          </h2>
          <p className="text-black text-lg leading-relaxed">
            A night of celebration, recognition, and community. Artists, organizers, families, and
            supporters came together to honor the people shaping Oakland's creative landscape.
          </p>
        </motion.div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
          {recapPhotos.map((photo, index) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setActive(index)}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.6) }}
              className="group block w-full mb-4 break-inside-avoid overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
              aria-label={`View photo: ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous photo"
              className="absolute left-2 md:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <motion.img
              key={recapPhotos[active].src}
              src={recapPhotos[active].src}
              alt={recapPhotos[active].alt}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[85vw] object-contain rounded-lg"
            />
            <button
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next photo"
              className="absolute right-2 md:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm">
              {active + 1} / {recapPhotos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const GetInvolved = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const share = async () => {
    const url = `${window.location.origin}/gala`;
    const data = {
      title: "Oakland Artist Gala",
      text: "Help bring back the Oakland Artist Gala, presented by Bay Area Mural Program.",
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied — thanks for spreading the word!");
      }
    } catch {
      // user dismissed the share sheet
    }
  };

  const ways = [
    {
      icon: Heart,
      title: "Donate",
      description: "Give what you can—every contribution moves us closer.",
      action: (
        <a href={DONATION_URL}>
          <Button className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full group">
            Give Today
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </a>
      ),
    },
    {
      icon: Handshake,
      title: "Sponsor",
      description: "Connect your business or organization with Oakland's arts community.",
      action: (
        <Link to="/contact">
          <Button className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full group">
            Become a Sponsor
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      ),
    },
    {
      icon: Share2,
      title: "Spread the Word",
      description: "Share this fundraiser with someone who believes in the power of public art.",
      action: (
        <Button onClick={share} className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full">
          <Share2 className="mr-2 w-4 h-4" />
          Share
        </Button>
      ),
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Be Part of the Celebration
          </h2>
          <p className="text-white text-lg leading-relaxed">
            Your donation will help BAMP bring the gala to life and continue championing public art.
            Together, we can celebrate the people shaping Oakland's creative landscape and build
            support for the work ahead.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {ways.map((way, index) => (
            <motion.div
              key={way.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 flex flex-col"
            >
              <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center mb-6">
                <way.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-3">{way.title}</h3>
              <p className="text-white mb-8 flex-1">{way.description}</p>
              <div>{way.action}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Letter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Thank You
          </h2>
          <p className="text-black text-lg leading-relaxed mb-4">
            Thank you for helping us honor Oakland's creativity and the people who make it visible.
          </p>
          <p className="text-black text-lg leading-relaxed mb-10">
            Interested in sponsorship or partnering with us?{" "}
            <Link to="/contact" className="text-primary font-semibold hover:underline">
              Get in touch
            </Link>{" "}
            to connect with Bay Area Mural Program.
          </p>
          <p className="text-black italic mb-2">With gratitude,</p>
          <p className="font-display text-2xl font-bold text-foreground">Andre Jahmora</p>
          <p className="text-black">Founder &amp; Executive Director</p>
          <p className="text-black">Bay Area Mural Program</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Gala;
