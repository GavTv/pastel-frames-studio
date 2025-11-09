import { useState, useEffect } from "react";
import photoPuzzle from "@/assets/photo-puzzle.jpeg";
import puzzleVideo from "@/assets/puzzle-video.mp4";

const ChocolateGrid = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(0);

  const wordSets = [
    ["Do", "you", "love?"],
    ["Or", "maybe", "yes?"]
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        if (nextIndex >= wordSets[currentCycle].length) {
          setCurrentCycle((cycle) => (cycle + 1) % wordSets.length);
          return 0;
        }
        return nextIndex;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [currentCycle]);

  const handleCardClick = () => {
    setIsFlipped(prev => !prev);
  };

  return (
    <section className="py-12 md:py-20 px-2 md:px-4" style={{ backgroundColor: '#000000' }}>
      <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="flex gap-8 items-start">
          {/* Single Large Card */}
          <div 
            className="cursor-pointer w-[450px] h-[600px] md:w-[500px] md:h-[650px] lg:w-[550px] lg:h-[700px]"
            onClick={handleCardClick}
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative w-full h-full transition-transform duration-700 ease-in-out"
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
              }}
            >
              {/* Front side - closed card */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.9), rgba(0,0,0,0.7))',
                }}
              >
                <div className="w-full h-full backdrop-blur-sm hover:opacity-80 transition-opacity flex items-center justify-center" style={{ backgroundColor: '#000000' }}>
                  <span className="text-white text-7xl md:text-8xl lg:text-9xl font-bold">X</span>
                </div>
              </div>

              {/* Back side - video */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)"
                }}
              >
                <video
                  src={puzzleVideo}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </div>
          </div>
          
          {/* Animated Text Block - 3 positions for words */}
          <div className="flex flex-col justify-start gap-32 pt-8">
            <div className={`transition-opacity duration-700 ${currentIndex === 0 ? "opacity-100" : "opacity-0"}`}>
              <div
                className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
                style={{ fontFamily: "'Gretchen Fuemen', cursive" }}
              >
                {wordSets[currentCycle][0]}
              </div>
            </div>
            <div className={`transition-opacity duration-700 ${currentIndex === 1 ? "opacity-100" : "opacity-0"}`}>
              <div
                className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
                style={{ fontFamily: "'Gretchen Fuemen', cursive" }}
              >
                {wordSets[currentCycle][1]}
              </div>
            </div>
            <div className={`transition-opacity duration-700 ${currentIndex === 2 ? "opacity-100" : "opacity-0"}`}>
              <div
                className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
                style={{ fontFamily: "'Gretchen Fuemen', cursive" }}
              >
                {wordSets[currentCycle][2]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
