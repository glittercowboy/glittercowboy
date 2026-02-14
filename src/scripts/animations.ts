import gsap from "gsap";

export function initHeroAnimations(): void {
  const nameEl = document.querySelector('[data-animate="name"]');
  const taglineEl = document.querySelector('[data-animate="tagline"]');
  const glowEl = document.querySelector('[data-animate="glow"]');

  if (!nameEl || !taglineEl) return;

  const chars = nameEl.querySelectorAll(".char");

  // Set initial states before animation starts
  gsap.set(chars, { y: 20 });
  gsap.set(taglineEl, { y: 10 });

  // Sequenced timeline: name → tagline
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(chars, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.04,
  });

  tl.to(
    taglineEl,
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    },
    "-=0.2"
  );

  // Ambient glow — independent infinite pulse
  if (glowEl) {
    gsap.set(glowEl, { opacity: 0.5 });
    gsap.to(glowEl, {
      scale: 1.1,
      opacity: 0.8,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }
}
