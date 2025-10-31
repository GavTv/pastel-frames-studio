import { useEffect, useRef, useState } from "react";

const PhotoGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Placeholder images - user will replace with their own
  const photos = [
    { id: 1, delay: 0 },
    { id: 2, delay: 100 },
    { id: 3, delay: 200 },
    { id: 4, delay: 300 },
    { id: 5, delay: 400 },
    { id: 6, delay: 500 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="photo"
      ref={sectionRef}
      className="py-20 px-6 bg-gradient-to-b from-background to-secondary"
    >
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-primary">
          Photo Gallery
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className={`aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                isVisible ? "animate-fade-in-scale" : "opacity-0"
              }`}
              style={{
                animationDelay: `${photo.delay}ms`,
              }}
            >
              {/* Placeholder - user will add their photos */}
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <span className="text-lg">Photo {photo.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGrid;
