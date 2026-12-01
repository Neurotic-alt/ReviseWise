import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  INTRO_STEPS,
  RESTART_INTRO_EVENT,
  hasSeenIntro,
  markIntroSeen,
  restartIntro,
} from "@/lib/intro";

describe("Intro guide", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("explains the five main pages, in sidebar order", () => {
    expect(INTRO_STEPS.map((s) => s.id)).toEqual([
      "dashboard",
      "companion",
      "quiz",
      "planner",
      "progress",
    ]);
  });

  it("highlights one sidebar entry per step and never the settings entry", () => {
    expect(INTRO_STEPS.map((s) => s.tour)).toEqual([
      "dashboard",
      "companion",
      "quiz",
      "planner",
      "progress",
    ]);
  });

  it("shows to a first-time student and never again once seen", () => {
    expect(hasSeenIntro()).toBe(false);
    markIntroSeen();
    expect(hasSeenIntro()).toBe(true);
  });

  it("restart clears the flag and asks the mounted guide to reopen", () => {
    markIntroSeen();
    const fired = vi.fn();
    window.addEventListener(RESTART_INTRO_EVENT, fired);
    restartIntro();
    window.removeEventListener(RESTART_INTRO_EVENT, fired);
    expect(fired).toHaveBeenCalledTimes(1);
    expect(hasSeenIntro()).toBe(false);
  });
});
