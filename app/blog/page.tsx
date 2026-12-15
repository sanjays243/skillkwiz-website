"use client";
import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { downloadDummyPdf } from "@/lib/download-dummy-pdf";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
      filename: "Why-Upskilling-Matters-in-2025.pdf",
      summary: [
        "SkillKwiz Resource Brief - Why Upskilling Matters in 2025",
        "Continuous learning and authenticated skill verification help professionals",
        "stay competitive while enabling employers to hire based on verified data.",
        "Published by SkillKwiz (www.skillkwiz.com)",
      ],
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
      filename: "The-Psychology-Behind-Gamification.pdf",
      summary: [
        "SkillKwiz Resource Brief - The Psychology Behind Gamification",
        "Interactive assessments and timely feedback improve engagement and",
        "long-term knowledge retention across technical and soft skill domains.",
        "Published by SkillKwiz (www.skillkwiz.com)",
      ],
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
      filename: "Soft-Skills-vs-Hard-Skills.pdf",
      summary: [
        "SkillKwiz Resource Brief - Soft Skills vs. Hard Skills",
        "Modern hiring combines verified technical proficiency with communication,",
        "problem-solving, and collaboration measured through SkillKwiz evaluations.",
        "Published by SkillKwiz (www.skillkwiz.com)",
      ],
    },
  ];

  return (
    <section className="w-full bg-white pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center mb-3 text-[#00418d]">
            Mastering Knowledge & Growth
          </h1>
          <p className="text-center max-w-3xl mx-auto mb-6 text-gray-600">
            In a world of constant change, continuous learning is the key to
            success. Click any featured resource link below to download a sample
            article brief.
          </p>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mb-6">
            {blogPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          {/* Featured Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="flex flex-col group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <Image
                    src={post.img}
                    alt={post.title}
                    width={380}
                    height={240}
                    priority={index === 0}
                    className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h2 className="text-lg font-bold mb-1.5 text-gray-900">
                  {post.title}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    downloadDummyPdf(post.filename, post.subtitle, post.summary)
                  }
                  className="inline-flex items-center gap-1.5 text-sm text-[#00418d] font-medium hover:underline text-left w-fit cursor-pointer"
                >
                  <span>{post.subtitle}</span>
                  <Download className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Blog Post 4 */}
          <div className="flex flex-col h-full">
            <div className="relative h-56 mb-3 rounded-lg overflow-hidden">
              <Image
                src="/images/blogpage/4.png"
                alt="Tech skills"
                width={580}
                height={240}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-1">
              Top 10 Tech Skills That Can Land You a High-Paying Job
            </h3>
            <p className="text-sm text-gray-600">
              Why Tech Skills Are Essential in 2025
            </p>
          </div>

          {/* Blog Post 5 */}
          <div className="flex flex-col h-full">
            <div className="relative h-56 mb-3 rounded-lg overflow-hidden">
              <Image
                src="/images/blogpage/5.png"
                alt="Learning motivation"
                width={580}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-1">
              How to Stay Motivated While Learning New Skills
            </h3>
            <p className="text-sm text-gray-600">
              Why Motivation Is Key to Skill Development
            </p>
          </div>
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Mastering Knowledge & Growth
          </h2>
          <p className="max-w-4xl mb-8 text-gray-600">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src="/images/blogpage/6.png"
                  alt="Online learning"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Trends to Watch in 2025
                </p>
                <h3 className="text-lg font-bold">
                  The Future of Online Learning
                </h3>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src="/images/blogpage/7.png"
                  alt="Career skills"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Trends to Watch in 2025
                </p>
                <h3 className="text-lg font-bold">
                  5 Essential Skills to Boost Your Career in 2025
                </h3>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src="/images/blogpage/8.png"
                  alt="Gamification"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Trends to Watch in 2025
                </p>
                <h3 className="text-lg font-bold">
                  How Gamification Enhances Learning & Engagement
                </h3>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src="/images/blogpage/1.png"
                  alt="Career boost"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Trends to Watch in 2025
                </p>
                <h3 className="text-lg font-bold">
                  Building Verified Portfolios for Technical Roles
                </h3>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src="/images/blogpage/4.png"
                  alt="Microlearning"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Trends to Watch in 2025
                </p>
                <h3 className="text-lg font-bold">The Power of Microlearning</h3>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src="/images/blogpage/2.png"
                  alt="Learning revolution"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Trends to Watch in 2025
                </p>
                <h3 className="text-lg font-bold">
                  Revolutionizing the Way We Learn
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
