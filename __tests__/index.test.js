const { execSync } = require("child_process");
const fs = require("fs");

const reconstructedFilename = "reconstructed.js";

const numberToSymbol = (numbers) => {
  let solution = fs.readFileSync("./index.js", "utf-8");

  solution = solution.replace(
    /(let|var) numbers .*/,
    // to handle undefined or null, it should not be quoted
    `$1 numbers = "${numbers}"`
  );
  fs.writeFileSync(reconstructedFilename, solution);

  return String(execSync(`node ${reconstructedFilename}`));
};

afterAll(() => {
  if (fs.existsSync(reconstructedFilename)) {
    fs.unlinkSync(reconstructedFilename);
  }
});

describe("numberToSymbol", () => {
  it("Should be able to solve the problem (100)", () => {
    const expected1 = `###\n@@$\n#\n@@@@$`;
    const expected2 = "#\n@@\n###$\n@@@@$";
    const expected3 = "@@\n#\n@@@@$\n###$";
    const expected4 = "Input bukanlah angka";
    const expected5 = "#\n@@\n###$\n@@@@$\n#####$";
    const expected6 = "@@\n#\n###\n@@@@$\n#$\n#";

    expect(numberToSymbol("3214")).toMatch(expected1);
    expect(numberToSymbol("1234")).toMatch(expected2);
    expect(numberToSymbol("2143")).toMatch(expected3);
    expect(numberToSymbol("hacktiv")).toMatch(expected4);
    expect(numberToSymbol("12345")).toMatch(expected5);
    expect(numberToSymbol("213411")).toMatch(expected6);
  });
});
