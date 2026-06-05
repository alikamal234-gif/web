"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Users,
  Star,
  Play,
  CheckCircle2,
  Lock,
  FileText,
  HelpCircle,
  ChevronDown,
  Share2,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

// Mock course data
const getCourse = (id: string) => ({
  id: parseInt(id),
  title: "React Avance",
  description:
    "Maitrisez les concepts avances de React: hooks personnalises, context API, performance, patterns de composition et bien plus encore. Ce cours vous permettra de devenir un expert React.",
  category: "Developpement Web",
  level: "Avance",
  duration: "12h",
  lessons: 24,
  students: 1250,
  rating: 4.8,
  reviews: 342,
  instructor: {
    name: "Jean Martin",
    avatar: null,
    bio: "Developpeur senior avec 10+ ans d'experience",
    students: 15000,
    courses: 12,
  },
  price: 49,
  enrolled: true,
  progress: 65,
  color: "from-blue-500/20 to-indigo-500/20",
  tags: ["React", "JavaScript", "Frontend", "Hooks"],
  whatYouWillLearn: [
    "Creer des hooks personnalises reutilisables",
    "Optimiser les performances de vos applications",
    "Maitriser le Context API et la gestion d'etat",
    "Implementer des patterns de composition avances",
    "Tester vos composants avec React Testing Library",
    "Deployer une application React en production",
  ],
  requirements: [
    "Connaissances de base en JavaScript",
    "Experience avec React (composants, props, state)",
    "Un ordinateur avec Node.js installe",
  ],
  sections: [
    {
      id: 1,
      title: "Introduction aux Hooks avances",
      lessons: [
        { id: 1, title: "Bienvenue dans le cours", duration: "5:00", type: "video", completed: true, locked: false },
        { id: 2, title: "Configuration de l'environnement", duration: "10:00", type: "video", completed: true, locked: false },
        { id: 3, title: "Rappel sur les hooks de base", duration: "15:00", type: "video", completed: true, locked: false },
        { id: 4, title: "Quiz: Les bases des hooks", duration: "10 questions", type: "quiz", completed: true, locked: false },
      ],
    },
    {
      id: 2,
      title: "Hooks personnalises",
      lessons: [
        { id: 5, title: "Creer votre premier hook", duration: "20:00", type: "video", completed: true, locked: false },
        { id: 6, title: "useLocalStorage hook", duration: "15:00", type: "video", completed: true, locked: false },
        { id: 7, title: "useFetch hook", duration: "25:00", type: "video", completed: false, locked: false },
        { id: 8, title: "Exercice pratique", duration: "30:00", type: "exercise", completed: false, locked: false },
        { id: 9, title: "Quiz: Hooks personnalises", duration: "15 questions", type: "quiz", completed: false, locked: false },
      ],
    },
    {
      id: 3,
      title: "Context API et gestion d'etat",
      lessons: [
        { id: 10, title: "Introduction au Context API", duration: "15:00", type: "video", completed: false, locked: false },
        { id: 11, title: "Creer un provider personnalise", duration: "20:00", type: "video", completed: false, locked: false },
        { id: 12, title: "Optimiser le Context", duration: "18:00", type: "video", completed: false, locked: true },
        { id: 13, title: "useReducer avance", duration: "22:00", type: "video", completed: false, locked: true },
      ],
    },
    {
      id: 4,
      title: "Performance et optimisation",
      lessons: [
        { id: 14, title: "React.memo et useMemo", duration: "20:00", type: "video", completed: false, locked: true },
        { id: 15, title: "useCallback en profondeur", duration: "15:00", type: "video", completed: false, locked: true },
        { id: 16, title: "React DevTools Profiler", duration: "18:00", type: "video", completed: false, locked: true },
        { id: 17, title: "Lazy loading et Suspense", duration: "25:00", type: "video", completed: false, locked: true },
        { id: 18, title: "Quiz final", duration: "20 questions", type: "quiz", completed: false, locked: true },
      ],
    },
  ],
});

export function CourseDetail({ courseId }: { courseId: string }) {
  const course = getCourse(courseId);
  const completedLessons = course.sections.flatMap((s) => s.lessons).filter((l) => l.completed).length;
  const totalLessons = course.sections.flatMap((s) => s.lessons).length;

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className={`bg-gradient-to-br ${course.color} border-b border-border`}>
        <div className="p-4 lg:p-6">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/dashboard/catalog" className="flex items-center gap-2">
              <ArrowLeft className="size-4" />
              Retour au catalogue
            </Link>
          </Button>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary">{course.category}</Badge>
                <Badge variant="outline">{course.level}</Badge>
                {course.enrolled && <Badge>Inscrit</Badge>}
              </div>

              <h1 className="text-2xl font-bold lg:text-3xl">{course.title}</h1>
              <p className="mt-2 text-muted-foreground">{course.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="size-4 fill-chart-3 text-chart-3" />
                  <span className="font-medium">{course.rating}</span>
                  <span className="text-muted-foreground">({course.reviews} avis)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="size-4" />
                  <span>{course.students} etudiants</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <BookOpen className="size-4" />
                  <span>{course.lessons} lecons</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="mt-4 flex items-center gap-3">
                <Avatar className="size-10">
                  <AvatarImage src={course.instructor.avatar || undefined} />
                  <AvatarFallback>
                    {course.instructor.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{course.instructor.name}</p>
                  <p className="text-xs text-muted-foreground">{course.instructor.bio}</p>
                </div>
              </div>
            </div>

            {/* Sticky Card */}
            <div className="lg:row-span-2">
              <Card className="sticky top-20">
                <CardContent className="p-4">
                  {course.enrolled ? (
                    <>
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span>Progression du cours</span>
                          <span className="font-medium">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                        <p className="mt-1 text-xs text-muted-foreground">
                          {completedLessons}/{totalLessons} lecons terminees
                        </p>
                      </div>
                      <Button className="w-full" size="lg" asChild>
                        <Link href={`/dashboard/courses/${course.id}/learn`}>
                          <Play className="mr-2 size-4" />
                          Continuer le cours
                        </Link>
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="mb-4 text-center">
                        <span className="text-3xl font-bold">{course.price}EUR</span>
                      </div>
                      <Button className="w-full" size="lg">
                        S&apos;inscrire au cours
                      </Button>
                      <p className="mt-2 text-center text-xs text-muted-foreground">
                        Garantie satisfait ou rembourse 30 jours
                      </p>
                    </>
                  )}

                  <Separator className="my-4" />

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Heart className="mr-2 size-4" />
                      Favoris
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share2 className="mr-2 size-4" />
                      Partager
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 lg:p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Tabs defaultValue="content" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="content">Contenu</TabsTrigger>
                <TabsTrigger value="overview">Apercu</TabsTrigger>
                <TabsTrigger value="reviews">Avis</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Contenu du cours</CardTitle>
                    <CardDescription>
                      {course.sections.length} sections - {totalLessons} lecons - {course.duration} de contenu
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Accordion type="multiple" defaultValue={["section-1"]} className="w-full">
                      {course.sections.map((section) => (
                        <AccordionItem key={section.id} value={`section-${section.id}`}>
                          <AccordionTrigger className="px-4 hover:no-underline">
                            <div className="flex items-center gap-3 text-left">
                              <span className="font-medium">{section.title}</span>
                              <span className="text-xs text-muted-foreground">
                                {section.lessons.filter((l) => l.completed).length}/{section.lessons.length} lecons
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-0">
                            <div className="flex flex-col">
                              {section.lessons.map((lesson) => (
                                <Link
                                  key={lesson.id}
                                  href={
                                    lesson.locked
                                      ? "#"
                                      : `/dashboard/courses/${course.id}/learn?lesson=${lesson.id}`
                                  }
                                  className={cn(
                                    "flex items-center gap-3 px-4 py-3 border-t border-border transition-colors",
                                    lesson.locked
                                      ? "opacity-50 cursor-not-allowed"
                                      : "hover:bg-accent"
                                  )}
                                >
                                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary">
                                    {lesson.completed ? (
                                      <CheckCircle2 className="size-4 text-chart-2" />
                                    ) : lesson.locked ? (
                                      <Lock className="size-4 text-muted-foreground" />
                                    ) : lesson.type === "video" ? (
                                      <Play className="size-4" />
                                    ) : lesson.type === "quiz" ? (
                                      <HelpCircle className="size-4" />
                                    ) : (
                                      <FileText className="size-4" />
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{lesson.title}</p>
                                    <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                                  </div>
                                  <Badge variant="outline" className="text-xs capitalize">
                                    {lesson.type === "video" ? "Video" : lesson.type === "quiz" ? "Quiz" : "Exercice"}
                                  </Badge>
                                </Link>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="overview" className="mt-0">
                <div className="flex flex-col gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Ce que vous apprendrez</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {course.whatYouWillLearn.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle2 className="size-4 text-chart-2 shrink-0 mt-0.5" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Prerequis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2">
                        {course.requirements.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="size-1.5 rounded-full bg-primary mt-2 shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>A propos de l&apos;instructeur</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start gap-4">
                        <Avatar className="size-16">
                          <AvatarImage src={course.instructor.avatar || undefined} />
                          <AvatarFallback className="text-lg">
                            {course.instructor.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{course.instructor.name}</h4>
                          <p className="text-sm text-muted-foreground">{course.instructor.bio}</p>
                          <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{course.instructor.students.toLocaleString()} etudiants</span>
                            <span>{course.instructor.courses} cours</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Avis des etudiants</CardTitle>
                    <CardDescription>{course.reviews} avis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold">{course.rating}</div>
                        <div className="flex items-center gap-1 justify-center mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                "size-4",
                                star <= Math.round(course.rating)
                                  ? "fill-chart-3 text-chart-3"
                                  : "text-muted"
                              )}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Note du cours</p>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground text-center py-8">
                      Les avis seront affiches ici.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
