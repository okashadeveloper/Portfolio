import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const projectsAnimation = (projectsRef) => {
  const projectCards = projectsRef.current.querySelectorAll(".project-card");

  gsap.from(projectCards, {
    scrollTrigger: {
      trigger: projectsRef.current,
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.3,
  });
};
