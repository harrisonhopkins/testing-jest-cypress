import { render, screen } from "@testing-library/react";
import Button from "./Button";
test("renders label", () => {
  render(<Button label="Click" />);
  expect(screen.getByText("Click")).toBeInTheDocument();
});
