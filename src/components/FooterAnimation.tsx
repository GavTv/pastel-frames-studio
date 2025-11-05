import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const FooterAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Show when user scrolls to bottom (within 100px)
      if (scrollTop + windowHeight >= documentHeight - 100) {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const messages = [
    "✨ You found the secret cutie zone! ✨",
    "💕 Aww, you're adorable for clicking! 💕",
    "🌸 Sending you sweet vibes! 🌸",
    "💖 You're a cutie too! 💖",
    "🎀 Thanks for exploring! 🎀"
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  if (!isVisible) return null;

  return (
    <>
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden">
        <div className="relative">
          {/* Vanilla and pink glow */}
          <div className="absolute inset-0 blur-xl opacity-60">
            <div className="w-20 h-20 rounded-full bg-[hsl(var(--vanilla))]" />
          </div>
          <div className="absolute inset-0 blur-2xl opacity-40">
            <div className="w-24 h-24 rounded-full bg-[hsl(var(--soft-pink))]" />
          </div>

          {/* Ring that pulses */}
          <button
            onClick={() => setShowDialog(true)}
            className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[hsl(var(--vanilla))] to-[hsl(var(--soft-pink))] 
                     border-2 border-[hsl(var(--pink-glow))] shadow-lg
                     animate-ribbon-to-ring animate-pulse-ring
                     flex items-center justify-center cursor-pointer
                     hover:scale-110 transition-transform duration-300"
            aria-label="Click for a cute message"
          >
            <span 
              className="text-2xl"
              style={{ fontFamily: "'Gretchen Fuemen', cursive" }}
            >
              cutieee
            </span>
          </button>
        </div>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-gradient-to-br from-[hsl(var(--vanilla))] to-[hsl(var(--soft-pink))] border-[hsl(var(--pink-glow))]">
          <DialogTitle 
            className="text-3xl text-center"
            style={{ fontFamily: "'Gretchen Fuemen', cursive" }}
          >
            {randomMessage}
          </DialogTitle>
          <DialogDescription className="text-center text-lg opacity-80">
            Keep scrolling through the magic ✨
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FooterAnimation;
