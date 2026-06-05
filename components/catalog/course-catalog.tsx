"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Filter, Grid3X3, List, Star, Clock, Users, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

// Mock data
const categories = [
  "Tous",
  "Developpement Web",
  "Design",
  "Data Science",
  "Mobile",
  "DevOps",
  "Business",
];

const levels = ["Tous niveaux", "Debutant", "Intermediaire", "Avance"];

const courses = [
  {
    id: 1,
    title: "React Avance",
    description: "Maitrisez les concepts avances de React: hooks, context, performance et patterns.",
    category: "Developpement Web",
    level: "Avance",
    duration: "12h",
    lessons: 24,
    students: 1250,
    rating: 4.8,
    instructor: {
      name: "Jean Martin",
      avatar: null,
    },
    price: 49,
    enrolled: true,
    progress: 65,
    color: "from-blue-500/20 to-indigo-500/20",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    description: "Apprenez les fondamentaux du design d'interface et d'experience utilisateur.",
    category: "Design",
    level: "Intermediaire",
    duration: "18h",
    lessons: 32,
    students: 890,
    rating: 4.9,
    instructor: {
      name: "Sophie Bernard",
      avatar: null,
    },
    price: 59,
    enrolled: true,
    progress: 40,
    color: "from-pink-500/20 to-rose-500/20",
    tags: ["Figma", "UI Design", "UX"],
  },
  {
    id: 3,
    title: "TypeScript Fondamentaux",
    description: "Decouvrez TypeScript et ameliorez la qualite de votre code JavaScript.",
    category: "Developpement Web",
    level: "Debutant",
    duration: "8h",
    lessons: 20,
    students: 2100,
    rating: 4.7,
    instructor: {
      name: "Pierre Durand",
      avatar: null,
    },
    price: 39,
    enrolled: true,
    progress: 85,
    color: "from-cyan-500/20 to-teal-500/20",
    tags: ["TypeScript", "JavaScript"],
  },
  {
    id: 4,
    title: "Python pour Data Science",
    description: "Initiez-vous a l'analyse de donnees avec Python, Pandas et NumPy.",
    category: "Data Science",
    level: "Debutant",
    duration: "15h",
    lessons: 28,
    students: 3200,
    rating: 4.6,
    instructor: {
      name: "Marie Lambert",
      avatar: null,
    },
    price: 45,
    enrolled: false,
    progress: 0,
    color: "from-green-500/20 to-emerald-500/20",
    tags: ["Python", "Data", "Pandas"],
  },
  {
    id: 5,
    title: "Node.js & Express",
    description: "Construisez des APIs RESTful robustes avec Node.js et Express.",
    category: "Developpement Web",
    level: "Intermediaire",
    duration: "10h",
    lessons: 22,
    students: 1800,
    rating: 4.5,
    instructor: {
      name: "Lucas Petit",
      avatar: null,
    },
    price: 42,
    enrolled: false,
    progress: 0,
    color: "from-lime-500/20 to-green-500/20",
    tags: ["Node.js", "Express", "Backend"],
  },
  {
    id: 6,
    title: "Flutter Mobile",
    description: "Creez des applications mobiles cross-platform avec Flutter et Dart.",
    category: "Mobile",
    level: "Intermediaire",
    duration: "20h",
    lessons: 36,
    students: 950,
    rating: 4.8,
    instructor: {
      name: "Emma Rousseau",
      avatar: null,
    },
    price: 55,
    enrolled: false,
    progress: 0,
    color: "from-sky-500/20 to-blue-500/20",
    tags: ["Flutter", "Dart", "Mobile"],
  },
  {
    id: 7,
    title: "Docker & Kubernetes",
    description: "Maitrisez la containerisation et l'orchestration avec Docker et K8s.",
    category: "DevOps",
    level: "Avance",
    duration: "14h",
    lessons: 26,
    students: 720,
    rating: 4.7,
    instructor: {
      name: "Thomas Moreau",
      avatar: null,
    },
    price: 65,
    enrolled: false,
    progress: 0,
    color: "from-violet-500/20 to-purple-500/20",
    tags: ["Docker", "Kubernetes", "DevOps"],
  },
  {
    id: 8,
    title: "Marketing Digital",
    description: "Strategies et outils pour reussir votre marketing en ligne.",
    category: "Business",
    level: "Debutant",
    duration: "6h",
    lessons: 15,
    students: 4500,
    rating: 4.4,
    instructor: {
      name: "Claire Dubois",
      avatar: null,
    },
    price: 35,
    enrolled: false,
    progress: 0,
    color: "from-orange-500/20 to-amber-500/20",
    tags: ["Marketing", "SEO", "Social Media"],
  },
];

export function CourseCatalog() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("Tous");
  const [selectedLevel, setSelectedLevel] = React.useState("Tous niveaux");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = React.useState("popular");

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "Tous" || course.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "Tous niveaux" || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.students - a.students;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return b.id - a.id;
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un cours..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Category Filter */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Categorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          {/* Level Filter */}
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Niveau" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {levels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Trier par" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="popular">Populaire</SelectItem>
                <SelectItem value="rating">Note</SelectItem>
                <SelectItem value="newest">Recent</SelectItem>
                <SelectItem value="price-low">Prix croissant</SelectItem>
                <SelectItem value="price-high">Prix decroissant</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          {/* View Toggle */}
          <div className="flex items-center rounded-lg border border-border p-1">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="size-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="size-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="size-8"
              onClick={() => setViewMode("list")}
            >
              <List className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {sortedCourses.length} cours trouves
        </p>
      </div>

      {/* Course Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {sortedCourses.map((course) => (
            <CourseListItem key={course.id} course={course} />
          ))}
        </div>
      )}

      {sortedCourses.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <BookOpen className="size-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Aucun cours trouve</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Essayez de modifier vos filtres de recherche.
          </p>
        </div>
      )}
    </div>
  );
}

function CourseCard({ course }: { course: (typeof courses)[0] }) {
  return (
    <Card className="group overflow-hidden transition-all hover:border-primary/50">
      <Link href={`/dashboard/courses/${course.id}`}>
        {/* Thumbnail */}
        <div
          className={`relative h-32 bg-gradient-to-br ${course.color} flex items-center justify-center`}
        >
          <BookOpen className="size-10 text-foreground/30" />
          {course.enrolled && (
            <Badge className="absolute right-2 top-2" variant="secondary">
              Inscrit
            </Badge>
          )}
        </div>

        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <Badge variant="outline" className="text-xs">
              {course.level}
            </Badge>
            <div className="flex items-center gap-1 text-sm">
              <Star className="size-3.5 fill-chart-3 text-chart-3" />
              <span className="font-medium">{course.rating}</span>
            </div>
          </div>
          <CardTitle className="line-clamp-1 text-base group-hover:text-primary transition-colors">
            {course.title}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-xs">
            {course.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-2">
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarImage src={course.instructor.avatar || undefined} />
              <AvatarFallback className="text-[10px]">
                {course.instructor.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground truncate">
              {course.instructor.name}
            </span>
          </div>

          {course.enrolled && course.progress > 0 && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Progression</span>
                <span>{course.progress}%</span>
              </div>
              <Progress value={course.progress} className="h-1" />
            </div>
          )}
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="size-3" />
              {course.lessons}
            </span>
          </div>
          <span className="font-semibold text-primary">{course.price}EUR</span>
        </CardFooter>
      </Link>
    </Card>
  );
}

function CourseListItem({ course }: { course: (typeof courses)[0] }) {
  return (
    <Card className="group overflow-hidden transition-all hover:border-primary/50">
      <Link href={`/dashboard/courses/${course.id}`} className="flex gap-4 p-4">
        {/* Thumbnail */}
        <div
          className={`relative size-24 shrink-0 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center`}
        >
          <BookOpen className="size-8 text-foreground/30" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {course.level}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {course.category}
                </Badge>
                {course.enrolled && (
                  <Badge className="text-xs">Inscrit</Badge>
                )}
              </div>
              <span className="font-semibold text-primary shrink-0">
                {course.price}EUR
              </span>
            </div>
            <h3 className="mt-1 font-medium group-hover:text-primary transition-colors">
              {course.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
              {course.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Avatar className="size-5">
                  <AvatarImage src={course.instructor.avatar || undefined} />
                  <AvatarFallback className="text-[8px]">
                    {course.instructor.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span>{course.instructor.name}</span>
              </div>
              <span className="flex items-center gap-1">
                <Star className="size-3 fill-chart-3 text-chart-3" />
                {course.rating}
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-3" />
                {course.students}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3" />
                {course.duration}
              </span>
            </div>

            {course.enrolled && course.progress > 0 && (
              <div className="flex items-center gap-2 w-32">
                <Progress value={course.progress} className="h-1.5" />
                <span className="text-xs text-muted-foreground">{course.progress}%</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </Card>
  );
}
