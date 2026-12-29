import '@testing-library/jest-dom/vitest';

// jsdom has no layout, so an observer that never reports a size is what a real one would do here.
class NeverResizingObserver implements ResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

if (typeof window !== 'undefined') {
  window.ResizeObserver ??= NeverResizingObserver;

  // jsdom loads no fonts, so they are always "ready".
  if (!('fonts' in document)) Object.defineProperty(document, 'fonts', { value: { ready: Promise.resolve() } });
}
