import { Metadata } from "next";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ContinueLearning } from "@/components/dashboard/continue-learning";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { UpcomingLives } from "@/components/dashboard/upcoming-lives";
import { WeeklyProgress } from "@/components/dashboard/weekly-progress";

export const metadata: Metadata = {
  title: "Tableau de bord - Global",
  description: "Votre espace personnel d'apprentissage",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      {/* Welcome Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">
          Bonjour, Marie
        </h1>
        <p className="text-muted-foreground">
          Continuez votre progression et atteignez vos objectifs.
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - 2/3 width */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <ContinueLearning />
          <WeeklyProgress />
        </div>

        {/* Right Column - 1/3 width */}
        <div className="flex flex-col gap-6">
          <UpcomingLives />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
