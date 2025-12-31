import { useEffect, useRef } from "react";

const useFadeIn = () => {
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
        }
      },
      { threshold: 0.2 }
    );

    if (el) observer.observe(el);
  }, []);

  return ref;
};

export default useFadeIn;