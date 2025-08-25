import { HeroSlider } from "@/components/HeroSlider";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSlider />
      <Services />
      <About />
      <Footer />
    </div>
  );
};

export default Index;
