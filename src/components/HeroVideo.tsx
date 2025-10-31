const HeroVideo = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Video placeholder - user will add their own video */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/30 to-secondary flex items-center justify-center">
        <div className="text-center text-foreground p-8 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Portfolio
          </h1>
          <p className="text-2xl md:text-3xl font-light">
            Добавьте своё видео здесь
          </p>
        </div>
      </div>
      {/* Future video element - uncomment when video is ready
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/path-to-your-video.mp4" type="video/mp4" />
      </video>
      */}
    </section>
  );
};

export default HeroVideo;
