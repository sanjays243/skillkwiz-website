import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-24 md:pt-28 pb-12">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#00418d]/60 z-0" />

        <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-5">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm md:text-base mb-7 text-white/95">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services?mode=signup"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="absolute right-0 top-12 h-full w-1/2 opacity-30 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            className="w-full h-full object-contain"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6 items-stretch">
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-500 p-6 rounded-xl shadow-lg flex flex-col items-center text-center min-h-[260px]">
            <img
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              className="w-24 h-24 object-contain mb-3 rounded-full bg-white p-1"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300 mb-3">
              OUR VISION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300 text-center leading-relaxed">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-500 p-6 rounded-xl shadow-lg flex flex-col items-center text-center min-h-[260px]">
            <img
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              className="w-24 h-24 object-contain mb-3 rounded-full bg-white p-1"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300 mb-3">
              OUR MISSION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300 text-center leading-relaxed">
              To deliver secure, content-aware skill evaluations and verified
              candidate reports that streamline recruitment and eliminate
              lengthy technical interviews.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-500 p-6 rounded-xl shadow-lg flex flex-col items-center text-center min-h-[260px]">
            <img
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              className="w-24 h-24 object-contain mb-3 rounded-full bg-white p-1"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300 mb-3">
              OUR PURPOSE
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300 text-center leading-relaxed">
              To create lasting stakeholder value by connecting verified talent
              with the right opportunities through integrity, trust, and
              precision.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Animation Section */}
      <section className="w-full bg-white py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-5">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-5 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them accurately
                in secure, proctored environments.
              </p>
              <p className="text-sm text-[#272727] italic mb-4">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value.&rdquo;
              </p>
              <p className="text-sm font-medium text-[#272727]">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-start gap-3 sm:gap-5 py-4">
              <div className="w-28 sm:w-36 h-56 sm:h-72 rounded-2xl overflow-hidden shadow-lg animate-float">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  height={288}
                  width={144}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-28 sm:w-36 h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg mt-8 animate-float-delay-1">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Hands together teamwork"
                  height={320}
                  width={144}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-28 sm:w-36 h-56 sm:h-72 rounded-2xl overflow-hidden shadow-lg animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Team huddle"
                  height={288}
                  width={144}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3 max-w-xs mx-auto md:mx-0">
              <div className="relative rounded-lg overflow-hidden shadow-md">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A - CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-5 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section - Actual video thumbnail & playback */}
      <section className="w-full bg-white py-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-black">
            <video
              className="w-full max-h-[520px] object-contain"
              controls
              playsInline
              preload="metadata"
            >
              <source
                src="/images/aboutpage/about_video.mp4#t=0.5"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
