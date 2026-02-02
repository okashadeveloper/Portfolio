import gsap from "gsap";

export const heroAnimation = (heroRef) => {
  const title = heroRef.current.querySelectorAll(".hero-title span");
  const subtitle = heroRef.current.querySelector(".hero-subtitle");
  const buttons = heroRef.current.querySelectorAll(".hero-btn");

  const tl = gsap.timeline();

  // Title line-by-line
  tl.from(title, {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.3,
  })
    // Subtitle fade + slide
    .from(subtitle, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.5")
    // Buttons pop in
    .from(buttons, {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: "back.out(1.7)",
      stagger: 0.2,
    }, "-=0.3");
};
