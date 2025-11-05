import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const EllipseText = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const pathId = `path-${gsap.utils.random(100000, 999999, 1)}`;
    const path = svgRef.current.querySelector("path");
    
    if (!path) return;

    gsap.set(path, { attr: { fill: "none", id: pathId, stroke: "none" } });

    // Insert text and textPath elements
    const text = " почему такая красота нас заставляет мучиться и кричать а не любить  ";
    const textElement = document.createElementNS("http://www.w3.org/2000/svg", "text");
    
    const textPath1 = document.createElementNS("http://www.w3.org/2000/svg", "textPath");
    textPath1.setAttribute("href", `#${pathId}`);
    textPath1.setAttribute("startOffset", "0%");
    textPath1.textContent = text;
    
    const textPath2 = document.createElementNS("http://www.w3.org/2000/svg", "textPath");
    textPath2.setAttribute("href", `#${pathId}`);
    textPath2.setAttribute("startOffset", "0%");
    textPath2.textContent = text;

    textElement.appendChild(textPath1);
    textElement.appendChild(textPath2);
    svgRef.current.appendChild(textElement);

    // Set text properties
    const isIPhone = /iPhone/.test(navigator.userAgent);
    gsap.set([textPath1, textPath2], {
      attr: {
        fontSize: isIPhone ? "19px" : "17px",
        letterSpacing: "-0.47px",
        fill: "#fff",
      },
    });

    // Animate
    const props = { duration: 21, ease: "none", repeat: -1 };

    gsap.fromTo(
      textPath1,
      { attr: { startOffset: "0%" } },
      { attr: { startOffset: "100%" }, ...props }
    );

    gsap.fromTo(
      textPath2,
      { attr: { startOffset: "-100%" } },
      { attr: { startOffset: "0%" }, ...props }
    );

    return () => {
      gsap.killTweensOf([textPath1, textPath2]);
    };
  }, []);

  return (
    <section 
      className="relative py-12 md:py-20 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="relative aspect-square" style={{ width: 'min(63vw, 63vh)' }}>
        <a
          href="https://vettvangur.is/games/2048"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10"
          aria-label="Открыть 2048"
        />

        <svg
          ref={svgRef}
          viewBox="0 0 240 240"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          style={{ transform: "rotate(-40deg)" }}
          aria-hidden="true"
        >
          <path
            d="M227 120C227 142.091 178.871 160 119.5 160C60.1294 160 12 142.091 12 120C12 97.9086 60.1294 80 119.5 80C178.871 80 227 97.9086 227 120Z"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
};

export default EllipseText;
