import { useParams, Navigate } from "react-router-dom";
import { getArtworkBySlug } from "@/data/artworks";
import { getPressPostBySlug } from "@/data/pressPosts";
import NewsStory from "./NewsStory";
import FeaturedArtworkStory from "./FeaturedArtworkStory";

// /featured-stories/:slug serves both news stories (pressPosts) and mural
// stories (artworks). Slugs must be unique across both lists; the route
// generator fails the build on a duplicate.
const FeaturedStoryPost = () => {
  const { slug = "" } = useParams<{ slug: string }>();

  const post = getPressPostBySlug(slug);
  if (post) return <NewsStory post={post} />;

  const artwork = getArtworkBySlug(slug);
  if (artwork) return <FeaturedArtworkStory artwork={artwork} />;

  return <Navigate to="/featured-stories" replace />;
};

export default FeaturedStoryPost;
