import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const linkDistance = 150;

function createNodes(width, height) {
  const count = Math.max(18, Math.min(64, Math.round((width * height) / 26000)));

  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.24,
    vy: (Math.random() - 0.5) * 0.24,
    radius: Math.random() * 1.1 + 0.7,
  }));
}

export default function NetworkBackground() {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let nodes = [];
    let frameId = null;

    const draw = () => {
      context.clearRect(0, 0, width, height);

      nodes.forEach((node, index) => {
        for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
          const nextNode = nodes[nextIndex];
          const distance = Math.hypot(nextNode.x - node.x, nextNode.y - node.y);

          if (distance < linkDistance) {
            const opacity = (1 - distance / linkDistance) * 0.16;
            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(nextNode.x, nextNode.y);
            context.strokeStyle = `rgba(196, 210, 166, ${opacity})`;
            context.lineWidth = 0.75;
            context.stroke();
          }
        }

        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(211, 228, 177, 0.55)";
        context.shadowBlur = 9;
        context.shadowColor = "rgba(196, 210, 166, 0.55)";
        context.fill();
        context.shadowBlur = 0;
      });
    };

    const animate = () => {
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < -8) node.x = width + 8;
        if (node.x > width + 8) node.x = -8;
        if (node.y < -8) node.y = height + 8;
        if (node.y > height + 8) node.y = -8;
      });

      draw();
      frameId = window.requestAnimationFrame(animate);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      nodes = createNodes(width, height);
      draw();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        frameId = null;
      } else if (!reduceMotion && frameId === null) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!reduceMotion && !document.hidden) {
      frameId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [reduceMotion]);

  return <canvas className="network-background" aria-hidden="true" ref={canvasRef} />;
}
