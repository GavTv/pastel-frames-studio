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

  // Create rows of cards (2 cards per row, 4 rows total)
  const rows = [
    [cards[0], cards[1]],
    [cards[4], cards[5]],
    [cards[8], cards[9]],
    [cards[12], cards[13]]
  ];

  return (
    <section className="py-12 md:py-20 px-2 md:px-4 bg-background">
      <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="flex flex-col gap-0">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center gap-8">
              {/* Cards */}
              <div className="flex gap-px">
                {row.map((card, cardIndex) => {
                  const index = rowIndex * 4 + cardIndex;
                  return (
                    <div key={cardIndex} className="aspect-square w-32 sm:w-40 md:w-48 lg:w-56">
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
                        <div className="w-full h-full" />
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* Animated Text - only for first 3 rows */}
              {rowIndex < 3 && (
                <div className="flex-1">
                  <AnimatedText />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
