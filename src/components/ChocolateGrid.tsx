const ChocolateGrid = () => {
  return (
    <section className="py-12 md:py-20 px-2 md:px-4" style={{ backgroundColor: '#000000' }}>
      <div className="max-w-sm sm:max-w-md md:max-w-5xl lg:max-w-7xl mx-auto">
        <div className="flex justify-center">
          {/* Single Large Card — placeholder */}
          <div className="relative w-[450px] h-[600px] md:w-[500px] md:h-[650px] lg:w-[550px] lg:h-[700px] rounded-3xl overflow-hidden flex items-center justify-center border border-white/10 bg-white/[0.02]">
            <span className="text-white/30 text-2xl tracking-[0.3em] uppercase">Найди JPEG</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChocolateGrid;
