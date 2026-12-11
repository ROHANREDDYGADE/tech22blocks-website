/**
 * Smoothly scrolls to a sticky `.hp-sc` stacking card using its static flow
 * offset inside the `<ol>` list so clicking earlier tabs still un-sticks back up.
 */
export function scrollToStackCard(cards: (HTMLLIElement | null)[], idx: number): void {
  const target = cards[idx];
  const listEl = target?.parentElement;
  if (!target || !listEl) return;

  const isMobileOrTablet = window.innerWidth < 1024;
  const gap = isMobileOrTablet ? 18 : 28;
  const topOffset = isMobileOrTablet ? 132 : 100;

  let offsetInsideList = 0;
  for (let i = 0; i < idx; i++) {
    const prev = cards[i];
    if (prev) offsetInsideList += prev.offsetHeight + gap;
  }

  const listTop = listEl.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, listTop + offsetInsideList - topOffset),
    behavior: 'smooth',
  });
}
