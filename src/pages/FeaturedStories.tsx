import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, User, Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { featuredStories as stories, storyHref, type StorySummary } from "@/data/featuredStories";
import SEO from "@/components/SEO";

const FeaturedStories = () => {
  return (
    <>
      <SEO
        title="Featured Stories | Bay Area Mural Program (BAMP)"
        description="Stories from the Bay Area Mural Program, including BAMP's newest mural at The Banksy Art Exhibit in Oakland, NBA All-Star murals, school corridors and community installations."
        canonical="/featured-stories"
      />
      <PageHero
        title="Featured Stories"
        subtitle="Stories"
        description="News and stories behind some of BAMP's most significant public art, each one rooted in community, culture, and craft."
        backgroundImage="/images/press/banksy-crew-at-work.jpg"
        imagePosition="center center"
        breadcrumbs={[{ label: "Featured Stories", href: "/featured-stories" }]}
      />
      <BlogIndex />
    </>
  );
};

const BlogIndex = () => {
  const [featured, ...rest] = stories;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <FeaturedCard story={featured} />

        {rest.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold text-foreground mb-10 pb-4 border-b border-border">
              More Stories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((story, i) => (
                <StoryCard key={story.slug} story={story} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const FeaturedCard = ({ story }: { story: StorySummary }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-2xl bg-bamp-charcoal"
    >
      <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
        {story.image ? (
          <img src={story.image} alt={story.imageAlt} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-bamp-charcoal/60 flex items-center justify-center">
            <span className="font-accent text-white/40 text-lg tracking-widest uppercase">Image Coming Soon</span>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center p-10 lg:p-14">
        <span className="font-accent text-bamp-gold text-sm tracking-widest uppercase mb-4">
          Latest Story
        </span>
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
          {story.title}
        </h2>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6">
          {story.artist && (
            <div className="flex items-center gap-2 text-sm text-white/70">
              <User className="w-4 h-4 text-bamp-gold flex-shrink-0" />
              <span>{story.artist}</span>
            </div>
          )}
          {story.location && (
            <div className="flex items-center gap-2 text-sm text-white/70">
              <MapPin className="w-4 h-4 text-bamp-gold flex-shrink-0" />
              <span>{story.location}</span>
            </div>
          )}
          {story.date && (
            <div className="flex items-center gap-2 text-sm text-white/70">
              <Calendar className="w-4 h-4 text-bamp-gold flex-shrink-0" />
              <span>{story.date}</span>
            </div>
          )}
        </div>

        <p className="text-white/80 text-base leading-relaxed mb-8 line-clamp-4">
          {story.excerpt}
        </p>

        <Link
          to={storyHref(story.slug)}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-6 py-3 font-body font-semibold text-sm w-fit hover:bg-primary/90 transition-colors"
        >
          Read the Story
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
};

const StoryCard = ({ story, index }: { story: StorySummary; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white"
    >
      <Link to={storyHref(story.slug)} className="block overflow-hidden aspect-[16/10]">
        {story.image ? (
          <img src={story.image} alt={story.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-bamp-charcoal flex items-center justify-center">
            <span className="font-accent text-white/40 text-sm tracking-widest uppercase">Image Coming Soon</span>
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
          {story.location && (
            <div className="flex items-center gap-1.5 text-xs text-black/60">
              <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
              <span>{story.location}</span>
            </div>
          )}
          {story.date && (
            <div className="flex items-center gap-1.5 text-xs text-black/60">
              <Calendar className="w-3 h-3 text-primary flex-shrink-0" />
              <span>{story.date}</span>
            </div>
          )}
        </div>

        <h3 className="font-display text-xl font-bold text-foreground mb-2 leading-snug">
          {story.title}
        </h3>

        {story.artist && (
          <p className="text-xs text-primary font-semibold mb-3">{story.artist}</p>
        )}

        <p className="text-black text-sm leading-relaxed line-clamp-3 flex-1 mb-5">
          {story.excerpt}
        </p>

        <Link
          to={storyHref(story.slug)}
          className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-3 transition-all"
        >
          Read Story
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
};

export default FeaturedStories;
