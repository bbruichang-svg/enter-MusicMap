import { useNavigate, useLocation } from "react-router-dom";
import { Map, Footprints } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const isMap = location.pathname === "/";
  const isProfile = location.pathname === "/profile";

  return (
    <div className="bottom-nav-safe flex-shrink-0 bg-card border-t border-border flex">
      <button
        onClick={() => navigate("/")}
        className={cn(
          "flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors",
          isMap ? "text-primary" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Map className={cn("w-5 h-5 transition-transform", isMap && "scale-110")} />
        <span>音乐地图</span>
      </button>
      <button
        onClick={() => navigate("/profile")}
        className={cn(
          "flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors",
          isProfile ? "text-primary" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Footprints className={cn("w-5 h-5 transition-transform", isProfile && "scale-110")} />
        <span>我的足迹</span>
      </button>
    </div>
  );
}
