import { Metadata } from "next";
import { QuizInterface } from "@/components/courses/quiz-interface";

export const metadata: Metadata = {
  title: "Quiz - Global",
  description: "Testez vos connaissances",
};

export default async function QuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ quiz?: string }>;
}) {
  const { id } = await params;
  const { quiz } = await searchParams;

  return <QuizInterface courseId={id} quizId={quiz || "1"} />;
}
