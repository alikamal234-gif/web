"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  CheckCircle2,
  Lock,
  ChevronLeft,
  ChevronRight,
  FileText,
  HelpCircle,
  MessageSquare,
  BookOpen,
  X,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// Mock data
const getCourseData = (courseId: string) => ({
  id: parseInt(courseId),
  title: "React Avance",
  sections: [
    {
      id: 1,
      title: "Introduction aux Hooks avances",
      lessons: [
        { id: 1, title: "Bienvenue dans le cours", duration: "5:00", type: "video", completed: true },
        { id: 2, title: "Configuration de l'environnement", duration: "10:00", type: "video", completed: true },
        { id: 3, title: "Rappel sur les hooks de base", duration: "15:00", type: "video", completed: true },
        { id: 4, title: "Quiz: Les bases des hooks", duration: "10 questions", type: "quiz", completed: true },
      ],
    },
    {
      id: 2,
      title: "Hooks personnalises",
      lessons: [
        { id: 5, title: "Creer votre premier hook", duration: "20:00", type: "video", completed: true },
        { id: 6, title: "useLocalStorage hook", duration: "15:00", type: "video", completed: true },
        { id: 7, title: "useFetch hook", duration: "25:00", type: "video", completed: false },
        { id: 8, title: "Exercice pratique", duration: "30:00", type: "exercise", completed: false },
        { id: 9, title: "Quiz: Hooks personnalises", duration: "15 questions", type: "quiz", completed: false },
      ],
    },
    {
      id: 3,
      title: "Context API et gestion d'etat",
      lessons: [
        { id: 10, title: "Introduction au Context API", duration: "15:00", type: "video", completed: false },
        { id: 11, title: "Creer un provider personnalise", duration: "20:00", type: "video", completed: false },
        { id: 12, title: "Optimiser le Context", duration: "18:00", type: "video", completed: false },
        { id: 13, title: "useReducer avance", duration: "22:00", type: "video", completed: false },
      ],
    },
  ],
});

const getLessonContent = (lessonId: number) => ({
  id: lessonId,
  title: "useFetch hook",
  description: "Dans cette lecon, nous allons creer un hook personnalise pour gerer les appels API de maniere elegante et reutilisable.",
  videoUrl: null, // Simulated
  duration: "25:00",
  notes: `
## useFetch Hook

Le hook \`useFetch\` permet de simplifier la gestion des appels API dans vos composants React.

### Structure de base

\`\`\`javascript
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}
\`\`\`

### Points cles
- Gestion du loading state
- Gestion des erreurs
- Nettoyage avec AbortController
  `,
  resources: [
    { name: "Code source de la lecon", type: "code" },
    { name: "Documentation React Hooks", type: "link" },
    { name: "Exercices supplementaires", type: "pdf" },
  ],
});

export function LearningInterface({
  courseId,
  lessonId,
}: {
  courseId: string;
  lessonId?: string;
}) {
  const course = getCourseData(courseId);
  const currentLessonId = lessonId ? parseInt(lessonId) : 7;
  const lessonContent = getLessonContent(currentLessonId);

  const allLessons = course.sections.flatMap((s) => s.lessons);
  const currentIndex = allLessons.findIndex((l) => l.id === currentLessonId);
  const currentLesson = allLessons[currentIndex];
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const completedCount = allLessons.filter((l) => l.completed).length;
  const progress = Math.round((completedCount / allLessons.length) * 100);

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(false);
  const [videoProgress, setVideoProgress] = React.useState(35);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col lg:flex-row">
      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-border bg-background px-4 py-2">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/dashboard/courses/${courseId}`}>
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
            <div className="hidden sm:block">
              <h1 className="text-sm font-medium truncate max-w-[300px]">{course.title}</h1>
              <p className="text-xs text-muted-foreground">
                {completedCount}/{allLessons.length} lecons terminees
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2">
              <Progress value={progress} className="w-32 h-2" />
              <span className="text-xs text-muted-foreground">{progress}%</span>
            </div>

            {/* Mobile sidebar toggle */}
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <Menu className="size-4 mr-2" />
                  Contenu
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <SheetHeader className="p-4 border-b border-border">
                  <SheetTitle>Contenu du cours</SheetTitle>
                </SheetHeader>
                <CourseSidebar
                  course={course}
                  currentLessonId={currentLessonId}
                  onLessonClick={() => setSidebarOpen(false)}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative flex-1 bg-black flex items-center justify-center">
          {/* Simulated Video Player */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="text-center">
              <div className="size-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Play className="size-8 text-primary" />
              </div>
              <h2 className="text-xl font-medium">{lessonContent.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">{lessonContent.duration}</p>
            </div>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            {/* Progress Bar */}
            <div className="mb-3">
              <div className="h-1 bg-white/20 rounded-full cursor-pointer group">
                <div
                  className="h-full bg-primary rounded-full relative"
                  style={{ width: `${videoProgress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 size-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="flex justify-between text-xs text-white/70 mt-1">
                <span>8:45</span>
                <span>25:00</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <SkipBack className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <SkipForward className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Settings className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Maximize className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border bg-background">
          {/* Navigation */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <Button
              variant="outline"
              size="sm"
              disabled={!prevLesson}
              asChild={!!prevLesson}
            >
              {prevLesson ? (
                <Link href={`/dashboard/courses/${courseId}/learn?lesson=${prevLesson.id}`}>
                  <ChevronLeft className="size-4 mr-1" />
                  Precedent
                </Link>
              ) : (
                <>
                  <ChevronLeft className="size-4 mr-1" />
                  Precedent
                </>
              )}
            </Button>

            <Button variant="default" size="sm">
              <CheckCircle2 className="size-4 mr-2" />
              Marquer comme termine
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={!nextLesson}
              asChild={!!nextLesson}
            >
              {nextLesson ? (
                <Link href={`/dashboard/courses/${courseId}/learn?lesson=${nextLesson.id}`}>
                  Suivant
                  <ChevronRight className="size-4 ml-1" />
                </Link>
              ) : (
                <>
                  Suivant
                  <ChevronRight className="size-4 ml-1" />
                </>
              )}
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="p-4">
            <TabsList>
              <TabsTrigger value="overview">Apercu</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="resources">Ressources</TabsTrigger>
              <TabsTrigger value="discussion">Discussion</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4">
              <h3 className="font-medium">{lessonContent.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {lessonContent.description}
              </p>
            </TabsContent>

            <TabsContent value="notes" className="mt-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-muted-foreground">
                  {lessonContent.notes}
                </pre>
              </div>
            </TabsContent>

            <TabsContent value="resources" className="mt-4">
              <div className="flex flex-col gap-2">
                {lessonContent.resources.map((resource, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent cursor-pointer"
                  >
                    <FileText className="size-4 text-muted-foreground" />
                    <span className="text-sm">{resource.name}</span>
                    <Badge variant="secondary" className="ml-auto text-xs">
                      {resource.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="discussion" className="mt-4">
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <MessageSquare className="size-8 text-muted-foreground/50" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Pas encore de commentaires. Soyez le premier!
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Sidebar - Desktop */}
      <div className="hidden lg:flex w-80 border-l border-border bg-background flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="font-medium">Contenu du cours</h2>
          <p className="text-xs text-muted-foreground mt-1">
            {completedCount}/{allLessons.length} lecons terminees
          </p>
        </div>
        <CourseSidebar course={course} currentLessonId={currentLessonId} />
      </div>
    </div>
  );
}

function CourseSidebar({
  course,
  currentLessonId,
  onLessonClick,
}: {
  course: ReturnType<typeof getCourseData>;
  currentLessonId: number;
  onLessonClick?: () => void;
}) {
  return (
    <ScrollArea className="flex-1">
      <div className="flex flex-col">
        {course.sections.map((section) => (
          <div key={section.id}>
            <div className="px-4 py-3 bg-secondary/50">
              <h3 className="text-sm font-medium">{section.title}</h3>
              <p className="text-xs text-muted-foreground">
                {section.lessons.filter((l) => l.completed).length}/{section.lessons.length} lecons
              </p>
            </div>
            {section.lessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/dashboard/courses/${course.id}/learn?lesson=${lesson.id}`}
                onClick={onLessonClick}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 border-b border-border transition-colors",
                  lesson.id === currentLessonId
                    ? "bg-primary/10 border-l-2 border-l-primary"
                    : "hover:bg-accent"
                )}
              >
                <div
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full",
                    lesson.completed ? "bg-chart-2/20" : "bg-secondary"
                  )}
                >
                  {lesson.completed ? (
                    <CheckCircle2 className="size-3.5 text-chart-2" />
                  ) : lesson.type === "video" ? (
                    <Play className="size-3" />
                  ) : lesson.type === "quiz" ? (
                    <HelpCircle className="size-3" />
                  ) : (
                    <FileText className="size-3" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm truncate",
                      lesson.id === currentLessonId && "font-medium"
                    )}
                  >
                    {lesson.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
