import Navigation from "@/components/Navigation";
import HeroVideo from "@/components/HeroVideo";
import VerticalText from "@/components/VerticalText";
import PhotoGrid from "@/components/PhotoGrid";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroVideo />
      <VerticalText />
      <PhotoGrid />
      <Footer />
    </div>
  );
};

export default Index;
