/**
 * Utility for creating scroll animations
 * Adds animation classes to elements when they enter the viewport
 */
export const setupScrollObserver = () => {
  // Check if IntersectionObserver is available
  if (!('IntersectionObserver' in window)) {
    // For browsers that don't support IntersectionObserver, just show all elements
    const animatedElements = document.querySelectorAll('.timeline-item, .tech-category, .learning-card');
    animatedElements.forEach(el => {
      if (el instanceof HTMLElement) {
        el.classList.add('animate');
      }
    });
    return;
  }

  // Create observer for timeline items
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 } // Trigger when 20% of the element is visible
  );

  // Observe all timeline items
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    timelineObserver.observe(item);
  });
};

export default setupScrollObserver;