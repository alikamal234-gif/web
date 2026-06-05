"use client";

import { BookOpen, Clock, Trophy, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  {
    title: "Cours en cours",
    value: "3",
    description: "2 cours cette semaine",
    icon: BookOpen,
    trend: "+1",
    trendUp: true,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Heures d'apprentissage",
    value: "24h",
    description: "Ce mois-ci",
    icon: Clock,
    trend: "+4h",
    trendUp: true,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    title: "Badges obtenus",
    value: "12",
    description: "3 nouveaux ce mois",
    icon: Trophy,
    trend: "+3",
    trendUp: true,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    title: "Serie actuelle",
    value: "7 jours",
    description: "Record: 21 jours",
    icon: Flame,
    trend: null,
    trendUp: null,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">
                  {stat.title}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold">{stat.value}</span>
                  {stat.trend && (
                    <span
                      className={cn(
                        "text-xs font-medium",
                        stat.trendUp ? "text-chart-2" : "text-destructive"
                      )}
                    >
                      {stat.trend}
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {stat.description}
                </span>
              </div>
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg",
                  stat.bgColor
                )}
              >
                <stat.icon className={cn("size-5", stat.color)} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
