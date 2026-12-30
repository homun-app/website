/**
 * Starts the scenes of the Totum cards. With a mouse: while it is over a card, and the phone
 * leans towards it. Without one: each time a card comes into view. Without JavaScript the
 * cards are still pictures.
 */
export function playTotumUses() {
  const cards = document.querySelectorAll<HTMLElement>("[data-totum-use]");
  const play = (card: HTMLElement, on: boolean) => card.toggleAttribute("data-play", on);

  if (!matchMedia("(hover: hover)").matches) {
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.7) play(entry.target.parentElement!, true);
        else if (!entry.isIntersecting) play(entry.target.parentElement!, false);
      }
    }, { threshold: [0, 0.7] });
    // The picture, not the card: a card with its text can be taller than a small screen.
    for (const card of cards) {
      const stage = card.querySelector(".tu-stage");
      if (stage) seen.observe(stage);
    }
    return;
  }

  for (const card of cards) {
    card.addEventListener("pointerenter", () => play(card, true));
    card.addEventListener("pointerleave", () => {
      play(card, false);
      card.style.removeProperty("--x");
      card.style.removeProperty("--y");
    });
    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
      card.style.setProperty("--y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    });
  }
}
