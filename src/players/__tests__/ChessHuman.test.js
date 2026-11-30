import { afterEach, expect, test, vi } from "vitest";

import ChessHuman from "../ChessHuman";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("black can type an uppercase promotion choice", () => {
  const prompt = vi.fn().mockReturnValue("Q");
  vi.stubGlobal("prompt", prompt);

  const choice = new ChessHuman().choosePromotion("a2", "a1", ["r", "n", "b", "q"]);

  expect(choice).toEqual({ source: "a2", target: "a1", promotion: "q" });
  expect(prompt).toHaveBeenCalledTimes(1);
  expect(prompt.mock.calls[0][0]).toContain("R, N, B, Q");
});

test("asks again after an invalid choice, and cancel gives nothing", () => {
  const prompt = vi.fn().mockReturnValueOnce("x").mockReturnValueOnce(null);
  vi.stubGlobal("prompt", prompt);

  const choice = new ChessHuman().choosePromotion("a7", "a8", ["R", "N", "B", "Q"]);

  expect(choice).toBeNull();
  expect(prompt).toHaveBeenCalledTimes(2);
});
