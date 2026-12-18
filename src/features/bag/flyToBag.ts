import gsap from "gsap";
import { motion } from "@/features/scene/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const WIDTH = 320;
const HEIGHT = 240;

/** Uma cópia do tênis voa do centro da cena até o botão da sacola que estiver visível. */
export function flyToBag(src: string) {
  const button = [...document.querySelectorAll<HTMLElement>("[data-bag-button]")].find(
    (node) => node.getClientRects().length > 0,
  );
  if (!button || prefersReducedMotion()) return;

  const image = new Image(WIDTH, HEIGHT);
  image.src = src;
  image.alt = "";
  image.style.cssText = "position:fixed;top:0;left:0;z-index:40;max-width:none;pointer-events:none";
  document.body.append(image);

  const to = button.getBoundingClientRect();
  gsap.killTweensOf(button);
  gsap
    .timeline({ onComplete: () => image.remove() })
    .set(image, { x: motion.screenX - WIDTH / 2, y: motion.screenY - HEIGHT / 2 })
    .to(image, { x: to.left + to.width / 2 - WIDTH / 2, duration: 0.65, ease: "power2.in" }, 0)
    .to(image, { y: to.top + to.height / 2 - HEIGHT / 2, duration: 0.65, ease: "power2.out" }, 0)
    .to(image, { scale: 0.12, rotate: 25, duration: 0.65, ease: "power2.in" }, 0)
    .set(image, { autoAlpha: 0 })
    .fromTo(button, { scale: 1.14 }, { scale: 1, duration: 0.35, ease: "power3.out" });
}
