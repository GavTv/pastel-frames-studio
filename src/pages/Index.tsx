import Navigation from "@/components/Navigation";
import HeroVideo from "@/components/HeroVideo";
import VerticalText from "@/components/VerticalText";
import PhotoGrid from "@/components/PhotoGrid";
import VerticalText2 from "@/components/VerticalText2";
import ChocolateGrid from "@/components/ChocolateGrid";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroVideo />
      <VerticalText />
      <PhotoGrid />
      <VerticalText2 />
      <ChocolateGrid />
      <Footer />
    </div>
  );
};

export default Index;
