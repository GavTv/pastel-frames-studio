import HeroVideo from "@/components/HeroVideo";
import VerticalText from "@/components/VerticalText";
import PhotoGrid from "@/components/PhotoGrid";
import VerticalText2 from "@/components/VerticalText2";
import ChocolateGrid from "@/components/ChocolateGrid";
import DotsAnimation from "@/components/DotsAnimation";
import ImageScrollStrip from "@/components/ImageScrollStrip";
import EllipseText from "@/components/EllipseText";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroVideo />
      <VerticalText />
      <PhotoGrid />
      <VerticalText2 />
      <ChocolateGrid />
      <DotsAnimation />
      <ImageScrollStrip />
      <EllipseText />
      <Footer />
    </div>
  );
};

export default Index;
