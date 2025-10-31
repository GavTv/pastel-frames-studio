import { useEffect, useRef } from "react";
import { Renderer, Flowmap, Geometry, Texture, Program, Mesh, Vec2, Vec4 } from "ogl";

const CreativeText = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const vertex = `
      attribute vec2 uv;
      attribute vec2 position;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0, 1);
      }
    `;

    const fragment = `
      precision highp float;
      precision highp int;
      uniform sampler2D tWater;
      uniform sampler2D tFlow;
      uniform float uTime;
      varying vec2 vUv;
      uniform vec4 res;
      uniform vec2 img;

      void main() {
        vec3 flow = texture2D(tFlow, vUv).rgb;
        vec2 uv = .5 * gl_FragCoord.xy / res.xy;
        vec2 myUV = (uv - vec2(0.5))*res.zw + vec2(0.5);
        myUV -= flow.xy * (0.15 * 1.2);

        vec2 myUV2 = (uv - vec2(0.5))*res.zw + vec2(0.5);
        myUV2 -= flow.xy * (0.125 * 1.2);

        vec2 myUV3 = (uv - vec2(0.5))*res.zw + vec2(0.5);
        myUV3 -= flow.xy * (0.10 * 1.4);

        vec3 tex = texture2D(tWater, myUV).rgb;
        vec3 tex2 = texture2D(tWater, myUV2).rgb;
        vec3 tex3 = texture2D(tWater, myUV3).rgb;

        gl_FragColor = vec4(tex.r, tex2.g, tex3.b, 1.0);
      }
    `;

    const size = [2048, 1638];
    const renderer = new Renderer({ dpr: 2, canvas: canvasRef.current });
    const gl = renderer.gl;

    let aspect = 1;
    const mouse = new Vec2(-1);
    const velocity = new Vec2();
    let velocityNeedsUpdate = false;

    const resize = () => {
      const container = containerRef.current;
      if (!container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      gl.canvas.width = width * 2.0;
      gl.canvas.height = height * 2.0;
      gl.canvas.style.width = width + "px";
      gl.canvas.style.height = height + "px";

      let a1, a2;
      const imageAspect = size[1] / size[0];
      if (height / width < imageAspect) {
        a1 = 1;
        a2 = height / width / imageAspect;
      } else {
        a1 = (width / height) * imageAspect;
        a2 = 1;
      }
      mesh.program.uniforms.res.value = new Vec4(width, height, a1, a2);
      renderer.setSize(width, height);
      aspect = width / height;
    };

    const flowmap = new Flowmap(gl, {
      falloff: 0.3,
      dissipation: 0.92,
      alpha: 0.5,
    });

    const geometry = new Geometry(gl, {
      position: { size: 2, data: new Float32Array([-1, -1, 3, -1, -1, 3]) },
      uv: { size: 2, data: new Float32Array([0, 0, 2, 0, 0, 2]) },
    });

    const texture = new Texture(gl, {
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });

    const img = new Image();
    img.onload = () => (texture.image = img);
    img.crossOrigin = "Anonymous";
    img.src = "https://robindelaporte.fr/codepen/bg3.jpg";

    let a1, a2;
    const imageAspect = size[1] / size[0];
    if (window.innerHeight / window.innerWidth < imageAspect) {
      a1 = 1;
      a2 = window.innerHeight / window.innerWidth / imageAspect;
    } else {
      a1 = (window.innerWidth / window.innerHeight) * imageAspect;
      a2 = 1;
    }

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        tWater: { value: texture },
        res: { value: new Vec4(window.innerWidth, window.innerHeight, a1, a2) },
        img: { value: new Vec2(size[1], size[0]) },
        tFlow: flowmap.uniform,
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    window.addEventListener("resize", resize);
    resize();

    const isTouchCapable = "ontouchstart" in window;
    let lastTime: number;
    const lastMouse = new Vec2();

    const updateMouse = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();

      let x, y;
      if ("changedTouches" in e && e.changedTouches.length) {
        x = e.changedTouches[0].pageX;
        y = e.changedTouches[0].pageY;
      } else if ("pageX" in e) {
        x = e.pageX;
        y = e.pageY;
      }

      if (x === undefined || y === undefined) return;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      mouse.set((x - rect.left) / rect.width, 1.0 - (y - rect.top) / rect.height);

      if (!lastTime) {
        lastTime = performance.now();
        lastMouse.set(x, y);
      }

      const deltaX = x - lastMouse.x;
      const deltaY = y - lastMouse.y;
      lastMouse.set(x, y);

      const time = performance.now();
      const delta = Math.max(10.4, time - lastTime);
      lastTime = time;

      velocity.x = deltaX / delta;
      velocity.y = deltaY / delta;
      velocityNeedsUpdate = true;
    };

    if (isTouchCapable) {
      containerRef.current.addEventListener("touchstart", updateMouse as EventListener);
      containerRef.current.addEventListener("touchmove", updateMouse as EventListener, { passive: false });
    } else {
      containerRef.current.addEventListener("mousemove", updateMouse as EventListener);
    }

    let animationId: number;
    const update = (t: number) => {
      animationId = requestAnimationFrame(update);
      if (!velocityNeedsUpdate) {
        mouse.set(-1);
        velocity.set(0);
      }
      velocityNeedsUpdate = false;
      flowmap.aspect = aspect;
      flowmap.mouse.copy(mouse);
      flowmap.velocity.lerp(velocity, velocity.len ? 0.15 : 0.1);
      flowmap.update();
      program.uniforms.uTime.value = t * 0.01;
      renderer.render({ scene: mesh });
    };

    animationId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-screen h-[200px] md:h-[300px] overflow-hidden -mx-6 md:mx-0 bg-transparent">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 z-10 mix-blend-screen pointer-events-none">
        <svg
          className="w-full px-4 md:w-[90%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          viewBox="0 0 1040 205.1"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M108.7,155.2l24.8,23.3c-2.1,3.1-4.9,6.2-8.3,9.2c-10.2,8.8-26.2,16.4-48.5,16.4C33.4,204.1,1,174.8,1,131.2 c0-43.3,32.4-72.6,75.7-72.6c29.8,0,48.4,13.2,56.8,25.5l-28.7,26.7c-5.5-8-14.3-13.2-26.1-13.2c-18.3,0-32.4,12.6-32.4,33.6 c0,3.7,0.4,7.2,1.3,10.4c1.5,5.9,4.4,10.8,8.2,14.5c5,4.9,11.6,8,19.1,8.7c1.2,0.1,2.5,0.2,3.8,0.2c10.5,0,18.7-4.6,24.2-11.1 c0.7-0.8,1.3-1.6,1.8-2.4L108.7,155.2z"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M239.9,59.4v42.5c-2.6-0.6-6.3-1.2-10.9-1.2c-11.5,0-26.7,4.9-32.4,12.6v88.3h-44.2V63.1h44.2V80 C205.8,68.8,223.3,59.4,239.9,59.4z"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M539.8,92.8c-8.7-26-34.4-34.1-61.4-34.1c-21.2,0-45,6.3-62.8,21.5l7.2,12.6l8.6,15.2 c11.2-9.5,25.5-14.6,39.3-14.6c17.8,0,28.1,8,28.1,20.1v16.6c-8.3-10.3-24.7-16.1-43-16.1c-7.1,0-14.8,1.2-21.9,4.1 c-14,5.7-25.7,18-25.7,40.3c0,24.8,16.7,39,34.1,43.8c0.7,0.2,1.4,0.4,2.1,0.5c3.8,0.9,7.7,1.3,11.4,1.3c4.3,0,8.5-0.4,12.5-1.2 c1.8-0.3,3.5-0.7,5.2-1.2c10.6-2.8,19.6-8.1,25.2-14.9v13.8h44.1V114C542.9,105.9,541.8,98.8,539.8,92.8z M498.8,165.1 c-4.6,6.6-14.9,10-24.7,10c-11.8,0-22.1-5.2-22.1-16.1c0-10.9,10.3-16.1,22.1-16.1c9.8,0,20.1,3.4,24.7,9.8V165.1z"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M656.2,101.5h-28.1v19.6c-1.4-0.1-2.8-0.2-4.2-0.2c-18.2,0-33.7,11.5-39.6,27.5v-46.9h-22.9V63.1h22.9V25.2 h43.9v37.9h28.1V101.5z"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M725.5,26.2c0,14-11.2,25.5-25.2,25.5s-25.2-11.5-25.2-25.5S686.3,1,700.3,1S725.5,12.2,725.5,26.2z"
            />
            <polygon
              fillRule="evenodd"
              clipRule="evenodd"
              points="722.3,63.1 722.3,201.7 678.4,201.7 678.4,63.1"
            />
            <polygon
              fillRule="evenodd"
              clipRule="evenodd"
              points="859.4,63.1 806.2,157.8 752.7,63.1 703.7,63.1 787.1,201.7 825,201.7 908.4,63.1"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M1037.9,131.8c0,21.5-8.9,39.3-23.6,51.5c-12.9,10.7-30.1,17.1-50.8,17.1 c-21.2,0-38.7-6.6-51.8-17.7c-14.4-12.2-22.9-29.7-22.9-50.9c0-21.5,8.9-39.3,23.6-51.5c12.9-10.7,30.1-17.1,50.8-17.1 c21.2,0,38.7,6.6,51.8,17.7C1029.4,92.1,1037.9,109.6,1037.9,131.8z M993.7,131.8c0-10.3-3.7-18.9-9.8-24.7 c-5.5-5.2-12.9-8.3-21.4-8.3c-8.9,0-16.4,3.2-22.1,8.6c-6,5.7-9.5,14.1-9.5,24.4c0,10.3,3.7,18.9,9.8,24.7 c5.5,5.2,12.9,8.3,21.4,8.3c8.9,0,16.4-3.2,22.1-8.6C990.2,150.5,993.7,142.1,993.7,131.8z"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default CreativeText;