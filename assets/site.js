// Pause the autoplaying clips for visitors who prefer reduced motion.
(() => {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reduce || !reduce.matches) return;
  for (const v of document.querySelectorAll("video[autoplay]")) {
    v.removeAttribute("autoplay");
    v.pause();
    v.controls = true;
  }
})();
