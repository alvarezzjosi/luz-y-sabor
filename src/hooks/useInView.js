import { useEffect, useRef, useState } from "react";

export default function useInView(opts = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respeto por usuarios con reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setVisible(true); return; }

    // Ajuste móvil: dispara antes
    const isMobile = window.innerWidth <= 680;
    const options = {
      root: null,
      threshold: isMobile ? 0.05 : 0.18,
      // Hace que “cuente” antes: en móvil, cuando el 75% inferior aún no entró
      rootMargin: isMobile ? "0px 0px -25% 0px" : "0px 0px -10% 0px",
      ...opts
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.unobserve(e.target);
        }
      });
    }, options);

    io.observe(el);
    return () => io.disconnect();
  }, [opts]);

  return { ref, visible };
}
