import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Location } from "@/data/locations";

interface AchievementBadgeProps {
  location: Location;
  unlocked: boolean;
  size?: "sm" | "md";
}

export default function AchievementBadge({ location, unlocked, size = "md" }: AchievementBadgeProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1.5 transition-all",
        !unlocked && "opacity-40 grayscale"
      )}
    >
      <div
        className={cn(
          "relative rounded-xl overflow-hidden border-2 transition-all",
          size === "sm" ? "w-12 h-12" : "w-16 h-16",
          unlocked ? "border-primary shadow-[0_0_12px_hsl(var(--primary)/0.4)]" : "border-border"
        )}
      >
        <img
          src={location.cover}
          alt={location.name}
          className="w-full h-full object-cover"
        />
        {unlocked && (
          <div className="absolute bottom-0.5 right-0.5">
            <CheckCircle className="w-3.5 h-3.5 text-checked fill-checked/20" />
          </div>
        )}
      </div>
      <span
        className={cn(
          "font-medium text-center leading-tight",
          size === "sm" ? "text-[10px] max-w-[48px]" : "text-xs max-w-[64px]",
          unlocked ? "text-foreground" : "text-muted-foreground"
        )}
      >
        {location.name}
      </span>
    </div>
  );
}
