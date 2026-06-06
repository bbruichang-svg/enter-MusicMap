import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { MapPin, Trophy, Footprints } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";
import AchievementBadge from "@/components/AchievementBadge";
import BottomNav from "@/components/BottomNav";
import { Progress } from "@/components/ui/progress";

const MapContainer = lazy(() =>
  import("react-leaflet").then((m) => ({ default: m.MapContainer }))
);
const TileLayer = lazy(() =>
  import("react-leaflet").then((m) => ({ default: m.TileLayer }))
);
const CircleMarker = lazy(() =>
  import("react-leaflet").then((m) => ({ default: m.CircleMarker }))
);

export default function Profile() {
  const navigate = useNavigate();
  const { checkins, hasCheckedIn } = useCheckins();
  const checkedLocations = LOCATIONS.filter((l) => hasCheckedIn(l.id));
  const total = LOCATIONS.length;
  const progress = Math.round((checkedLocations.length / total) * 100);

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-3 border-b border-border">
        <h1 className="text-foreground font-bold text-xl flex items-center gap-2">
          <Footprints className="w-5 h-5 text-primary" />
          我的足迹
        </h1>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-5">

          {/* Progress Card */}
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">打卡进度</p>
                <p className="text-foreground font-bold text-3xl mt-0.5">
                  {checkedLocations.length}
                  <span className="text-muted-foreground text-lg font-normal">/{total}</span>
                </p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Progress value={progress} className="h-2.5 bg-muted" />
              <p className="text-muted-foreground text-xs">{progress}% 完成 · 还有 {total - checkedLocations.length} 个地点等你探索</p>
            </div>
          </div>

          {/* Mini Map */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="px-4 pt-4 pb-2">
              <h2 className="text-foreground font-semibold text-sm">足迹地图</h2>
            </div>
            <div className="h-44">
              <Suspense fallback={<div className="w-full h-full bg-muted animate-pulse" />}>
                <MapContainer
                  center={[25, 110]}
                  zoom={2}
                  style={{ width: "100%", height: "100%" }}
                  zoomControl={false}
                  attributionControl={false}
                  dragging={false}
                  scrollWheelZoom={false}
                  doubleClickZoom={false}
                >
                  <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                  {LOCATIONS.map((loc) => (
                    <CircleMarker
                      key={loc.id}
                      center={[loc.lat, loc.lng]}
                      radius={hasCheckedIn(loc.id) ? 6 : 3}
                      pathOptions={{
                        fillColor: hasCheckedIn(loc.id) ? "hsl(142,70%,45%)" : "hsl(250,50%,55%)",
                        color: "transparent",
                        fillOpacity: hasCheckedIn(loc.id) ? 0.9 : 0.4,
                      }}
                    />
                  ))}
                </MapContainer>
              </Suspense>
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-3">
            <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
              <Trophy className="w-4 h-4 text-primary" />
              成就徽章
            </h2>
            <div className="grid grid-cols-5 gap-3">
              {LOCATIONS.map((loc) => (
                <AchievementBadge
                  key={loc.id}
                  location={loc}
                  unlocked={hasCheckedIn(loc.id)}
                  size="sm"
                />
              ))}
            </div>
          </div>

          {/* Checkin History */}
          {checkins.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                打卡记录 ({checkins.length})
              </h2>
              <div className="space-y-2">
                {[...checkins].reverse().map((checkin) => {
                  const loc = LOCATIONS.find((l) => l.id === checkin.locationId);
                  if (!loc) return null;
                  return (
                    <button
                      key={checkin.id}
                      onClick={() => navigate(`/location/${loc.id}`)}
                      className="w-full flex gap-3 bg-card border border-border rounded-2xl p-3 text-left hover:border-primary/40 transition-colors"
                    >
                      <img
                        src={loc.cover}
                        alt={loc.name}
                        className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-foreground font-medium text-sm">{loc.name}</p>
                        <p className="text-muted-foreground text-xs mt-0.5">
                          《{loc.songs[0]?.name}》
                        </p>
                        {checkin.content && (
                          <p className="text-muted-foreground text-xs mt-0.5 truncate">{checkin.content}</p>
                        )}
                        <p className="text-muted-foreground text-xs mt-1">
                          {new Date(checkin.createdAt).toLocaleDateString("zh-CN")}
                        </p>
                      </div>
                      {checkin.photos[0] && (
                        <img
                          src={checkin.photos[0]}
                          alt=""
                          className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {checkins.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-muted/60 flex items-center justify-center">
                <MapPin className="w-7 h-7 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-medium">还没有打卡记录</p>
                <p className="text-muted-foreground text-sm mt-1">去地图上选一个地点开始你的音乐旅行吧</p>
              </div>
            </div>
          )}

          <div className="h-4" />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
