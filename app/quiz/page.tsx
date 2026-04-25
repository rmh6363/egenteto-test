import { QuizFlow } from "./QuizFlow";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "퀴즈",
  description: "EgenTeto Test — 에겐 vs 테토 성향 문항",
};

export default function QuizPage() {
  return <QuizFlow />;
}
