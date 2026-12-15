"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CarouselSlide {
  title: string;
  subtitle: string;
  backgroundImage: string;
  layout: "center" | "top-left";
}

const slides: CarouselSlide[] = [
  {
    title: "The World's Largest Skill Assessment Library",
    subtitle:
      "Comprehensive technical, professional, and soft skill assessments built for data-driven hiring.",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    layout: "center",
  },
  {
    title: "Authenticated Skill Assessments",
    subtitle:
      "Multi-layered identity verification at secure testing centers for trusted, tamper-proof results.",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    layout: "top-left",
  },
  {
    title: "Verified Skills, Simplified Hiring",
    subtitle:
      "Stand out and hire top talent effortlessly with instant, verified skill reports—no lengthy interviews.",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    layout: "top-left",
  },
  {
    title: "Assessments in Secure Centers",
    subtitle:
      "Content-aware proctored testing centers ensuring accuracy, integrity, and reliability worldwide.",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    layout: "top-left",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="w-full bg-white pt-20 md:pt-24 pb-2">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-md border border-gray-100">
          <div className="relative h-[320px] sm:h-[400px] md:h-[460px] lg:h-[500px] w-full bg-white">
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out bg-white ${
                  index === currentSlide
                    ? "opacity-100 translate-x-0 z-10"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-full z-0"
                    : "opacity-0 translate-x-full z-0"
                }`}
              >
                {/* Full unclipped image below the header */}
                <div className="relative w-full h-full">
                  <Image
                    src={slide.backgroundImage}
                    alt={slide.title}
                    fill
                    className="object-contain object-center"
                    priority={index === 0}
                  />
                </div>

                {/* Properly aligned text overlay in the open white area */}
                {slide.layout === "center" ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-10 md:px-16 pointer-events-none">
                    <div className="max-w-md bg-white/90 backdrop-blur-[2px] rounded-xl px-6 py-5 text-center shadow-sm pointer-events-auto">
                      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#6e2c36] leading-tight mb-3">
                        {slide.title}
                      </h1>
                      <p className="text-xs sm:text-sm md:text-base text-gray-700 mb-4">
                        {slide.subtitle}
                      </p>
                      <Link
                        href="/services"
                        className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all shadow-sm"
                      >
                        Get Started
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="absolute top-4 sm:top-8 left-6 sm:left-12 md:left-14 max-w-xs sm:max-w-md bg-white/90 backdrop-blur-[2px] rounded-xl px-5 py-4 shadow-sm">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#00418d] leading-tight mb-2">
                      {slide.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-700 mb-3">
                      {slide.subtitle}
                    </p>
                    <Link
                      href="/services"
                      className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-5 py-2 rounded-full text-xs sm:text-sm font-medium hover:bg-opacity-90 transition-all shadow-sm"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md z-20 border border-gray-200 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5 text-[#00418d]" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md z-20 border border-gray-200 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5 text-[#00418d]" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-[#f73e5d] w-8"
                    : "bg-[#00418d]/30 w-2.5 hover:bg-[#00418d]/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
