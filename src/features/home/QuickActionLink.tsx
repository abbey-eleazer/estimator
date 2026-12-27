import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

interface QuickActionLinkProps {
  to: string;
  label: string;
  icon: ReactNode;
  className?: string;
}

/** One of the big coloured Home tiles (prototype `.acts button`). */
export function QuickActionLink({
  to,
  label,
  icon,
  className,
}: QuickActionLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        "flex min-h-[108px] flex-col items-start gap-2.5 rounded-[12px] p-4 text-left text-[15px] font-bold text-white transition-[filter] hover:brightness-110",
        className,
      )}
    >
      {icon}
      {label}
    </Link>
  );
}
