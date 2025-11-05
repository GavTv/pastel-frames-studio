import { useState } from "react";

const ChocolateGrid = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  // Grid of cards - you can adjust the number of cards
  const cards = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    // Placeholder images - replace with actual images
    image: `https://images.unsplash.com/photo-${1500000000000 + i * 1000000}-${Math.random().toString(36).substring(7)}?w=400&h=400&fit=crop`
  }));

  const handleCardClick = (id: number) => {
    setFlippedCard(flippedCard === id ? null : id);
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {cards.map((card) => (
            <div
              key={card.id}
              className="aspect-square cursor-pointer"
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
