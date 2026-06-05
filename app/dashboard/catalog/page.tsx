import { Metadata } from "next";
import { CourseCatalog } from "@/components/catalog/course-catalog";

export const metadata: Metadata = {
  title: "Catalogue des cours - Global",
  description: "Decouvrez tous nos cours disponibles",
};

export default function CatalogPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">
          Catalogue des cours
        </h1>
        <p className="text-muted-foreground">
          Explorez notre bibliotheque de cours et commencez a apprendre.
        </p>
      </div>

      <CourseCatalog />
    </div>
  );
}
