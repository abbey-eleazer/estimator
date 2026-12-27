import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("block text-[0.85rem] font-semibold text-mute", className)}
      {...props}
    />
  );
}

export { Label };
