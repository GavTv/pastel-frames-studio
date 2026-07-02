import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const DotsAnimation = () => {
  const stageRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const col = stage.querySelector<SVGGElement>(".col");
      const box = stage.querySelector<SVGGElement>(".box");
      if (!col || !box) return;

      // Build 10 boxes in the column
      for (let i = 0; i < 9; i++) {
        const b = box.cloneNode(true) as SVGGElement;
        col.append(b);
      }
      gsap.set(stage.querySelectorAll(".box"), { y: (i: number) => i * 10 });

      // Build 10 columns
      for (let i = 0; i <= 9; i++) {
        const c = col.cloneNode(true) as SVGGElement;
        gsap.set(c, { x: 10 * i, attr: { class: "col col" + i } });
        gsap.set(c.querySelectorAll(".box"), { attr: { class: "box" + i } });
        stage.append(c);
      }

      col.remove();

      const tl = gsap.timeline().to(stage.querySelectorAll(".col"), {
        duration: 1.5,
        y: 11,
        ease: "sine.inOut",
        stagger: {
          amount: 3,
          repeat: -1,
          yoyo: true,
        },
      }, 0);

      for (let i = 0; i <= 9; i++) {
        tl.add(
          gsap.fromTo(
            stage.querySelectorAll(".box" + i + " *"),
            {
              y: (j: number) => gsap.utils.interpolate(77, -77, j / 10),
              transformOrigin: "50%",
              scale: 0.133,
            },
            {
              y: (j: number) => gsap.utils.interpolate(i, -i, j / 10),
              scale: 0.8,
              duration: 1,
              ease: "sine",
              repeat: -1,
              yoyo: true,
              yoyoEase: "sine.in",
            }
          ),
          i / 10
        );
      }

      tl.play(50);
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="pt-[104rem] md:pt-[110rem] pb-[98rem] md:pb-[102rem] flex items-center justify-center"
      style={{ backgroundColor: "#000000" }}
    >
      <svg
        ref={stageRef}
        className="stage"
        viewBox="-12 0 122 108"
        style={{ width: "40%", height: "auto", overflow: "visible", fill: "#000" }}
      >
        <mask id="dots-m">
          <rect width="10" height="10" fill="#fff" />
        </mask>
        <g className="col">
          <g className="box" mask="url(#dots-m)">
            <circle cx="5" cy="5" r="2" fill="#fff" />
          </g>
        </g>
      </svg>
    </section>
  );
};

export default DotsAnimation;
