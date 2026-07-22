export function scrollExpandedCardIntoView(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const pageTop = window.scrollY + rect.top;
  const comfortableMargin = 20;
  const targetTop = rect.height + comfortableMargin * 2 <= viewportHeight
    ? pageTop - (viewportHeight - rect.height) / 2
    : pageTop - comfortableMargin;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewportHeight);

  window.scrollTo({
    top: Math.min(maxScroll, Math.max(0, targetTop)),
    behavior: "smooth",
  });
}
