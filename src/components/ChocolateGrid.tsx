import { useState } from "react";

const ChocolateGrid = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  // Grid of cards with some positions empty (null = empty position)
  const cards = [
    // Row 1
    { id: 0, image: `https://images.unsplash.com/photo-1500000000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 1, image: `https://images.unsplash.com/photo-1500001000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 2, image: `https://images.unsplash.com/photo-1500002000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 3, image: `https://images.unsplash.com/photo-1500003000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    // Row 2
    { id: 4, image: `https://images.unsplash.com/photo-1500004000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 5, image: `https://images.unsplash.com/photo-1500005000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 6, image: `https://images.unsplash.com/photo-1500006000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    null, // Empty position
    // Row 3
    { id: 8, image: `https://images.unsplash.com/photo-1500008000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 9, image: `https://images.unsplash.com/photo-1500009000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 10, image: `https://images.unsplash.com/photo-1500010000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 11, image: `https://images.unsplash.com/photo-1500011000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    // Row 4
    { id: 12, image: `https://images.unsplash.com/photo-1500012000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 13, image: `https://images.unsplash.com/photo-1500013000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 14, image: `https://images.unsplash.com/photo-1500014000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
    { id: 15, image: `https://images.unsplash.com/photo-1500015000000-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop` },
  ];

  const handleCardClick = (id: number) => {
    setFlippedCard(flippedCard === id ? null : id);
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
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
                      transform: flippedCard === card.id ? "rotateY(180deg)" : "rotateY(0deg)"
                    }}
                  >
                    {/* Front side - closed card */}
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg border border-border flex items-center justify-center"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden"
                      }}
                    >
                      <div className="w-full h-full bg-card/50 rounded-lg backdrop-blur-sm hover:bg-card/70 transition-colors" />
                    </div>

                    {/* Back side - image */}
                    <div
                      className="absolute inset-0 rounded-lg overflow-hidden"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)"
                      }}
                    >
                      <img
                        src={card.image}
                        alt={`Card ${card.id + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                // Empty space
                <div className="w-full h-full" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
