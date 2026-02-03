import Image from "next/image";

export default function JoganImpacts() {
  return (
    <section className="">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16">
          Jogan Impacts
        </h2>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="relative w-full h-64 md:h-80">
            <Image
              src="/impact1.jpg" // replace with your first image
              alt="Retailer impact"
              fill
              className="object-cover rounded-lg"
            />
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-900 leading-relaxed">
            We connect retailers to trusted supply and dependable delivery,
            reducing inefficiencies and protecting margins for millions of small
            businesses.
          </p>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-900 leading-relaxed">
            When retailers stay stocked and stable, families get reliable access
            to essentials—and local economies grow.
          </p>

          {/* Image */}
          <div className="relative w-full h-64 md:h-80">
            <Image
              src="/impact2.jpg" // replace with your second image
              alt="Local business growth"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
