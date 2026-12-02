import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("axios", () => ({
  create: () => ({
    get: () => Promise.resolve({ data: [] }),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  })
}));

test("renders the student register and its empty state", async () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "Student register" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Add student" })).toBeInTheDocument();
  expect(await screen.findByText("No students yet. Add the first record above.")).toBeInTheDocument();
});
