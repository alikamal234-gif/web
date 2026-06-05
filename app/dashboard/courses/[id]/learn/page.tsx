import { Metadata } from "next";
import { LearningInterface } from "@/components/courses/learning-interface";

export const metadata: Metadata = {
  title: "Apprentissage - Global",
  description: "Interface d'apprentissage video",
};

export default async function LearnPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lesson?: string }>;
}) {
  const { id } = await params;
  const { lesson } = await searchParams;

  return <LearningInterface courseId={id} lessonId={lesson} />;
}
