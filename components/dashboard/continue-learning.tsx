"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, ChevronRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const courses = [
  {
    id: 1,
    title: "React Avance",
    category: "Developpement Web",
    progress: 65,
    currentLesson: "Hooks personnalises",
    totalLessons: 24,
    completedLessons: 16,
    thumbnail: null,
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    id: 2,
    title: "UI/UX Design",
    category: "Design",
    progress: 40,
    currentLesson: "Principes de composition",
    totalLessons: 18,
    completedLessons: 7,
    thumbnail: null,
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    id: 3,
    title: "TypeScript Fondamentaux",
    category: "Developpement Web",
    progress: 85,
    currentLesson: "Generiques avances",
    totalLessons: 20,
    completedLessons: 17,
    thumbnail: null,
    color: "from-cyan-500/20 to-teal-500/20",
  },
];

export function ContinueLearning() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Continuer l&apos;apprentissage</CardTitle>
          <CardDescription>Reprenez la ou vous vous etes arrete</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/courses" className="flex items-center gap-1">
            Voir tout
            <ChevronRight className="size-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-4">
        {courses.map((course) => (
          <Link
            key={course.id}
            href={`/dashboard/courses/${course.id}/learn`}
            className="group relative flex gap-4 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-accent/50"
          >
            {/* Thumbnail */}
            <div
              className={`relative flex size-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${course.color}`}
            >
              <Play className="size-6 text-foreground/80 transition-transform group-hover:scale-110" />
            </div>

            {/* Content */}
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-medium leading-none">{course.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {course.category}
                    </p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    {course.completedLessons}/{course.totalLessons}
                  </Badge>
                </div>
                <p className="mt-2 truncate text-sm text-muted-foreground">
                  En cours: {course.currentLesson}
                </p>
              </div>
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Progression</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="mt-1 h-1.5" />
              </div>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
