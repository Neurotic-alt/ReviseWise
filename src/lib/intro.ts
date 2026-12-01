/**
 * Intro guide rules: what the tour says, and the one flag that decides whether
 * a student has already seen it. Kept free of React so the rules can be tested.
 */

export interface IntroStep {
  id: string;
  title: string;
  body: string;
  /** Sidebar entry highlighted during this step (matches its data-tour value). */
  tour: string;
}

export const INTRO_STEPS: IntroStep[] = [
  {
    id: "dashboard",
    tour: "dashboard",
    title: "Dashboard",
    body: "Your day at a glance: today's tasks, three achievable missions, the topics that need more practice and what is due for revision.",
  },
  {
    id: "companion",
    tour: "companion",
    title: "AI Companion",
    body: "Ask anything in your own words. Choose how deep the answer goes — quick answer, detailed, teach me or exam preparation — and attach your own notes or a photo of the page.",
  },
  {
    id: "quiz",
    tour: "quiz",
    title: "Quiz Studio",
    body: "Turn any topic into a quiz of 5 to 30 questions. Every question shows a step-by-step solution as soon as you answer it.",
  },
  {
    id: "planner",
    tour: "planner",
    title: "Revision Planner",
    body: "Add your exam dates and Cognexa spreads your revision across the days you have left, so nothing is left to the last week.",
  },
  {
    id: "progress",
    tour: "progress",
    title: "My Progress",
    body: "Accuracy by topic, marks per exam and what to revise next, worked out from the quizzes you have actually taken.",
  },
];

const SEEN_KEY = "cognexa-intro-seen";

/** Fired by restartIntro() so the mounted guide can reopen itself. */
export const RESTART_INTRO_EVENT = "cognexa:restart-intro";

/** True once the student has finished or skipped the tour. Safe on the server. */
export function hasSeenIntro(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true;
  }
}

export function markIntroSeen(): void {
  try {
    window.localStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* storage blocked — the tour simply shows again next visit */
  }
}

/** Clears the flag and asks the app to reopen the tour. */
export function restartIntro(): void {
  try {
    window.localStorage.removeItem(SEEN_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(RESTART_INTRO_EVENT));
}
