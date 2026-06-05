import { Metadata } from "next";
import { MyCourses } from "@/components/courses/my-courses";

export const metadata: Metadata = {
  title: "Mes cours - Global",
  description: "Vos cours en cours d'apprentissage",
};

export default function MyCoursesPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">
          Mes cours
        </h1>
        <p className="text-muted-foreground">
          Suivez votre progression et continuez a apprendre.
        </p>
      </div>

      <MyCourses />
    </div>
  );
}
