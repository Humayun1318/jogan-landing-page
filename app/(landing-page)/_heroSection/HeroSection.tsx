"use client";
import Image from "next/image";
import Logo from "./Logo";

const HeroSection = () => {
  return (
    <section className="relative w-full h-200">
      {/* Background Image - Full width, separate from content */}
      <div className="absolute inset-0 w-full">
        <div className="relative w-full h-full">
          <Image
            src="/hero2.png"
            alt="Jogan B2B Supply Partner"
            fill
            className="object-cover"
            priority
            quality={100}
            sizes="100vw"
            style={{ objectPosition: "center" }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-black/50 via-black/30 to-black/5"></div>
        </div>
      </div>

      {/* Content Container - Centered with max-width */}
      <div className="relative h-full">
        {/* Navigation - Same alignment as main content */}
        <div className="pt-6">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <Logo />

                {/* <div className="hidden md:flex items-center space-x-8">
                  <a href="#" className="text-gray-200 cursor-pointer hover:text-white font-medium text-sm transition-colors">
                    Solutions
                  </a>
                  <a href="#" className="text-gray-200 cursor-pointer hover:text-white font-medium text-sm transition-colors">
                    Industries
                  </a>
                  <a href="#" className="text-gray-200 cursor-pointer hover:text-white font-medium text-sm transition-colors">
                    Resources
                  </a>
                  <a href="#" className="text-gray-200 cursor-pointer hover:text-white font-medium text-sm transition-colors">
                    Contact
                  </a>
                </div> */}

                {/* <button className="md:hidden text-white">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Aligned with navigation */}
        <div className="h-full flex items-center">
          <div className="w-full px-4 sm:px-6 lg:px-8 relative -top-20">
            <div className="max-w-7xl mx-auto">
              <div className="max-w-2xl">
                {/* Tag Line */}
                {/* <div className="mb-6">
                  <span className="inline-block px-4 py-2 bg-amber-500 text-white text-sm font-semibold uppercase tracking-wider rounded-md">
                    Trusted B2B Partner
                  </span>
                </div> */}

                {/* Main Heading */}
                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
                  Trusted B2B <br></br> Supply Partner for <br></br>
                  <span className="block text-[#12e4fd] mt-2">
                    SMEs & MSMEs
                  </span>
                </h1>

                {/* Description */}
                <p className="text-gray-200 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
                  Empowering businesses with reliable supply chain solutions,
                  quality products, and seamless logistics for sustainable
                  growth.
                </p>

                {/* CTA Buttons */}
                {/* <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-4 cursor-pointer bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg">
                    Get Started Today
                  </button>
                  <button className="px-8 py-4 cursor-pointer bg-transparent border-2 border-white hover:bg-white/10 text-white font-semibold rounded-lg transition-colors duration-300">
                    Learn More
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
