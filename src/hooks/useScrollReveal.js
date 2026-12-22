import { useEffect } from 'react';

export default function useScrollReveal(paused) {
  // Finish entry effects so a pause can never leave text faded or hidden.
  useEffect(() => {
    if (paused) document.querySelectorAll('.arrive').forEach(node => node.classList.remove('arrive'));
  }, [paused]);

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    // Pause the decorative layers outside the viewport, including newly filtered cards.
    const portfolio = document.querySelector('.portfolio');
    const seen = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle('offstage', !isIntersecting);
        if (isIntersecting && target.classList.contains('reveal') && !seen.has(target)) {
          seen.add(target);
          if (portfolio.dataset.paused !== 'true') target.classList.add('arrive');
        }
      }
    }, { rootMargin: '48px 0px' });
    const selector = '.reveal, .project, main > section, footer';
    const watch = node => {
      if (node.nodeType !== 1) return;
      if (node.matches(selector)) observer.observe(node);
      node.querySelectorAll(selector).forEach(child => observer.observe(child));
    };
    watch(portfolio);
    const gallery = new MutationObserver(records => {
      for (const record of records) {
        record.removedNodes.forEach(node => {
          if (node.nodeType === 1) observer.unobserve(node);
        });
        record.addedNodes.forEach(watch);
      }
    });
    gallery.observe(document.querySelector('#work-list'), { childList: true });
    return () => {
      observer.disconnect();
      gallery.disconnect();
    };
  }, []);
}
