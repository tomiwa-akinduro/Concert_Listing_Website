import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
// Adds testing-library matchers (e.g. toBeInTheDocument) to Vitest's expect
import "@testing-library/jest-dom/vitest";

// Clear the DOM after each test
afterEach(() => {
  cleanup();
});
