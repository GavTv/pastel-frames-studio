import { useEffect, useRef } from "react";
const waveConfig = {
  amplitude: 40,
  frequency: 0.006,
  phase: 0,
};

const imageUrls = [
  "https://images.unsplash.com/photo-1652795226488-3479d2183dc5?w=300&q=80",
  "https://images.unsplash.com/photo-1764018543587-d41a1fab4eb3?w=300&q=80",
  "https://images.unsplash.com/photo-1777577848569-0744c17dfdee?w=300&q=80",
  "https://images.unsplash.com/photo-1773772255047-74744067601e?w=300&q=80",
  "https://images.unsplash.com/photo-1773091374080-37210994a0d5?w=300&q=80",
  "https://images.unsplash.com/photo-1771502045792-232148a24dae?w=300&q=80",
  "https://images.unsplash.com/photo-1747317944969-50fa8610d0b7?w=300&q=80",
  "https://images.unsplash.com/photo-1760981253092-5d1a9f04eef6?w=300&q=80",
  "https://images.unsplash.com/photo-1759084170837-358853d9a05f?w=300&q=80",
  "https://images.unsplash.com/photo-1735863688751-8e0e7a7f5593?w=300&q=80",
  "https://images.unsplash.com/photo-1730155026585-b895d94a6ca2?w=300&q=80",
  "https://images.unsplash.com/photo-1710093192514-afc8faf4f71b?w=300&q=80",
  "https://images.unsplash.com/photo-1706827515530-ade374fa8178?w=300&q=80",
  "https://images.unsplash.com/photo-1654006611089-50ae8fc72864?w=300&q=80",
  "https://images.unsplash.com/photo-1653578759971-1bdca77af2e9?w=300&q=80",
];

const ImageScrollStrip = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const imageStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;
    const imageStrip = imageStripRef.current;
    if (!section || !scrollContainer || !imageStrip) return;

    let scrollY = 0;
    const imageContainers: HTMLDivElement[] = [];
    const imageHeights: number[] = [];
    let isInitialized = false;
    let cumulativeHeights: number[] = [];
    let totalStripHeight = 0;
    let scrollDistance = 0;
    let frameId: number | null = null;

    function syncSectionHeight() {
      scrollDistance = Math.max(0, totalStripHeight - window.innerHeight);
      section!.style.height = `${window.innerHeight + scrollDistance}px`;
    }

    function createImageContainers() {
      for (let i = 0; i < imageUrls.length; i++) {
        const container = document.createElement("div");
        container.className = "image-container";
        const img = document.createElement("img");
        img.src = imageUrls[i];
        img.alt = `Image ${i + 1}`;
        img.loading = "eager";
        container.appendChild(img);
        imageStrip!.appendChild(container);
        imageContainers.push(container);
        imageHeights.push(310);
      }
    }

    function onImagesLoaded() {
      for (let i = 0; i < imageContainers.length; i++) {
        const img = imageContainers[i].querySelector("img");
        if (img && img.naturalWidth && img.naturalHeight) {
          const containerWidth = 300;
          const displayHeight = containerWidth * (img.naturalHeight / img.naturalWidth);
          imageHeights[i] = displayHeight + 10;
        }
      }
      cumulativeHeights = [];
      let cumul = 0;
      for (let i = 0; i < imageHeights.length; i++) {
        cumulativeHeights.push(cumul);
        cumul += imageHeights[i];
      }
      totalStripHeight = cumul;
      scrollY = 0;
      isInitialized = true;
      syncSectionHeight();
      syncWithPageScroll();
    }

    let pageDrift = 0;

    function updatePositions() {
      if (!isInitialized) return;
      const numImages = imageUrls.length;
      imageStrip!.style.transform = `translateX(-50%) translateY(${scrollY}px)`;
      const len = imageContainers.length;
      for (let i = 0; i < len; i++) {
        const container = imageContainers[i];
        const imageY = cumulativeHeights[i] + pageDrift;
        const waveOffset =
          Math.sin(imageY * waveConfig.frequency + (i % numImages) * 0.1 + waveConfig.phase) *
          waveConfig.amplitude;
        container.style.transform = `translateX(${waveOffset}px)`;
      }
    }

    function init() {
      createImageContainers();
      const images = Array.from(imageStrip!.querySelectorAll("img"));
      let loadedCount = 0;
      const totalImages = images.length;

      function checkDone() {
        if (loadedCount === totalImages) {
          onImagesLoaded();
        }
      }

      images.forEach((img) => {
        if (img.complete) {
          loadedCount++;
          checkDone();
        } else {
          img.addEventListener("load", () => {
            loadedCount++;
            checkDone();
          });
          img.addEventListener("error", () => {
            loadedCount++;
            checkDone();
          });
        }
      });
      checkDone();
    }

    function syncWithPageScroll() {
      if (!isInitialized) return;
      const rect = section!.getBoundingClientRect();
      const maxProgressScroll = Math.max(1, section!.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / maxProgressScroll));
      scrollY = -scrollDistance * progress;
      pageDrift = -rect.top;
      updatePositions();
    }

    function requestScrollSync() {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        syncWithPageScroll();
      });
    }

    function handleResize() {
      syncSectionHeight();
      syncWithPageScroll();
    }

    init();

    window.addEventListener("scroll", requestScrollSync, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestScrollSync);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} style={{ backgroundColor: "#000000", marginTop: "160rem", marginBottom: "96rem" }}>
      <div
        ref={scrollContainerRef}
        className="image-scroll-container"
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <div
          ref={imageStripRef}
          className="image-strip"
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            transform: "translateX(-50%)",
            width: "300px",
            willChange: "transform",
          }}
        />
      </div>
    </section>
  );
};

export default ImageScrollStrip;
