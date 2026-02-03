import Image from "next/image";
import { ArrowTrendingUpIcon, EyeIcon } from "@heroicons/react/24/outline";

export default function HowItWorksSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Modernizing Bangladesh’s Retail Future
        </h2>
        <p className="mt-4 text-gray-600 text-base md:text-lg">
          Jogan is modernizing how neighborhood shops restock essentials. We
          connect retailers with trusted suppliers through a tech-enabled
          procurement and delivery network—ensuring fair pricing, reliable
          supply, and faster distribution.
        </p>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-12">
          {/* Our Mission */}
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100">
              <ArrowTrendingUpIcon className="w-6 h-6 text-blue-600" />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                Our Mission
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                Enable retailers to restock smarter with fair prices, reliable
                supply, and simple delivery.
              </p>
            </div>
          </div>

          {/* Our Vision */}
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100">
              <EyeIcon className="w-6 h-6 text-blue-600" />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                Our Vision
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                Build the most trusted digital distribution network for
                Bangladesh’s neighborhood shops.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-64 md:h-96">
          <Image
            src="/third.jpg" // replace with your image
            alt="Retail shop"
            fill
            className="object-cover rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
