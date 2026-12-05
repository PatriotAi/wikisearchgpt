import { afterEach, describe, expect, it, vi } from "vitest";
import { COPY_FAILED_MESSAGE, copyWithToast } from "./toast";

function setClipboard(value) {
  Object.defineProperty(navigator, "clipboard", { value, configurable: true });
}

function toasts() {
  return [...document.querySelectorAll(".toast")];
}

afterEach(() => {
  toasts().forEach((t) => t.remove());
  vi.restoreAllMocks();
});

describe("copyWithToast", () => {
  it("shows the success message when copying works", async () => {
    setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) });
    await expect(copyWithToast("x", "Скопійовано")).resolves.toBe(true);
    expect(toasts().map((t) => t.innerText)).toEqual(["Скопійовано"]);
  });

  it("shows an error message when the clipboard rejects", async () => {
    setClipboard({ writeText: vi.fn().mockRejectedValue(new Error("denied")) });
    await expect(copyWithToast("x", "Скопійовано")).resolves.toBe(false);
    const [toast] = toasts();
    expect(toast.innerText).toBe(COPY_FAILED_MESSAGE);
    expect(toast.classList.contains("toast-error")).toBe(true);
    expect(toast.getAttribute("role")).toBe("alert");
  });

  it("shows an error message when the clipboard API is missing", async () => {
    setClipboard(undefined);
    await expect(copyWithToast("x", "Скопійовано")).resolves.toBe(false);
    expect(toasts().map((t) => t.innerText)).toEqual([COPY_FAILED_MESSAGE]);
  });
});
