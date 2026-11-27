import { render, screen } from "@testing-library/react"
import Gig from "../src/components/Gig"

test("renders with the correct title ", () => {
  // Setup - rendering the component on the page
  render(<Gig name="Nemzzz"/>);

  // Assert
  expect(screen.getByRole("heading")).toHaveTextContent("Nemzzz");
});