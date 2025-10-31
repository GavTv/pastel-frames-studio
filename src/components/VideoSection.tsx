const VideoSection = () => {
  // Placeholder videos - user will add their own
  const videos = [1, 2, 3, 4];

  return (
    <section id="video" className="py-20 px-6 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-primary">
          Video Portfolio
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {videos.map((video) => (
            <div
              key={video}
              className="aspect-video bg-gradient-to-br from-primary/30 to-accent/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105"
            >
              {/* Placeholder - user will add their videos */}
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <div className="text-6xl mb-2">▶</div>
                  <span className="text-xl">Video {video}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
