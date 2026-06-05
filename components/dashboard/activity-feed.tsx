"use client";

import { CheckCircle2, MessageSquare, Trophy, BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type ActivityType = "lesson" | "quiz" | "badge" | "comment";

interface Activity {
  id: number;
  type: ActivityType;
  title: string;
  description: string;
  time: string;
}

const activities: Activity[] = [
  {
    id: 1,
    type: "lesson",
    title: "Lecon terminee",
    description: "Hooks personnalises - React Avance",
    time: "Il y a 2h",
  },
  {
    id: 2,
    type: "quiz",
    title: "Quiz reussi",
    description: "85% - JavaScript Fondamentaux",
    time: "Il y a 5h",
  },
  {
    id: 3,
    type: "badge",
    title: "Nouveau badge",
    description: "Apprenti React obtenu",
    time: "Hier",
  },
  {
    id: 4,
    type: "comment",
    title: "Commentaire",
    description: "Vous avez recu 3 likes",
    time: "Hier",
  },
  {
    id: 5,
    type: "lesson",
    title: "Cours commence",
    description: "TypeScript Fondamentaux",
    time: "Il y a 2 jours",
  },
];

const activityIcons: Record<ActivityType, typeof CheckCircle2> = {
  lesson: BookOpen,
  quiz: CheckCircle2,
  badge: Trophy,
  comment: MessageSquare,
};

const activityColors: Record<ActivityType, string> = {
  lesson: "text-primary bg-primary/10",
  quiz: "text-chart-2 bg-chart-2/10",
  badge: "text-chart-3 bg-chart-3/10",
  comment: "text-chart-4 bg-chart-4/10",
};

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Activite recente</CardTitle>
        <CardDescription>Vos dernieres actions</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px] px-4 pb-4">
          <div className="flex flex-col gap-4">
            {activities.map((activity) => {
              const Icon = activityIcons[activity.type];
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full",
                      activityColors[activity.type]
                    )}
                  >
                    <Icon className="size-4" />
                  </div>
                  <div className="flex flex-1 flex-col gap-0.5">
                    <p className="text-sm font-medium leading-none">
                      {activity.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
