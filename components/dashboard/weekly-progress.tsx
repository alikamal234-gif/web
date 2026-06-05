"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const weekData = [
  { day: "Lun", hours: 2.5, target: 2 },
  { day: "Mar", hours: 1.5, target: 2 },
  { day: "Mer", hours: 3, target: 2 },
  { day: "Jeu", hours: 2, target: 2 },
  { day: "Ven", hours: 0.5, target: 2 },
  { day: "Sam", hours: 4, target: 2 },
  { day: "Dim", hours: 1, target: 2 },
];

const maxHours = Math.max(...weekData.map((d) => d.hours), 4);

export function WeeklyProgress() {
  const totalHours = weekData.reduce((acc, d) => acc + d.hours, 0);
  const targetHours = weekData.reduce((acc, d) => acc + d.target, 0);
  const isOnTrack = totalHours >= targetHours * 0.8;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Progression hebdomadaire</CardTitle>
            <CardDescription>Vos heures d&apos;apprentissage cette semaine</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold">{totalHours}h</p>
            <p className="text-xs text-muted-foreground">
              Objectif: {targetHours}h
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progression</span>
            <span className={cn(
              "font-medium",
              isOnTrack ? "text-chart-2" : "text-chart-3"
            )}>
              {Math.round((totalHours / targetHours) * 100)}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-secondary">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                isOnTrack ? "bg-chart-2" : "bg-chart-3"
              )}
              style={{ width: `${Math.min((totalHours / targetHours) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex items-end justify-between gap-2 h-32">
          {weekData.map((data, index) => {
            const height = (data.hours / maxHours) * 100;
            const isToday = index === new Date().getDay() - 1;
            const metTarget = data.hours >= data.target;

            return (
              <div
                key={data.day}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div className="relative flex w-full flex-col items-center">
                  {/* Target line */}
                  <div
                    className="absolute w-full border-t border-dashed border-muted-foreground/30"
                    style={{ bottom: `${(data.target / maxHours) * 100}%` }}
                  />
                  {/* Bar */}
                  <div
                    className={cn(
                      "w-full max-w-8 rounded-t-sm transition-all",
                      metTarget ? "bg-primary" : "bg-primary/40",
                      isToday && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    )}
                    style={{ height: `${height}%`, minHeight: data.hours > 0 ? "4px" : "0" }}
                  />
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <span
                    className={cn(
                      "text-xs",
                      isToday ? "font-medium text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {data.day}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {data.hours}h
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-sm bg-primary" />
            <span>Objectif atteint</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-sm bg-primary/40" />
            <span>En cours</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
