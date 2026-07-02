import { useEffect, useRef } from "react";

const SCROLL_SPEED = 0.45;
const WHEEL_THRESHOLD = 5;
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
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const imageStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const imageStrip = imageStripRef.current;
    if (!scrollContainer || !imageStrip) return;

    let scrollY = 0;
    let velocity = 0;
    let animationId: number | null = null;
    const imageContainers: HTMLDivElement[] = [];
    const imageHeights: number[] = [];
    let isInitialized = false;
    let cumulativeHeights: number[] = [];
    let totalStripHeight = 0;
    let isDragging = false;
    let startY = 0;
    let startScrollY = 0;
    let lastMoveY = 0;
    let wheelAccumulator = 0;

    function getScrollBounds() {
      const viewportHeight = scrollContainer!.clientHeight;
      const minScrollY = Math.min(0, viewportHeight - totalStripHeight);
      return { min: minScrollY, max: 0 };
    }

    function clampScrollY() {
      const { min, max } = getScrollBounds();
      const prev = scrollY;
      scrollY = Math.max(min, Math.min(max, scrollY));
      if (scrollY !== prev) {
        if (scrollY <= min && velocity < 0) velocity = 0;
        if (scrollY >= max && velocity > 0) velocity = 0;
      }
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
      updatePositions();
    }

    function updatePositions() {
      if (!isInitialized) return;
      clampScrollY();
      const numImages = imageUrls.length;
      imageStrip!.style.transform = `translateX(-50%) translateY(${scrollY}px)`;
      const len = imageContainers.length;
      for (let i = 0; i < len; i++) {
        const container = imageContainers[i];
        const imageY = cumulativeHeights[i] + scrollY;
        const waveOffset =
          Math.sin(imageY * waveConfig.frequency + (i % numImages) * 0.1 + waveConfig.phase) *
          waveConfig.amplitude;
        container.style.transform = `translateX(${waveOffset}px)`;
      }
    }

    function animate() {
      velocity *= 0.94;
      if (Math.abs(velocity) < 0.1) {
        velocity = 0;
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
        return;
      }
      scrollY += velocity;
      updatePositions();
      animationId = requestAnimationFrame(animate);
    }

    function startAnimation() {
      if (!animationId && Math.abs(velocity) > 0.1) {
        animationId = requestAnimationFrame(animate);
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

    function handleWheel(e: WheelEvent) {
      const delta = e.deltaY;
      const { min, max } = getScrollBounds();
      // Let the page scroll through when the strip reaches its bounds
      if ((delta > 0 && scrollY <= min) || (delta < 0 && scrollY >= max)) {
        return;
      }
      e.preventDefault();
      wheelAccumulator += delta;
      if (Math.sign(wheelAccumulator) !== Math.sign(delta)) {
        wheelAccumulator = delta;
        return;
      }
      if (Math.abs(wheelAccumulator) < WHEEL_THRESHOLD) {
        return;
      }
      const sensitivity = 1.2 * SCROLL_SPEED;
      const finalDelta = wheelAccumulator * sensitivity;
      velocity -= finalDelta;
      const maxVelocity = 25 * SCROLL_SPEED;
      velocity = Math.max(-maxVelocity, Math.min(maxVelocity, velocity));
      wheelAccumulator = 0;
      startAnimation();
    }

    function handleMouseDown(e: MouseEvent | TouchEvent) {
      isDragging = true;
      startY = "touches" in e ? e.touches[0].clientY : e.clientY;
      startScrollY = scrollY;
      lastMoveY = startY;
      scrollContainer!.classList.add("dragging");
      velocity = 0;
      wheelAccumulator = 0;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      e.preventDefault();
    }

    function handleMouseMove(e: MouseEvent | TouchEvent) {
      if (!isDragging) return;
      const currentY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const deltaY = currentY - startY;
      scrollY = startScrollY + deltaY;
      updatePositions();
      velocity = (currentY - lastMoveY) * 0.6 * SCROLL_SPEED;
      lastMoveY = currentY;
    }

    function handleMouseUp() {
      if (!isDragging) return;
      isDragging = false;
      scrollContainer!.classList.remove("dragging");
      if (Math.abs(velocity) > 0.3) {
        startAnimation();
      } else {
        velocity = 0;
      }
    }

    function handleResize() {
      updatePositions();
    }

    function handleContextMenu(e: Event) {
      e.preventDefault();
    }

    init();

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });
    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("touchstart", handleMouseDown, { passive: false });
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("touchmove", handleMouseMove, { passive: false });
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("touchend", handleMouseUp);
    window.addEventListener("resize", handleResize);
    scrollContainer.addEventListener("contextmenu", handleContextMenu);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener("wheel", handleWheel);
      scrollContainer.removeEventListener("mousedown", handleMouseDown);
      scrollContainer.removeEventListener("touchstart", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("touchmove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchend", handleMouseUp);
      window.removeEventListener("resize", handleResize);
      scrollContainer.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  return (
    <section style={{ backgroundColor: "#000000" }}>
      <div
        ref={scrollContainerRef}
        className="image-scroll-container"
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          cursor: "grab",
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
