import { useEffect, useRef, useState } from "react";

export default function useScrollNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrollDirection, setScrollDirection] = useState("up");

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const updateNavbar = () => {
      const currentScrollY = window.scrollY;

      // Floating effect after scrolling
      setIsScrolled(currentScrollY > 20);

      // Detect direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setScrollDirection("down");
        setIsVisible(false);
      } else {
        setScrollDirection("up");
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateNavbar);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return {
    isScrolled,
    isVisible,
    scrollDirection,
  };
}