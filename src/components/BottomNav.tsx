import { FileText, Home, MapPin, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/estimates", label: "Estimate", icon: FileText, end: false },
  { to: "/sites", label: "Sites", icon: MapPin, end: false },
  { to: "/team", label: "Team", icon: Users, end: false },
] as const;

/** Thumb-zone tab bar (prototype `nav`). */
export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 flex justify-center border-t border-line bg-card px-2 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))]"
    >
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "flex min-h-12 max-w-[110px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[12px] text-[0.8rem] font-bold",
              isActive ? "bg-background text-primary" : "text-mute",
            )
          }
        >
          <Icon size={24} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
