import { describe, expect, test } from "vitest";
import { isSvgSrc } from "@/lib/image";

describe("isSvgSrc", () => {
  test.each([
    ["/posters/film-01.svg", true],
    ["/posters/film-01.SVG", true],
    ["/posters/film-01.svg?v=2", true],
    ["/posters/film-01.png", false],
    ["/posters/svg.png", false],
    ["/posters/film-01.png?format=.svg", false],
  ])("%s -> %s", (src, expected) => {
    expect(isSvgSrc(src)).toBe(expected);
  });
});
