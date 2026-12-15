import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BuiltTable } from "@/components/BuiltTable";
import type { BuiltItem } from "@/lib/site";

const rows: BuiltItem[] = [
  { id: "b", project: "Bidding platform", company: "CGI", stack: "React", result: "About 90% less effort", metric: 90 },
  { id: "a", project: "Admin tables", company: "MSG", stack: "MUI", result: "Reusable", metric: null },
  { id: "t", project: "Timesheets", company: "CGI", stack: "Node.js", result: "About 80% less effort", metric: 80 },
] as unknown as BuiltItem[];

const projectOrder = () =>
  screen
    .getAllByRole("rowheader")
    .map((cell) => cell.textContent);

describe("<BuiltTable />", () => {
  it("renders every row with its project as the row header", () => {
    render(<BuiltTable rows={rows} />);
    expect(screen.getByRole("table", { name: /things i've built/i })).toBeInTheDocument();
    expect(projectOrder()).toEqual(["Bidding platform", "Admin tables", "Timesheets"]);
  });

  it("sorts by a column on click and flips on the second click", async () => {
    const user = userEvent.setup();
    render(<BuiltTable rows={rows} />);
    const header = screen.getByRole("columnheader", { name: /project/i });
    expect(header).toHaveAttribute("aria-sort", "none");

    await user.click(within(header).getByRole("button"));
    expect(header).toHaveAttribute("aria-sort", "ascending");
    expect(projectOrder()).toEqual(["Admin tables", "Bidding platform", "Timesheets"]);

    await user.click(within(header).getByRole("button"));
    expect(header).toHaveAttribute("aria-sort", "descending");
    expect(projectOrder()).toEqual(["Timesheets", "Bidding platform", "Admin tables"]);
  });

  it("sorts Result by measured impact, largest first, unmeasured last", async () => {
    const user = userEvent.setup();
    render(<BuiltTable rows={rows} />);
    await user.click(screen.getByRole("button", { name: /result/i }));
    expect(projectOrder()).toEqual(["Bidding platform", "Timesheets", "Admin tables"]);
    expect(screen.getByText("Sorted by Result, largest measured impact first.")).toBeInTheDocument();
  });

  it("is keyboard operable", async () => {
    const user = userEvent.setup();
    render(<BuiltTable rows={rows} />);
    await user.tab();
    expect(screen.getByRole("button", { name: /project/i })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("columnheader", { name: /project/i })).toHaveAttribute("aria-sort", "ascending");
  });
});
