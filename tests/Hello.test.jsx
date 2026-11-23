import { screen, render } from "@testing-library/react";

import Hello from "../src/components/Hello";

describe("Hello", () => {
  it("Should render a h1 with the correct name", () => {
    render(<Hello name="Alice" />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Hello Alice!");
  });
});
