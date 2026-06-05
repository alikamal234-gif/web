"use client";

import Link from "next/link";
import { Video, Users, Clock, ChevronRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const lives = [
  {
    id: 1,
    title: "Q&A React & Next.js",
    instructor: "Jean Martin",
    instructorAvatar: null,
    time: "Aujourd'hui, 18:00",
    participants: 45,
    isLive: true,
  },
  {
    id: 2,
    title: "Workshop: Design System",
    instructor: "Sophie Bernard",
    instructorAvatar: null,
    time: "Demain, 14:00",
    participants: 32,
    isLive: false,
  },
  {
    id: 3,
    title: "Introduction a l'IA",
    instructor: "Pierre Durand",
    instructorAvatar: null,
    time: "Vendredi, 10:00",
    participants: 128,
    isLive: false,
  },
];

export function UpcomingLives() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Lives a venir</CardTitle>
          <CardDescription>Sessions en direct</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/lives" className="flex items-center gap-1">
            Voir tout
            <ChevronRight className="size-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-3">
        {lives.map((live) => (
          <Link
            key={live.id}
            href={`/dashboard/lives/${live.id}`}
            className="group flex items-start gap-3 rounded-lg border border-border p-3 transition-all hover:border-primary/50 hover:bg-accent/50"
          >
            <div className="relative flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Video className="size-5 text-primary" />
              {live.isLive && (
                <span className="absolute -right-1 -top-1 flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-destructive" />
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-medium leading-tight group-hover:text-primary">
                  {live.title}
                </h4>
                {live.isLive && (
                  <Badge variant="destructive" className="shrink-0 text-xs">
                    En direct
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Avatar className="size-4">
                  <AvatarImage src={live.instructorAvatar || undefined} />
                  <AvatarFallback className="text-[8px]">
                    {live.instructor.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">
                  {live.instructor}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="size-3" />
                  {live.time}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="size-3" />
                  {live.participants}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
