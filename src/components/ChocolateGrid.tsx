import puzzleVideo from "@/assets/puzzle-video.mp4";

const ChocolateGrid = () => {
  return (
    <section className="py-12 md:py-20 px-2 md:px-4" style={{ backgroundColor: '#000000' }}>
      <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="flex justify-center">
          {/* Single Large Card */}
          <div className="relative w-[450px] h-[600px] md:w-[500px] md:h-[650px] lg:w-[550px] lg:h-[700px] rounded-3xl overflow-hidden">
            <video
              src={puzzleVideo}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
