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
    <div className="flex items-center justify-start h-full">
      <div
        className={`text-4xl md:text-5xl lg:text-6xl transition-opacity duration-200 ${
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
