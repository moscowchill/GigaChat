import { describe, expect, it } from "vitest";
import { githubRawUrl } from "./github-raw.js";

describe("githubRawUrl", () => {
  it("maps a file page to its raw text", () => {
    expect(
      githubRawUrl(
        "https://github.com/DigitalGuards/QuantaSwap/blob/dev/contracts/hyperion/OrderRegistry.hyp",
      ),
    ).toBe(
      "https://raw.githubusercontent.com/DigitalGuards/QuantaSwap/dev/contracts/hyperion/OrderRegistry.hyp",
    );
  });

  it("drops line anchors and query strings", () => {
    expect(
      githubRawUrl("https://github.com/o/r/blob/main/a/b.ts?plain=1#L113"),
    ).toBe("https://raw.githubusercontent.com/o/r/main/a/b.ts");
  });

  it("leaves other GitHub pages alone", () => {
    expect(githubRawUrl("https://github.com/o/r")).toBeNull();
    expect(githubRawUrl("https://github.com/o/r/tree/main/src")).toBeNull();
    expect(githubRawUrl("https://github.com/o/r/pull/12")).toBeNull();
    expect(githubRawUrl("https://github.com/o/r/blob/main")).toBeNull();
  });

  it("leaves other hosts alone", () => {
    expect(githubRawUrl("https://gitlab.com/o/r/blob/main/a.ts")).toBeNull();
    expect(
      githubRawUrl("https://evil.example/github.com/o/r/blob/main/a.ts"),
    ).toBeNull();
    expect(githubRawUrl("not a url")).toBeNull();
  });
});
