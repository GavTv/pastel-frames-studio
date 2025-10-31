import { useEffect, useRef, useState } from "react";
import ImageModal from "./ImageModal";

const PhotoGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Placeholder images - user will replace with their own
  const photos = [
    { id: 1, delay: 0 },
    { id: 2, delay: 150 },
    { id: 3, delay: 300 },
    { id: 4, delay: 150 },
    { id: 5, delay: 300 },
    { id: 6, delay: 450 },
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
    <>
      <section
        id="photo"
        ref={sectionRef}
        className="relative py-32 px-6 overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="container mx-auto relative z-10">
          <div className="mb-20 animate-fade-in">
            <h2 className="text-6xl md:text-8xl font-black text-center mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent uppercase tracking-tight">
              Photo Gallery
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedImage(photo.id)}
                className={`group relative aspect-[3/4] rounded-xl overflow-hidden transform transition-all duration-700 hover:scale-105 hover:rotate-1 cursor-pointer ${
                  isVisible ? "animate-slide-up" : "opacity-0 translate-y-20"
                }`}
                style={{
                  animationDelay: `${photo.delay}ms`,
                }}
              >
                {/* Image container with gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-card">
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-2xl font-bold">
                    Photo {photo.id}
                  </div>
                </div>
                
                {/* Hover overlay with glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Border glow effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-all duration-500 rounded-xl" />
                
                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Click hint */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-primary/90 backdrop-blur-sm px-6 py-3 rounded-full text-background font-bold uppercase tracking-wider text-sm">
                    Click to view
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <ImageModal
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
        imageId={selectedImage || 0}
      />
    </>
  );
};

export default PhotoGrid;
