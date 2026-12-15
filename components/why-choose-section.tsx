import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-12 text-white relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 flex">
        <div className="w-full relative">
          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-[42%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background with globe */}
          <div className="absolute bottom-0 left-0 right-0 h-[42%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation on bottom background */}
            <div className="absolute inset-0 flex justify-center items-center opacity-70 pointer-events-none">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="w-full max-w-xl h-auto object-contain"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-10 text-sm text-white/95">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Cards container */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-4 mb-10 relative md:min-h-[380px]">
          {/* Skill Library Card - Tilted Left */}
          <div className="bg-white rounded-xl p-5 lg:p-6 text-black max-w-xs w-full md:w-56 lg:w-64 md:min-h-[340px] md:-rotate-6 lg:-rotate-12 md:-mr-3 lg:-mr-4 hover:rotate-0 hover:-translate-y-3 hover:scale-105 hover:z-30 transition-all duration-300 shadow-lg z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/books.gif"
                  alt="Skill Library"
                  className="w-16 h-16 object-cover"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card - Center */}
          <div className="bg-white rounded-xl p-5 lg:p-6 text-black max-w-xs w-full md:w-64 lg:w-72 md:min-h-[355px] z-20 hover:-translate-y-3 hover:scale-105 hover:z-30 transition-all duration-300 shadow-xl">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/guard.gif"
                  alt="Secure Testing"
                  className="w-16 h-16 object-cover"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card - Tilted Right */}
          <div className="bg-white rounded-xl p-5 lg:p-6 text-black max-w-xs w-full md:w-56 lg:w-64 md:min-h-[340px] md:rotate-6 lg:rotate-12 md:-ml-3 lg:-ml-4 hover:rotate-0 hover:-translate-y-3 hover:scale-105 hover:z-30 transition-all duration-300 shadow-lg z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/dollar.gif"
                  alt="Flexible Pricing"
                  className="w-16 h-16 object-cover"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center mt-8 md:mt-10 relative z-20">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm text-white/95">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
