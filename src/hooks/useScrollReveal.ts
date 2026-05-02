import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const observedElements = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }
    );

    const observeElement = (el: Element) => {
      if (observedElements.has(el)) return;
      observedElements.add(el);
      observer.observe(el);
    };

    const observeAllRevealElements = (root: ParentNode) => {
      root.querySelectorAll('.scroll-reveal').forEach(observeElement);
    };

    observeAllRevealElements(document);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.classList.contains('scroll-reveal')) {
            observeElement(node);
          }
          observeAllRevealElements(node);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}
