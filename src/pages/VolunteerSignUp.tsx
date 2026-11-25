import { useEffect } from "react";
import SEO from "@/components/SEO";

const VolunteerSignUp = () => {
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
        title="Volunteer Sign Up | Bay Area Mural Program (BAMP)"
        description="Sign up to volunteer with the Bay Area Mural Program and help bring community murals to life across Oakland and the Bay Area."
        canonical="/volunteer"
        noindex
      />
      <section className="py-20 bg-bamp-cream">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-black mb-4">
              Get Involved
            </h2>
            <p className="text-black text-lg leading-relaxed">
              Fill out the form below and a member of our team will be in touch
              with next steps.
            </p>
          </div>

          <div
            className="hs-form-frame"
            data-region="na2"
            data-form-id="e1f4e81a-030d-4e94-8fca-19a427d8c9b0"
            data-portal-id="245382363"
          />
        </div>
      </section>
    </>
  );
};

export default VolunteerSignUp;
