import { useEffect } from "react";
import SEO from "@/components/SEO";

const ArtistSignUp = () => {
  useEffect(() => {
    const existing = document.querySelector(
      'script[src="https://js-na2.hsforms.net/forms/embed/245382363.js"]'
    );
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://js-na2.hsforms.net/forms/embed/245382363.js";
      script.defer = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <>
      <SEO
        title="Artist Sign Up | Bay Area Mural Program (BAMP)"
        description="Bay Area artists: sign up to work with the Bay Area Mural Program on community murals, live art events and public art projects."
        canonical="/artist-signup"
        noindex
      />
      <section className="py-20 bg-bamp-cream">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-black mb-4">
              Artist Sign Up
            </h2>
            <p className="text-black text-lg leading-relaxed">
              Fill out the form below and a member of our team will be in touch
              with next steps.
            </p>
          </div>

          <div
            className="hs-form-frame"
            data-region="na2"
            data-form-id="3cdc61a7-d1d7-41c0-b68f-9c2b3d75abc6"
            data-portal-id="245382363"
          />
        </div>
      </section>
    </>
  );
};

export default ArtistSignUp;
