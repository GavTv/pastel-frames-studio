import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const PhotoCarousel = () => {
  // Placeholder carousel items - user will add their own photos
  const carouselItems = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <section className="py-20 px-6 bg-secondary">
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-primary">
          Featured Work
        </h2>
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {carouselItems.map((item) => (
              <CarouselItem key={item} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <div className="aspect-[3/4] bg-gradient-to-br from-accent/40 to-primary/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    {/* Placeholder - user will add their photos */}
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <span className="text-xl">Slide {item}</span>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="bg-primary text-primary-foreground hover:bg-primary/90" />
          <CarouselNext className="bg-primary text-primary-foreground hover:bg-primary/90" />
        </Carousel>
      </div>
    </section>
  );
};

export default PhotoCarousel;
