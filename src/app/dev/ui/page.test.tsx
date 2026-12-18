import { render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import UiGallery from "@/app/dev/ui/page";

afterEach(() => vi.unstubAllEnvs());

test("gallery shows colors and type styles in development", () => {
  vi.stubEnv("NODE_ENV", "development");
  render(<UiGallery />);
  expect(screen.getByRole("heading", { name: "Color swatches" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Type styles" })).toBeInTheDocument();
});

test("gallery is not found outside development", () => {
  vi.stubEnv("NODE_ENV", "production");
  expect(() => render(<UiGallery />)).toThrow();
});
