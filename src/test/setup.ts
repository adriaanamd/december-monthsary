import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "scrollTo", { configurable: true, value: () => {} });
Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: () => {} });
