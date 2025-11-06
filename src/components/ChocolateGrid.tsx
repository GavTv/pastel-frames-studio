import { useState, useEffect } from "react";
import photoPuzzle from "@/assets/photo-puzzle.jpeg";
import puzzleVideo from "@/assets/puzzle-video.mp4";
import VideoModal from "./VideoModal";

const ChocolateGrid = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(0);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const wordSets = [
    ["Do", "or", "love?"],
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
    setSelectedCard(id);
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
    <>
      <VideoModal
        isOpen={selectedCard !== null}
        onClose={() => setSelectedCard(null)}
        videoSrc={puzzleVideo}
      />
      <section className="py-12 md:py-20 px-2 md:px-4" style={{ backgroundColor: '#000000' }}>
        <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="flex gap-8 items-start">
          {/* Cards Grid */}
          <div className="flex flex-col gap-0">
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex gap-px">
                {row.map((card, cardIndex) => {
                  const index = rowIndex * 4 + cardIndex;
                  const isLeftColumn = cardIndex === 0;
                  const isRightColumn = cardIndex === 1;
                  return (
                    <div key={cardIndex} className="aspect-square w-28 sm:w-32 md:w-40 lg:w-48">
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
                              className="absolute inset-0 flex items-center justify-center"
                              style={{
                                backfaceVisibility: "hidden",
                                WebkitBackfaceVisibility: "hidden",
                                background: 'linear-gradient(135deg, rgba(0,0,0,0.9), rgba(0,0,0,0.7))',
                                borderRight: isLeftColumn ? '1px solid rgba(255,255,255,0.2)' : 'none',
                                borderLeft: isRightColumn ? '1px solid rgba(255,255,255,0.2)' : 'none'
                              }}
                            >
                              <div className="w-full h-full backdrop-blur-sm hover:opacity-80 transition-opacity flex items-center justify-center" style={{ backgroundColor: '#000000' }}>
                                {card.id === 0 && (
                                  <span className="text-white text-4xl md:text-5xl lg:text-6xl font-bold">X</span>
                                )}
                              </div>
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
            ))}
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
    </>
  );
};

export default ChocolateGrid;
