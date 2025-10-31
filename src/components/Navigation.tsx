import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-center gap-8">
          <Button
            variant="ghost"
            onClick={() => scrollToSection("home")}
            className="text-lg font-medium hover:text-primary transition-colors"
          >
            Home
          </Button>
          <Button
            variant="ghost"
            onClick={() => scrollToSection("photo")}
            className="text-lg font-medium hover:text-primary transition-colors"
          >
            Photo
          </Button>
          <Button
            variant="ghost"
            onClick={() => scrollToSection("video")}
            className="text-lg font-medium hover:text-primary transition-colors"
          >
            Video
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
