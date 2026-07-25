import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BlogPagination from "./BlogPagination";

describe("BlogPagination", () => {
  it("renders nothing when there is only one page", () => {
    const { container } = render(
      <BlogPagination page={1} totalPages={1} onPrev={jest.fn()} onNext={jest.fn()} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("disables Previous on the first page and Next on the last page", () => {
    render(<BlogPagination page={1} totalPages={3} onPrev={jest.fn()} onNext={jest.fn()} />);
    expect(screen.getByText("Previous")).toBeDisabled();
    expect(screen.getByText("Next")).not.toBeDisabled();

    render(<BlogPagination page={3} totalPages={3} onPrev={jest.fn()} onNext={jest.fn()} />);
    expect(screen.getAllByText("Next")[1]).toBeDisabled();
  });

  it("shows the current page and total", () => {
    render(<BlogPagination page={2} totalPages={5} onPrev={jest.fn()} onNext={jest.fn()} />);
    expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
  });

  it("calls onPrev/onNext when clicked", async () => {
    const onPrev = jest.fn();
    const onNext = jest.fn();
    render(<BlogPagination page={2} totalPages={3} onPrev={onPrev} onNext={onNext} />);

    // Installed @testing-library/user-event is v13, which doesn't have the
    // v14 userEvent.setup() API -- call it directly instead.
    await userEvent.click(screen.getByText("Previous"));
    await userEvent.click(screen.getByText("Next"));

    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
