import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import "jest-styled-components";
import Table from "./Table";

describe("Table Component", () => {
  it("is visible", () => {
    render(
      <Table>
        <tbody>
          <tr>
            <td>Test</td>
          </tr>
        </tbody>
      </Table>,
    );
    const tableElement = screen.getByRole("table");
    // @ts-ignore
    expect(tableElement).toBeVisible();
  });

  it("changes background color when disabled", () => {
    render(
      <Table disabled>
        <tbody>
          <tr>
            <td>Test</td>
          </tr>
        </tbody>
      </Table>,
    );
    const tableElement = screen.getByRole("table");
    // @ts-ignore
    expect(tableElement).toHaveStyleRule("background-color", "#cccccc");
  });
});
