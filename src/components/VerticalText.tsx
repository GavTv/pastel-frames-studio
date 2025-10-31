import { useEffect, useRef, useState } from "react";

const VerticalText = () => {
  const text = "she is";
  const letters = text.split("");
  const [visibleLetters, setVisibleLetters] = useState<boolean[]>(
    new Array(letters.length).fill(false)
  );
  const letterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = letterRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setVisibleLetters((prev) => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
          }
        },
        { threshold: 0.5 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section className="relative py-20 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {letters.map((letter, index) => (
          <div
            key={index}
            ref={(el) => (letterRefs.current[index] = el)}
            className={`text-8xl md:text-[12rem] font-black text-foreground transition-all duration-700 ${
              visibleLetters[index]
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: `${index * 100}ms`,
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </div>
        ))}
      </div>
    </section>
  );
};

export default VerticalText;
