import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-12 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side visible staggered images */}
          <div className="relative w-full md:w-1/3 h-[340px] md:h-[400px]">
            <div className="absolute top-0 left-0 w-[62%] h-[78%] animate-float transition-transform duration-300 hover:scale-105 hover:z-30 z-10">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working on coding assessment"
                width={320}
                height={440}
                className="rounded-xl object-cover w-full h-full shadow-md"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[62%] h-[78%] animate-float-delay-1 transition-transform duration-300 hover:scale-105 hover:z-30 z-20">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech evaluation environment"
                width={320}
                height={440}
                className="rounded-xl object-cover w-full h-full shadow-md"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center my-4 md:my-0 z-20 px-2">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side visible staggered images */}
          <div className="relative w-full md:w-1/3 h-[340px] md:h-[400px]">
            <div className="absolute top-0 left-0 w-[62%] h-[78%] transform -rotate-3 animate-float-delay-1 transition-transform duration-300 hover:rotate-0 hover:scale-105 hover:z-30 z-10">
              <Image
                src="/images/homepage/skills_5.png"
                alt="Candidate completing digital assessment"
                width={320}
                height={440}
                className="rounded-xl object-cover w-full h-full shadow-md"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[62%] h-[78%] animate-float-delay-2 transition-transform duration-300 hover:scale-105 hover:z-30 z-20">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional reviewing analytics"
                width={320}
                height={440}
                className="rounded-xl object-cover w-full h-full shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
