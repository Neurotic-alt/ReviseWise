import { describe, expect, it } from "vitest";
import { practiceTopicFor } from "@/lib/practice-topic";

describe("practiceTopicFor", () => {
  it("recognises quadratic equations from the question", () => {
    expect(practiceTopicFor({ question: "How do I solve x^2 + 5x + 6 = 0 using the quadratic formula?", text: "..." }))
      .toEqual({ subject: "maths", customTopic: "Quadratic equations", label: "Quadratic equations" });
  });
  it("uses the picked built-in topic", () => {
    expect(practiceTopicFor({ subjectId: "physics", topicLabel: "Electricity", question: "help", text: "ok" }))
      .toEqual({ subject: "physics", topic: "electricity", label: "Electricity" });
  });
  it("returns null when no topic is identifiable", () => {
    expect(practiceTopicFor({ subjectId: "maths", question: "hello", text: "Hi! What shall we study?" })).toBeNull();
  });
});
