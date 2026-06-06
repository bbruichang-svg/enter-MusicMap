import { useState, lazy, Suspense } from "react";
import "leaflet/dist/leaflet.css";
import { Music2 } from "lucide-react";
import LocationCard from "@/components/LocationCard";
import BottomNav from "@/components/BottomNav";
import type { Location } from "@/data/locations";

const MapView = lazy(() => import("@/components/MapView"));

export default function Index() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <div className="flex flex-col h-full w-full bg-background overflow-hidden">
      {/* Header */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-5 pt-4 pb-3 z-10"
        style={{
          background: "linear-gradient(180deg, hsl(var(--background)) 60%, transparent)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "var(--gradient-bloom)", boxShadow: "var(--shadow-bloom)" }}
          >
            <Music2 className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h1 className="font-display font-semibold text-foreground text-lg leading-tight">
              Music Map
            </h1>
            <p className="text-muted-foreground text-[10px] tracking-wide">跟着歌词去旅行</p>
          </div>
        </div>

        {/* Stats pill */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: "var(--glass-bg)", border: "1px solid hsl(var(--glass-border))", backdropFilter: "blur(12px)" }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bloom-pulse" />
          <span className="text-muted-foreground text-[11px] font-medium">20 个地点</span>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative overflow-hidden">
        <Suspense
          fallback={
            <div className="w-full h-full flex flex-col items-center justify-center gap-4" style={{ background: "var(--gradient-subtle)" }}>
              <div className="w-12 h-12 rounded-2xl animate-petal-float flex items-center justify-center" style={{ background: "var(--gradient-bloom)", boxShadow: "var(--shadow-bloom)" }}>
                <Music2 className="w-5 h-5 text-white" />
              </div>
              <p className="text-muted-foreground text-sm">地图加载中…</p>
            </div>
          }
        >
          <MapView onMarkerClick={setSelectedLocation} selectedId={selectedLocation?.id} />
        </Suspense>

        {/* Legend */}
        <div
          className="absolute bottom-4 left-4 rounded-2xl px-3 py-2.5 flex flex-col gap-2 z-[400]"
          style={{ background: "hsl(var(--card) / 0.92)", backdropFilter: "blur(16px)", border: "1px solid hsl(var(--glass-border))" }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#8B5FBF" }} />
            <span className="text-muted-foreground text-[10px]">未打卡</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-checked" />
            <span className="text-muted-foreground text-[10px]">已打卡</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-muted-foreground text-[10px]">热门</span>
          </div>
        </div>
      </div>

      {/* Location Card Overlay */}
      {selectedLocation && (
        <div className="flex-shrink-0 z-[500]">
          <LocationCard location={selectedLocation} onClose={() => setSelectedLocation(null)} />
        </div>
      )}

      <BottomNav />
    </div>
  );
}
