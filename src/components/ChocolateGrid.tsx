import { useState } from "react";
import photoPuzzle from "@/assets/photo-puzzle.jpeg";
import AnimatedText from "./AnimatedText";

const ChocolateGrid = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  // Grid of cards with some positions empty (null = empty position)
  const cards = [
    // Row 1
    { id: 0 },
    { id: 1 },
    null, // Empty position
    null, // Empty position
    // Row 2
    { id: 2 },
    { id: 3 },
    null, // Empty position
    null, // Empty position
    // Row 3
    { id: 4 },
    { id: 5 },
    null, // Empty position
    null, // Empty position
    // Row 4
    { id: 6 },
    { id: 7 },
    null, // Empty position
    null, // Empty position
  ];

  const handleCardClick = (id: number) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  // Calculate position for each card in the grid to show different parts of the image
  const getImagePosition = (index: number) => {
    const row = Math.floor(index / 4);
    const col = index % 4;
    const xPercent = (col / 3) * 100; // 3 columns max (4 grid positions - 1)
    const yPercent = (row / 3) * 100; // 3 rows max (4 grid positions - 1)
    return { backgroundPosition: `${xPercent}% ${yPercent}%` };
  };

  return (
    <section className="py-12 md:py-20 px-2 md:px-4 bg-background">
      <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="grid grid-cols-4 gap-px">
          {cards.map((card, index) => (
            <div key={index} className="aspect-square">
              {card ? (
                <div
                  className="w-full h-full cursor-pointer"
                  onClick={() => handleCardClick(card.id)}
                  style={{ perspective: "1000px" }}
                >
                  <div
                    className="relative w-full h-full transition-transform duration-700 ease-in-out"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: flippedCards.has(card.id) ? "rotateY(180deg)" : "rotateY(0deg)"
                    }}
                  >
                    {/* Front side - closed card */}
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 border border-border flex items-center justify-center"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden"
                      }}
                    >
                      <div className="w-full h-full bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-colors" />
                    </div>

                    {/* Back side - part of the image */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        backgroundImage: `url(${photoPuzzle})`,
                        backgroundSize: "400% 400%",
                        ...getImagePosition(index)
                      }}
                    />
                  </div>
                </div>
              ) : (
                // Empty space
                <div className="w-full h-full" />
              )}
            </div>
            ))}
          </div>
          
          <div className="hidden lg:block">
            <AnimatedText />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
