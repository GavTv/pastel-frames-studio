import { useEffect, useRef, useState } from "react";
import photoCollage from "@/assets/photo-puzzle.jpeg";

const PhotoGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isBlurred, setIsBlurred] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
      }
    }, {
      threshold: 0.1
    });
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="photo" 
      ref={sectionRef} 
      className="relative pt-32 pb-32 px-2 md:px-6 overflow-hidden" 
      style={{ backgroundColor: '#000000' }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="container mx-auto relative z-10">
        <div className="mb-20 animate-fade-in">
          <h2 className="text-6xl md:text-8xl font-black text-center mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent uppercase tracking-tight">
            I am
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </div>
        
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center transform transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0 translate-y-20"}`}>
          {/* Photo Collage */}
          <div 
            className="relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => setIsBlurred(false)}
          >
            <img 
              src={photoCollage} 
              alt="Photo collage"
              className={`w-full h-full object-cover transition-all duration-700 ${isBlurred ? 'blur-xl scale-105' : 'blur-0 scale-100'}`}
            />
            
            {/* Click hint overlay */}
            {isBlurred && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-500 group-hover:bg-black/30">
                <div className="text-white text-xl md:text-2xl font-bold animate-pulse">
                  Click to reveal
                </div>
              </div>
            )}
          </div>

          {/* Text content */}
          <div className="space-y-6 md:space-y-8">
            <h3 className="text-4xl md:text-6xl font-black text-foreground leading-tight">
              Creative
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Designer
              </span>
            </h3>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Passionate about creating beautiful and functional experiences that make a difference.
            </p>
            
            <div className="flex gap-4 pt-4">
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default PhotoGrid;