const HeroVideo = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-background to-background" />
      
      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: "1s" }} />
      
      {/* Video placeholder - user will add their own video */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-8 z-10">
          <h1 className="text-7xl md:text-9xl font-black mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-slide-up leading-tight">
            PORTFOLIO
          </h1>
          <p className="text-2xl md:text-4xl font-light text-foreground/80 animate-fade-in uppercase tracking-widest" style={{ animationDelay: "0.3s" }}>
            Fashion • Beauty • Art
          </p>
          <div className="mt-12 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="inline-block px-8 py-4 border-2 border-primary rounded-full text-primary font-bold text-lg uppercase tracking-wider hover:bg-primary hover:text-background transition-all duration-300 cursor-pointer animate-glow-pulse">
              Добавьте своё видео
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
      
      {/* Future video element - uncomment when video is ready
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
      >
        <source src="/path-to-your-video.mp4" type="video/mp4" />
      </video>
      */}
    </section>
  );
};

export default HeroVideo;
