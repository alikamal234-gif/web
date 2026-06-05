import { Metadata } from "next";
import { CourseDetail } from "@/components/courses/course-detail";

export const metadata: Metadata = {
  title: "Detail du cours - Global",
  description: "Informations detaillees sur le cours",
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  return <CourseDetail courseId={id} />;
}
