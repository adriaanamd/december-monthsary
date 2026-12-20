import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "scrollTo", { configurable: true, value: () => {} });
Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: () => {} });

if (typeof HTMLDialogElement !== "undefined") {
  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.setAttribute("open", "");
    };
  }
  if (!HTMLDialogElement.prototype.close) {
    HTMLDialogElement.prototype.close = function close() {
      this.removeAttribute("open");
    };
  }
}
