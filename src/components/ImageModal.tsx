import { useEffect } from "react";
import { X } from "lucide-react";

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageId: number;
}

const ImageModal = ({ isOpen, onClose, imageId }: ImageModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-10 w-14 h-14 rounded-full bg-primary/20 backdrop-blur-xl border-2 border-primary/50 text-primary hover:bg-primary hover:text-background transition-all duration-300 flex items-center justify-center group"
      >
        <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Image container */}
      <div
        className="relative max-w-[90vw] max-h-[90vh] animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-glow-pulse" />

        {/* Image placeholder */}
        <div className="relative aspect-[3/4] w-auto h-[90vh] bg-gradient-to-br from-primary/40 via-accent/30 to-card rounded-xl overflow-hidden border-2 border-primary/50 shadow-[0_0_50px_rgba(255,0,127,0.5)]">
          <div className="w-full h-full flex items-center justify-center text-foreground">
            <div className="text-center">
              <div className="text-8xl font-black text-primary/60 mb-4">
                {imageId}
              </div>
              <p className="text-2xl text-muted-foreground uppercase tracking-widest">
                Photo Preview
              </p>
            </div>
          </div>
          
          {/* Corner accents */}
          <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-primary" />
          <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary" />
          <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-primary" />
          <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-primary" />
        </div>

        {/* Image number indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-primary/20 backdrop-blur-xl border border-primary/50 rounded-full">
          <span className="text-primary font-bold text-lg uppercase tracking-wider">
            Photo {imageId}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
