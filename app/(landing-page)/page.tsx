import HeroSection from "./_heroSection/HeroSection";
import SecondSection from "./_heroSection/SecondSection";
import HowItWorksSection from "./_heroSection/ThirsSection";
import JoganImpacts from "./_heroSection/FourSection";
import Footer from "./_heroSection/Footer";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <HeroSection />
        {/* Rest of your content */}
        <section className="bg-[#c7eef9]">
          <div className="max-w-7xl mx-auto py-16">
            <SecondSection />
          </div>
        </section>
        {/* third section  */}
        <section>
          <HowItWorksSection />
        </section>
        <section className="bg-[#c7eef9]">
          <div className="max-w-7xl mx-auto py-16">
            <JoganImpacts />
          </div>
        </section>
      </main> 
      <Footer />
    </div>
  );
}
