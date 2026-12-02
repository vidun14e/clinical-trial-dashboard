
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ParticipantTable from "./ParticipantTable";

describe("ParticipantTable", () => {
  it("displays participant data", () => {
    render(<ParticipantTable />);

    expect(screen.getByText("John Smith")).toBeInTheDocument();
  });


it("searches participants by name", () => {
  render(<ParticipantTable />);

  const searchInput = screen.getByPlaceholderText("Search by name or ID...");

  fireEvent.change(searchInput, {
    target: { value: "Sarah" },
  });

  expect(screen.getByText("Sarah Johnson")).toBeInTheDocument(); 
  expect(screen.queryByText("John Smith")).not.toBeInTheDocument();
});

});
