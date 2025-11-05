import Navigation from "@/components/Navigation";
import HeroVideo from "@/components/HeroVideo";
import VerticalText from "@/components/VerticalText";
import PhotoGrid from "@/components/PhotoGrid";
import FeaturedVideo from "@/components/FeaturedVideo";
import ChocolateGrid from "@/components/ChocolateGrid";
import FeaturedVideo2 from "@/components/FeaturedVideo2";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroVideo />
      <VerticalText />
      <PhotoGrid />
      <FeaturedVideo />
      <ChocolateGrid />
      <FeaturedVideo2 />
      <Footer />
    </div>
  );
};

export default Index;
