"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  Home,
  MessageSquare,
  Users,
  Video,
  Bell,
  Settings,
  HelpCircle,
  Trophy,
  BarChart3,
  Flame,
  ChevronRight,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuBadge,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// Mock user data
const mockUser = {
  name: "Marie Dupont",
  email: "marie.dupont@email.com",
  avatar: null,
  role: "Etudiant",
  xp: 2450,
  level: 12,
  streak: 7,
  nextLevelXp: 3000,
};

const mainNavItems = [
  {
    title: "Tableau de bord",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Mes cours",
    href: "/dashboard/courses",
    icon: BookOpen,
    badge: "3",
  },
  {
    title: "Catalogue",
    href: "/dashboard/catalog",
    icon: GraduationCap,
  },
  {
    title: "Progression",
    href: "/dashboard/progress",
    icon: BarChart3,
  },
];

const socialNavItems = [
  {
    title: "Messages",
    href: "/dashboard/messages",
    icon: MessageSquare,
    badge: "5",
  },
  {
    title: "Communaute",
    href: "/dashboard/community",
    icon: Users,
  },
  {
    title: "Lives",
    href: "/dashboard/lives",
    icon: Video,
    badge: "En direct",
    badgeVariant: "destructive" as const,
  },
];

const achievementNavItems = [
  {
    title: "Classement",
    href: "/dashboard/leaderboard",
    icon: Trophy,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard" className="flex items-center gap-3 px-2 py-1.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                G
              </div>
              {!isCollapsed && (
                <span className="font-semibold text-lg tracking-tight">Global</span>
              )}
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="scrollbar-thin">
        {/* User XP Card - Only when expanded */}
        {!isCollapsed && (
          <div className="mx-2 mt-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Niveau {mockUser.level}</span>
              <div className="flex items-center gap-1 text-warning">
                <Flame className="size-4" />
                <span className="font-medium">{mockUser.streak}j</span>
              </div>
            </div>
            <div className="mt-2">
              <Progress 
                value={(mockUser.xp / mockUser.nextLevelXp) * 100} 
                className="h-2"
              />
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
              <span>{mockUser.xp} XP</span>
              <span>{mockUser.nextLevelXp} XP</span>
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={<Link href={item.href} />}
                    isActive={pathname === item.href || pathname.startsWith(item.href + "/")}
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.badge && (
                    <SidebarMenuBadge>
                      <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                        {item.badge}
                      </Badge>
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Social Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Social</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {socialNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={<Link href={item.href} />}
                    isActive={pathname === item.href}
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.badge && (
                    <SidebarMenuBadge>
                      <Badge 
                        variant={item.badgeVariant || "secondary"} 
                        className={cn(
                          "h-5 px-1.5 text-xs",
                          item.badgeVariant === "destructive" && "animate-pulse"
                        )}
                      >
                        {item.badge}
                      </Badge>
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Achievements */}
        <SidebarGroup>
          <SidebarGroupLabel>Succes</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {achievementNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={<Link href={item.href} />}
                    isActive={pathname === item.href}
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent"
                >
                  <Avatar className="size-8">
                    <AvatarImage src={mockUser.avatar || undefined} alt={mockUser.name} />
                    <AvatarFallback className="bg-primary/20 text-primary font-medium">
                      {mockUser.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  {!isCollapsed && (
                    <div className="flex flex-1 flex-col gap-0.5 text-left text-sm leading-tight">
                      <span className="truncate font-medium">{mockUser.name}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {mockUser.role}
                      </span>
                    </div>
                  )}
                  {!isCollapsed && <ChevronRight className="ml-auto size-4" />}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56"
                align="end"
                side="right"
                sideOffset={8}
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium">{mockUser.name}</p>
                    <p className="text-xs text-muted-foreground">{mockUser.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Settings className="mr-2 size-4" />
                    Parametres
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Bell className="mr-2 size-4" />
                    Notifications
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <HelpCircle className="mr-2 size-4" />
                    Aide
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  Deconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
