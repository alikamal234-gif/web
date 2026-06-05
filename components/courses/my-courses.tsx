"use client";

import Link from "next/link";
import { Play, Clock, BookOpen, CheckCircle2, MoreHorizontal } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const enrolledCourses = [
  {
    id: 1,
    title: "React Avance",
    category: "Developpement Web",
    progress: 65,
    currentLesson: "Hooks personnalises",
    totalLessons: 24,
    completedLessons: 16,
    lastAccessed: "Il y a 2 heures",
    color: "from-blue-500/20 to-indigo-500/20",
    status: "in-progress",
  },
  {
    id: 2,
    title: "UI/UX Design",
    category: "Design",
    progress: 40,
    currentLesson: "Principes de composition",
    totalLessons: 18,
    completedLessons: 7,
    lastAccessed: "Il y a 1 jour",
    color: "from-pink-500/20 to-rose-500/20",
    status: "in-progress",
  },
  {
    id: 3,
    title: "TypeScript Fondamentaux",
    category: "Developpement Web",
    progress: 85,
    currentLesson: "Generiques avances",
    totalLessons: 20,
    completedLessons: 17,
    lastAccessed: "Il y a 3 jours",
    color: "from-cyan-500/20 to-teal-500/20",
    status: "in-progress",
  },
];

const completedCourses = [
  {
    id: 10,
    title: "JavaScript Moderne",
    category: "Developpement Web",
    progress: 100,
    totalLessons: 30,
    completedLessons: 30,
    completedDate: "15 Nov 2024",
    certificate: true,
    color: "from-yellow-500/20 to-orange-500/20",
    status: "completed",
  },
  {
    id: 11,
    title: "HTML & CSS Avance",
    category: "Developpement Web",
    progress: 100,
    totalLessons: 22,
    completedLessons: 22,
    completedDate: "2 Oct 2024",
    certificate: true,
    color: "from-emerald-500/20 to-green-500/20",
    status: "completed",
  },
];

export function MyCourses() {
  return (
    <Tabs defaultValue="in-progress" className="w-full">
      <TabsList>
        <TabsTrigger value="in-progress">
          En cours ({enrolledCourses.length})
        </TabsTrigger>
        <TabsTrigger value="completed">
          Termines ({completedCourses.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="in-progress" className="mt-6">
        <div className="grid gap-4">
          {enrolledCourses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {/* Thumbnail */}
                <div
                  className={`relative h-32 sm:h-auto sm:w-48 shrink-0 bg-gradient-to-br ${course.color} flex items-center justify-center`}
                >
                  <BookOpen className="size-10 text-foreground/30" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-xs">
                          {course.category}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        En cours: {course.currentLesson}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="shrink-0">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/courses/${course.id}`}>
                              Voir les details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>Telecharger le certificat</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Se desinscrire
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="mt-4 flex-1">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progression</span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>{course.completedLessons}/{course.totalLessons} lecons</span>
                      <span>{course.lastAccessed}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <Button asChild className="flex-1 sm:flex-none">
                      <Link href={`/dashboard/courses/${course.id}/learn`}>
                        <Play className="mr-2 size-4" />
                        Continuer
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {enrolledCourses.length === 0 && (
          <Card className="p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <BookOpen className="size-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-medium">Aucun cours en cours</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Explorez notre catalogue pour commencer a apprendre.
              </p>
              <Button asChild className="mt-4">
                <Link href="/dashboard/catalog">Decouvrir les cours</Link>
              </Button>
            </div>
          </Card>
        )}
      </TabsContent>

      <TabsContent value="completed" className="mt-6">
        <div className="grid gap-4">
          {completedCourses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {/* Thumbnail */}
                <div
                  className={`relative h-32 sm:h-auto sm:w-48 shrink-0 bg-gradient-to-br ${course.color} flex items-center justify-center`}
                >
                  <CheckCircle2 className="size-10 text-chart-2/50" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-xs">
                          {course.category}
                        </Badge>
                        <Badge variant="outline" className="text-xs text-chart-2 border-chart-2">
                          Termine
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Complete le {course.completedDate}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="shrink-0">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/courses/${course.id}`}>
                              Revoir le cours
                            </Link>
                          </DropdownMenuItem>
                          {course.certificate && (
                            <DropdownMenuItem>Telecharger le certificat</DropdownMenuItem>
                          )}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="mt-4 flex-1">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Complete</span>
                      <span className="font-medium text-chart-2">100%</span>
                    </div>
                    <Progress value={100} className="h-2 [&>div]:bg-chart-2" />
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>{course.totalLessons} lecons terminees</span>
                      {course.certificate && (
                        <span className="text-chart-2">Certificat disponible</span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <Button variant="outline" asChild className="flex-1 sm:flex-none">
                      <Link href={`/dashboard/courses/${course.id}`}>
                        Revoir le cours
                      </Link>
                    </Button>
                    {course.certificate && (
                      <Button variant="secondary" className="flex-1 sm:flex-none">
                        Certificat
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {completedCourses.length === 0 && (
          <Card className="p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-medium">Aucun cours termine</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Continuez a apprendre pour obtenir vos premiers certificats.
              </p>
            </div>
          </Card>
        )}
      </TabsContent>
    </Tabs>
  );
}
