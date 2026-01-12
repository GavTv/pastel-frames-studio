import { useState } from "react";
import photoPuzzle from "@/assets/photo-puzzle.jpeg";
import puzzleVideo from "@/assets/puzzle-video.mp4";

const ChocolateGrid = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = () => {
    setIsFlipped(prev => !prev);
  };


  return (
    <section className="py-12 md:py-20 px-2 md:px-4" style={{ backgroundColor: '#000000' }}>
      <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="flex justify-center">
          {/* Single Large Card */}
          <div 
            className="relative cursor-pointer w-[450px] h-[600px] md:w-[500px] md:h-[650px] lg:w-[550px] lg:h-[700px] rounded-3xl overflow-hidden"
            onClick={handleCardClick}
          >
            <video
              src={puzzleVideo}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
            <div 
              className={`absolute inset-0 backdrop-blur-xl transition-opacity duration-700 ${isFlipped ? 'opacity-0' : 'opacity-100'}`}
              style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
