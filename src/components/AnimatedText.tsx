import { useEffect, useState } from "react";

const AnimatedText = () => {
  const words = [
    "Do",
    "or",
    "love?",
    "Or",
    "maybe",
    "yes?"
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsVisible(true);
      }, 200);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div
        className={`text-6xl md:text-8xl transition-opacity duration-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{ fontFamily: "'Gretchen Fuemen', cursive" }}
      >
        {words[currentIndex]}
      </div>
    </div>
  );
};

export default AnimatedText;
