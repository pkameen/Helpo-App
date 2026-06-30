import { useEffect, useState } from "react";

export default function useMouseParallax(strength = 30) {
  const [offset, setOffset] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    let frame;

    const handleMouseMove = (e) => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const x =
          (e.clientX / window.innerWidth - 0.5) * strength;

        const y =
          (e.clientY / window.innerHeight - 0.5) * strength;

        setOffset({ x, y });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, [strength]);

  return offset;
}