import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import Podcast from "./pages/Podcast";
import Kenya from "./pages/Kenya";
import OurTeam from "./pages/OurTeam";
import MuralTour from "./pages/MuralTour";
import MuralTourRegister from "./pages/MuralTourRegister";
import ArtClash from "./pages/ArtClash";
import Gala from "./pages/Gala";
import JoinUs from "./pages/JoinUs";
import VolunteerSignUp from "./pages/VolunteerSignUp";
import ArtistSignUp from "./pages/ArtistSignUp";
import FeaturedStories from "./pages/FeaturedStories";
import FeaturedStoryPost from "./pages/FeaturedStoryPost";
import GalleryPost from "./pages/GalleryPost";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

const StoryRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/featured-stories/${slug}`} replace />;
};

const queryClient = new QueryClient();

// Everything inside the router. Rendered by <App /> in the browser and by
// src/entry-server.tsx (inside a StaticRouter) when pre-rendering pages at build time.
export const AppContent = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:slug" element={<GalleryPost />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/podcast" element={<Podcast />} />
            <Route path="/kenya" element={<Kenya />} />
            <Route path="/ourteam" element={<OurTeam />} />
            <Route path="/mural-tour" element={<MuralTour />} />
            <Route path="/art-clash" element={<ArtClash />} />
            <Route path="/gala" element={<Gala />} />
            <Route path="/join-us" element={<JoinUs />} />
            <Route path="/volunteer" element={<VolunteerSignUp />} />
            <Route path="/artist-signup" element={<ArtistSignUp />} />
            <Route path="/featured-stories" element={<FeaturedStories />} />
            <Route path="/featured-stories/:slug" element={<FeaturedStoryPost />} />
            {/* Old URLs (the server also 301s these in production) */}
            <Route path="/featured-artwork" element={<Navigate to="/featured-stories" replace />} />
            <Route path="/featured-artwork/:slug" element={<StoryRedirect />} />
            <Route path="/press" element={<Navigate to="/featured-stories" replace />} />
            <Route path="/press/:slug" element={<StoryRedirect />} />
          </Route>
          <Route path="/mural-tour/register" element={<MuralTourRegister />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
