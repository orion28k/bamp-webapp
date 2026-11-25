import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import { formatPressDate, type PressBlock, type PressPost } from "@/data/pressPosts";

const BASE_URL = "https://thebamp.org";

const Block = ({ block }: { block: PressBlock }) => {
  switch (block.type) {
    case "paragraph":
      return <p className="text-lg text-black leading-relaxed">{block.text}</p>;
    case "image":
      return (
        <figure className="my-12">
          <img src={block.src} alt={block.alt} className="w-full rounded-2xl shadow-xl" loading="lazy" />
          {block.caption && <figcaption className="mt-3 text-sm text-black text-center">{block.caption}</figcaption>}
        </figure>
      );
    case "imagePair":
      return (
        <figure className="my-12">
          <div className="grid sm:grid-cols-2 gap-6">
            {block.images.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className="w-full aspect-[3/4] object-cover rounded-2xl shadow-xl"
                loading="lazy"
              />
            ))}
          </div>
          {block.caption && <figcaption className="mt-3 text-sm text-black text-center">{block.caption}</figcaption>}
        </figure>
      );
    case "quote":
      return (
        <blockquote className="my-12 border-l-4 border-primary pl-6">
          <p className="font-display text-2xl md:text-3xl text-black italic leading-snug">{block.text}</p>
          {block.attribution && <footer className="mt-4 text-black font-semibold">— {block.attribution}</footer>}
        </blockquote>
      );
    case "cta":
      return (
        <div className="bg-bamp-charcoal rounded-2xl p-8 md:p-10 mt-12">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">{block.heading}</h3>
          {block.text.map((t) => (
            <p key={t} className="text-white text-lg leading-relaxed mb-2 last:mb-8">
              {t}
            </p>
          ))}
          <a href={block.href} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 rounded-full text-lg group">
              {block.label}
              <ArrowUpRight className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Button>
          </a>
        </div>
      );
  }
};

const NewsStory = ({ post }: { post: PressPost }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    image: [`${BASE_URL}${post.coverImage}`],
    datePublished: post.date,
    url: `${BASE_URL}/featured-stories/${post.slug}`,
    publisher: {
      "@type": "NonprofitOrganization",
      name: "Bay Area Mural Program",
      alternateName: "BAMP",
      url: BASE_URL,
    },
  };

  return (
    <>
      <SEO
        title={`${post.title} | BAMP Featured Stories`}
        description={post.excerpt}
        canonical={`/featured-stories/${post.slug}`}
        ogType="article"
        ogImage={`${BASE_URL}${post.coverImage}`}
        schema={schema}
      />
      <PageHero
        title={post.title}
        subtitle="Featured Stories"
        backgroundImage={post.coverImage}
        imagePosition="center center"
        breadcrumbs={[
          { label: "Featured Stories", href: "/featured-stories" },
          { label: post.title, href: `/featured-stories/${post.slug}` },
        ]}
      />
      <section className="py-20 bg-background">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 max-w-3xl"
        >
          <Link to="/featured-stories" className="inline-flex items-center gap-2 text-primary font-semibold mb-8 hover:underline">
            <ArrowLeft className="w-4 h-4" /> All Stories
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-black text-sm mb-10">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" /> {formatPressDate(post.date)}
            </span>
            {post.location && (
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> {post.location}
              </span>
            )}
          </div>

          <figure className="mb-12">
            <img src={post.coverImage} alt={post.coverAlt} className="w-full rounded-2xl shadow-xl" />
          </figure>

          <div className="space-y-6">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </motion.article>
      </section>
    </>
  );
};

export default NewsStory;
