import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const servicesAnimation = (servicesRef) => {
  const cards = servicesRef.current.querySelectorAll(".service-card");

  gsap.from(cards, {
    scrollTrigger: {
      trigger: servicesRef.current,
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.2,
  });
};
