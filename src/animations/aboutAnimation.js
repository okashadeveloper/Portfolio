import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const aboutAnimation = (aboutRef) => {
  const text = aboutRef.current.querySelector(".about-text");
  const image = aboutRef.current.querySelector(".about-image");

  gsap.from(text, {
    scrollTrigger: {
      trigger: aboutRef.current,
      start: "top 80%",
      toggleActions: "play none none none",
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  gsap.from(image, {
    scrollTrigger: {
      trigger: aboutRef.current,
      start: "top 80%",
      toggleActions: "play none none none",
    },
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
};
