import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import SearchPage from "./SearchPage";

function renderAt(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/" element={<p>Головна</p>} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </MemoryRouter>
  );
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("SearchPage", () => {
  it.each(["/search", "/search?q="])(
    "shows an empty state instead of an endless loader for %s",
    (url) => {
      renderAt(url);
      expect(screen.queryByText("Набираємо ваш запит...")).toBeNull();
      expect(screen.getByText(/Запит не вказано/)).toBeTruthy();
      expect(
        screen.getByRole("link", { name: "Створити посилання" }).getAttribute("href")
      ).toBe("/");
    }
  );

  it("types the query and then shows the GPT link", () => {
    vi.useFakeTimers();
    renderAt("/search?q=" + encodeURIComponent("київ"));
    expect(screen.getByText("Набираємо ваш запит...")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.queryByText("Набираємо ваш запит...")).toBeNull();
    const link = screen.getByRole("link", { name: "Відкрити в Wiki-Аналізаторі" });
    expect(link.getAttribute("href")).toContain("?q=" + encodeURIComponent("київ"));
  });
});
