import {
  AudioLines,
  BookOpen,
  Database,
  Network,
  ScanSearch,
  Workflow,
} from "lucide-react";

export const labSource =
  "https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/a8fefd27d217f48a1d83a0aa07f387474da63d9b/";
export const testURL = "https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/main/lab.test.js#L54-L79";
export const demos = [
  {
    id: "knowledge",
    name: "AI knowledge base",
    short: "AI search",
    icon: ScanSearch,
    seconds: 30,
  },
  {
    id: "agents",
    name: "AI agents",
    short: "Agents",
    icon: Workflow,
    seconds: 180,
  },
  {
    id: "database",
    name: "Database reliability",
    short: "Database",
    icon: Database,
    seconds: 190,
  },
  {
    id: "voice",
    name: "Voice & media",
    short: "Voice",
    icon: AudioLines,
    seconds: 200,
  },
  {
    id: "courses",
    name: "Learning platform",
    short: "Courses",
    icon: BookOpen,
    seconds: 130,
  },
  {
    id: "architecture",
    name: "System architecture",
    short: "Architecture",
    icon: Network,
    seconds: 5,
  },
] as const;

export function demoFor(hash: string) {
  return (
    demos.find((d) => d.id === hash) ??
    (hash === "source-lab"
      ? demos[0]
      : hash === "trace-heading"
        ? demos[2]
        : undefined)
  );
}
