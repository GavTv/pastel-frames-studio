import featuredVideo1 from "@/assets/featured-1.mp4";

const VideoSection = () => {
  // Placeholder videos - user will add their own
  const videos = [
    { id: 1, title: "Fashion Film", src: featuredVideo1 },
    { id: 2, title: "Beauty Campaign" },
    { id: 3, title: "Editorial Shoot" },
    { id: 4, title: "Behind the Scenes" }
  ];

  return (
    <section id="video" className="relative py-32 px-6 overflow-hidden">
      {/* Dramatic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto relative z-10">
        <div className="mb-20 text-center animate-fade-in">
          <h2 className="text-6xl md:text-8xl font-black mb-6 uppercase tracking-tight">
            <span className="text-foreground">Video</span>{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-20 h-1 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-xl text-muted-foreground uppercase tracking-widest">Motion & Film</span>
            <div className="w-20 h-1 bg-gradient-to-l from-transparent to-primary" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className="group relative aspect-video rounded-xl overflow-hidden transform transition-all duration-700 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Video content */}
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
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-card to-accent/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 border-4 border-primary rounded-full flex items-center justify-center group-hover:scale-110 group-hover:border-accent transition-all duration-500">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1 group-hover:border-l-accent transition-colors duration-500" />
                    </div>
                    <span className="text-2xl font-bold text-foreground/80 uppercase tracking-wider">
                      {video.title}
                    </span>
                  </div>
                </div>
              )}
              
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Neon border effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-all duration-500 rounded-xl group-hover:shadow-[0_0_30px_rgba(255,0,127,0.5)]" />
              
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Video number */}
              <div className="absolute top-6 right-6 text-5xl font-black text-primary/20 group-hover:text-primary/60 transition-colors duration-500">
                0{video.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
