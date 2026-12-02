import { SUBJECTS } from "@/lib/data/subjects";
import type { SubjectId } from "@/lib/data/types";

/** What "Practice this topic" prefills in Quiz Studio. */
export interface PracticeTarget {
  subject?: SubjectId;
  customSubject?: string;
  /** Built-in topic id, when the topic is one of the subject's own. */
  topic?: string;
  /** Typed topic name, when it isn't a built-in one. */
  customTopic?: string;
  /** Name shown to the student. */
  label: string;
}

/** Common study topics recognised in a question or answer (no extra AI call). */
const KEYWORDS: { re: RegExp; subject: SubjectId; name: string }[] = [
  { re: /quadratic/i, subject: "maths", name: "Quadratic equations" },
  { re: /pythagora/i, subject: "maths", name: "Pythagoras' theorem" },
  { re: /trigonometr|\bsin\s*\(|\bcos\s*\(|\btan\s*\(/i, subject: "maths", name: "Trigonometry" },
  { re: /differentiat|derivative/i, subject: "maths", name: "Differentiation" },
  { re: /integrat(e|ion)\b/i, subject: "maths", name: "Integration" },
  { re: /simultaneous equations/i, subject: "maths", name: "Simultaneous equations" },
  { re: /probability/i, subject: "maths", name: "Probability" },
  { re: /photosynthesis/i, subject: "biology", name: "Photosynthesis" },
  { re: /mitosis|meiosis/i, subject: "biology", name: "Cell division" },
  { re: /newton'?s (first|second|third)? ?laws?/i, subject: "physics", name: "Newton's laws" },
  { re: /ohm'?s law/i, subject: "physics", name: "Ohm's law" },
  { re: /periodic table/i, subject: "chemistry", name: "Periodic table" },
  { re: /chemical bond|covalent|ionic bond/i, subject: "chemistry", name: "Chemical bonding" },
];

export function practiceTopicFor(m: {
  subjectId?: SubjectId | undefined;
  subjectLabel?: string | undefined;
  topicLabel?: string | undefined;
  question?: string | undefined;
  text: string;
}): PracticeTarget | null {
  const subject = m.subjectId ? SUBJECTS.find((s) => s.id === m.subjectId) : undefined;
  const base = subject ? { subject: subject.id } : m.subjectLabel ? { customSubject: m.subjectLabel } : null;

  // 1. Keywords in what the student asked, then in the answer.
  for (const src of [m.question ?? "", m.text]) {
    const hit = KEYWORDS.find((k) => k.re.test(src));
    if (hit) {
      if (m.subjectLabel && !subject) return { customSubject: m.subjectLabel, customTopic: hit.name, label: hit.name };
      return { subject: hit.subject, customTopic: hit.name, label: hit.name };
    }
  }
  // 2. The topic the student picked or typed.
  if (base && m.topicLabel) {
    const builtIn = subject?.topics.find((t) => t.name === m.topicLabel);
    return builtIn ? { ...base, topic: builtIn.id, label: builtIn.name } : { ...base, customTopic: m.topicLabel, label: m.topicLabel };
  }
  // 3. A built-in topic named in the question.
  for (const s of SUBJECTS) {
    const t = s.topics.find((t) => new RegExp(`\\b${t.name.split(" ")[0]}\\b`, "i").test(m.question ?? ""));
    if (t && (!subject || subject.id === s.id)) return { subject: s.id, topic: t.id, label: t.name };
  }
  return null;
}
