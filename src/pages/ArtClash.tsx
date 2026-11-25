import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Users, Palette, Music } from "lucide-react";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";

const featuredArtists = [
  "Angel Jesus Perez",
  "Jamiani Shante Gray",
  "Joaquin Tinh",
  "Janaeah Nieto",
  "Lizzy Kramer",
  "Girl Mobb",
  "Nae$",
  "Anthony Jimenez",
  "DJ Ignacia",
];

const ArtClash = () => {
  return (
    <>
      <SEO
        title="Art Clash | Live Art Battle in Oakland | Bay Area Mural Program"
        description="Art Clash is BAMP's live art battle in Oakland, where artists compete head-to-head, communities connect, and creativity comes alive. See the 2025 recap."
        canonical="/art-clash"
        ogImage="https://thebamp.org/images/murals/art_clash.jpg"
        keywords="Art Clash, live art battle, Oakland art event, live painting competition, BAMP, Bay Area Mural Program"
      />
      <PageHero
        title="Art Clash"
        subtitle="Live Art Battle"
        description="Where artists compete, communities connect, and creativity comes alive."
        backgroundImage="/images/murals/IMG_3631.jpeg"
        breadcrumbs={[{ label: "Art Clash", href: "/art-clash" }]}
        imagePosition="center 20%"
      />

      <AboutSection />
      <LatestEvent />
      <BattleImage />
    </>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Palette,
      title: "Live Art Battles",
      description: "Watch talented artists create stunning pieces in real-time, competing for the top spot.",
    },
    {
      icon: Music,
      title: "Live Entertainment",
      description: "Enjoy performances from local DJs, musicians, and entertainers throughout the event.",
    },
    {
      icon: Users,
      title: "Community Bonding",
      description: "Art Clash is more than a competition—it's a vibrant space for community connection and collaboration.",
    },
    {
      icon: Trophy,
      title: "Artist Recognition",
      description: "Winners receive prizes, recognition, and opportunities to showcase their work.",
    },
  ];

  return (
    <section ref={ref} className="pt-24 pb-10 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Live Art. Real Competition.
            <span className="text-primary"> Unforgettable Experience.</span>
          </h2>
          <p className="text-black text-lg leading-relaxed">
            Art Clash brings together the Bay Area's most talented artists for an electrifying
            live painting competition. It's where creativity meets community, featuring live music,
            pop-up galleries, auctions, and more.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <h3 className="font-display text-3xl font-bold text-foreground">
                {feature.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

const LatestEvent = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-black">
            Art Clash 2025 Recap
          </h2>
        </motion.div>

        {/* Main image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative overflow-hidden mb-8"
        >
          <img
            src="/images/murals/art_clash.jpg"
            alt="Art Clash 2025"
            className="w-full h-[600px] object-cover"
          />
        </motion.div>

        {/* Featured Artists */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10"
        >
          <h4 className="font-display text-2xl font-bold text-black mb-4">
            Featured Artists
          </h4>
          <div className="flex flex-wrap gap-2">
            {featuredArtists.map((artist) => (
              <span
                key={artist}
                className="px-4 py-2 bg-black/10 text-black rounded-full text-base"
              >
                {artist}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Body text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-10"
        >
          <p className="text-black text-lg leading-relaxed mb-4">
            The Bay Area Mural Program (BAMP) partnered with the Oakland Ballers and Visit Oakland
            to celebrate Oakland's culture at BLOC15 Oakland. The event brought together the community
            through live mural creation, a pop-up gallery, live auction, and food & drinks.
          </p>
          <p className="text-black text-lg leading-relaxed">
            The night was energized by live performances from <span className="font-semibold">The Yee Section</span> and <span className="font-semibold">Zoe Boston</span>,
            making it an unforgettable evening of art, music, and community.
          </p>
        </motion.div>

        {/* Second image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative overflow-hidden max-w-sm mx-auto"
        >
          <img
            src="/images/murals/IMG_9277.jpg"
            alt="Art Clash 2025"
            className="w-full object-cover"
          />
          <div className="absolute bottom-6 left-6">
            <span className="inline-block px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-full">
              <Trophy className="w-4 h-4 inline mr-2" />
              Winner: Anthony Jimenez
            </span>
          </div>
        </motion.div>

        {/* Post-image body */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10"
        >
          <p className="text-black text-lg leading-relaxed mb-4">
            Thank you to all who participated in the event!
          </p>
          <p className="text-black text-lg leading-relaxed">
            Congratulations to our winner Anthony Jimenez! Follow him on Instagram{" "}
            <a
              href="https://www.instagram.com/anthonyisjim"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              @anthonyisjim
            </a>{" "}
            or visit his website{" "}
            <a
              href="https://www.anthonyjimenezart.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              anthonyjimenezart.com
            </a>
            .
          </p>
        </motion.div>

      </div>
    </section>
  );
};

const BattleImage = () => (
  <section>
    <img
      src="/images/murals/art_clash_battle.png"
      alt="Art Clash live battle"
      className="w-full object-cover"
    />
  </section>
);

export default ArtClash;
