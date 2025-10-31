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
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Dark background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card" />
      
      {/* Glow effects */}
      <div className="absolute bottom-0 left-1/4 w-[800px] h-[400px] bg-accent/20 rounded-full blur-[150px]" />
      
      <div className="container mx-auto relative z-10">
        <div className="mb-20 animate-fade-in">
          <h2 className="text-6xl md:text-8xl font-black text-center mb-6 text-foreground uppercase tracking-tight">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Work</span>
          </h2>
          <p className="text-center text-xl text-muted-foreground uppercase tracking-widest">Selected Projects</p>
        </div>
        
        <Carousel 
          className="w-full max-w-6xl mx-auto"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4">
            {carouselItems.map((item) => (
              <CarouselItem key={item} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="group relative aspect-[3/4] rounded-xl overflow-hidden transform transition-all duration-500 hover:scale-105">
                  {/* Image placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/50 via-primary/40 to-card flex items-center justify-center">
                    <span className="text-4xl font-black text-foreground/60">
                      {item}
                    </span>
                  </div>
                  
                  {/* Overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500" />
                  
                  {/* Number overlay on hover */}
                  <div className="absolute bottom-6 left-6 text-6xl font-black text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    0{item}
                  </div>
                  
                  {/* Border animation */}
                  <div className="absolute inset-0 border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          {/* Custom styled arrows */}
          <CarouselPrevious className="left-4 bg-primary/20 backdrop-blur-xl border-primary/50 text-primary hover:bg-primary hover:text-background transition-all duration-300 w-14 h-14" />
          <CarouselNext className="right-4 bg-primary/20 backdrop-blur-xl border-primary/50 text-primary hover:bg-primary hover:text-background transition-all duration-300 w-14 h-14" />
        </Carousel>
      </div>
    </section>
  );
};

export default PhotoCarousel;
