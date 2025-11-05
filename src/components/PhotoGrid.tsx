import { useEffect, useRef, useState } from "react";
import video1 from "@/assets/1.mp4";
import video2 from "@/assets/2.mp4";
import video3 from "@/assets/3.mp4";

const PhotoGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Videos for the grid
  const videos = [{
    id: 1,
    delay: 0,
    src: video1
  }, {
    id: 2,
    delay: 150,
    src: video2
  }, {
    id: 3,
    delay: 300,
    src: video3
  }];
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
  return <>
      <section id="photo" ref={sectionRef} className="relative py-32 px-2 md:px-6 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="container mx-auto relative z-10">
          <div className="mb-20 animate-fade-in">
            <h2 className="text-6xl md:text-8xl font-black text-center mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent uppercase tracking-tight">I am</h2>
            <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
            {videos.map(video => <div key={video.id} className={`group relative aspect-[3/4] rounded-xl overflow-hidden transform transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0 translate-y-20"}`} style={{
            animationDelay: `${video.delay}ms`
          }}>
                {/* Video container */}
                {video.src ? (
                  <video 
                    src={video.src} 
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-card">
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-2xl font-bold">
                      Video {video.id}
                    </div>
                  </div>
                )}
                
                {/* Hover overlay with dark effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Border glow effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-all duration-500 rounded-xl" />
                
                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>)}
          </div>
        </div>
      </section>
    </>;
};
export default PhotoGrid;