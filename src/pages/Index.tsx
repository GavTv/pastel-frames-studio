import Navigation from "@/components/Navigation";
import HeroVideo from "@/components/HeroVideo";
import VerticalText from "@/components/VerticalText";
import PhotoGrid from "@/components/PhotoGrid";
import PhotoCarousel from "@/components/PhotoCarousel";
import FeaturedVideo from "@/components/FeaturedVideo";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroVideo />
      <VerticalText />
      <PhotoGrid />
      <PhotoCarousel />
      <FeaturedVideo />
      <Footer />
    </div>
  );
};

export default Index;
