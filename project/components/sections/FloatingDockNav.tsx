"use client";

import { FloatingDock } from "@/components/ui/floating-dock";
import {
  Home,
  RefreshCw,
  CalendarPlus,
  MessageSquare,
  Radio,
  LogIn,
  UserPlus,
} from "lucide-react";

const dockItems = [
  {
    title: "Home",
    icon: <Home className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
    href: "/",
  },
  {
    title: "Feed",
    icon: <RefreshCw className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
    href: "#",
  },
  {
    title: "Planner",
    icon: <CalendarPlus className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
    href: "#",
  },
  {
    title: "Messages",
    icon: <MessageSquare className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
    href: "#",
  },
  {
    title: "Live",
    icon: <Radio className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
    href: "/live",
  },
  {
    title: "Login",
    icon: <LogIn className="h-full w-full text-blue-500 dark:text-blue-400" />,
    href: "/login",
  },
  {
    title: "Sign Up",
    icon: <UserPlus className="h-full w-full text-green-500 dark:text-green-400" />,
    href: "/signup",
  },
];

export function FloatingDockNav() {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <FloatingDock
        items={dockItems}
        desktopClassName="flex-col h-auto w-16 py-4"
      />
    </div>
  );
}

export function FloatingDockMobileNav() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden">
      <FloatingDock
        items={dockItems}
        mobileClassName=""
      />
    </div>
  );
}