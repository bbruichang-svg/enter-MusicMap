import { useState, lazy, Suspense } from "react";
import "leaflet/dist/leaflet.css";
import { Music2, Search } from "lucide-react";
import LocationCard from "@/components/LocationCard";
import BottomNav from "@/components/BottomNav";
import type { Location } from "@/data/locations";

const MapView = lazy(() => import("@/components/MapView"));

export default function Index() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <div className="flex flex-col h-full w-full bg-background overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 pt-4 pb-3 bg-background/80 backdrop-blur-sm border-b border-border/50 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Music2 className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1 className="text-foreground font-bold text-base leading-tight">Music Map</h1>
            <p className="text-muted-foreground text-[10px] leading-tight">跟着歌词去旅行</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-muted/60 rounded-full px-3 py-1.5 border border-border/60">
          <Search className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-muted-foreground text-xs">搜索地点或歌曲</span>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative overflow-hidden">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center bg-background">
              <div className="text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 animate-pulse mx-auto" />
                <p className="text-muted-foreground text-sm">加载地图中…</p>
              </div>
            </div>
          }
        >
          <MapView
            onMarkerClick={setSelectedLocation}
            selectedId={selectedLocation?.id}
          />
        </Suspense>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-xl px-3 py-2 flex flex-col gap-1.5 z-[400]">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#7c6fde]" />
            <span className="text-muted-foreground text-[10px]">未打卡</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-checked" />
            <span className="text-muted-foreground text-[10px]">已打卡</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-hot" />
            <span className="text-muted-foreground text-[10px]">热门</span>
          </div>
        </div>

        {/* Location count */}
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm border border-border rounded-xl px-3 py-1.5 z-[400]">
          <span className="text-foreground text-xs font-medium">20 个地点</span>
        </div>
      </div>

      {/* Location Card Overlay */}
      {selectedLocation && (
        <div className="flex-shrink-0 z-[500]">
          <LocationCard
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
          />
        </div>
      )}

      <BottomNav />
    </div>
  );
}
