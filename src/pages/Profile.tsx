import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { MapPin, Trophy, Footprints, Music2 } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";
import AchievementBadge from "@/components/AchievementBadge";
import BottomNav from "@/components/BottomNav";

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
  const progress = checkedLocations.length / total;

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-4 pb-3" style={{ borderBottom: "1px solid hsl(var(--border)/0.6)" }}>
        <h1 className="font-display font-semibold text-xl text-foreground flex items-center gap-2">
          <Footprints className="w-5 h-5 text-primary" />
          我的足迹
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-5 space-y-5">

          {/* Progress Hero Card */}
          <div
            className="rounded-3xl overflow-hidden"
            style={{ background: "var(--gradient-hero)", border: "1px solid hsl(var(--glass-border))" }}
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">旅行进度</p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-display font-bold text-4xl text-foreground">{checkedLocations.length}</span>
                    <span className="text-muted-foreground text-lg">/{total}</span>
                  </div>
                  <p className="text-muted-foreground text-xs mt-1">个音乐地标已探访</p>
                </div>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "var(--gradient-bloom)", boxShadow: "var(--shadow-bloom)" }}>
                  <Trophy className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "hsl(var(--muted))" }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${progress * 100}%`, background: "var(--gradient-bloom)" }}
                  />
                </div>
                <p className="text-muted-foreground text-xs mt-1.5">
                  {Math.round(progress * 100)}% · 还有 {total - checkedLocations.length} 个地点等你探索
                </p>
              </div>

              {/* Song count pill */}
              {checkedLocations.length > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: "hsl(var(--primary)/0.15)", border: "1px solid hsl(var(--primary)/0.25)" }}>
                  <Music2 className="w-3 h-3 text-primary" />
                  <span className="text-primary text-xs font-medium">
                    解锁了 {[...new Set(checkedLocations.flatMap(l => l.songs.map(s => s.id)))].length} 首歌曲
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Mini Map */}
          <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid hsl(var(--glass-border))" }}>
            <div className="px-4 pt-4 pb-2 flex items-center gap-2" style={{ background: "hsl(var(--card))" }}>
              <MapPin className="w-4 h-4 text-primary" />
              <h2 className="text-foreground font-semibold text-sm">足迹地图</h2>
            </div>
            <div className="h-44">
              <Suspense fallback={<div className="w-full h-full animate-pulse" style={{ background: "hsl(var(--muted))" }} />}>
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
                  <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                  {LOCATIONS.map((loc) => (
                    <CircleMarker
                      key={loc.id}
                      center={[loc.lat, loc.lng]}
                      radius={hasCheckedIn(loc.id) ? 6 : 3}
                      pathOptions={{
                        fillColor: hasCheckedIn(loc.id) ? "#D45E8A" : "#8B5FBF",
                        color: "transparent",
                        fillOpacity: hasCheckedIn(loc.id) ? 0.9 : 0.35,
                      }}
                    />
                  ))}
                </MapContainer>
              </Suspense>
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="space-y-3">
            <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
              <Trophy className="w-4 h-4 text-primary" />
              成就徽章
            </h2>
            <div className="grid grid-cols-5 gap-3">
              {LOCATIONS.map((loc) => (
                <AchievementBadge key={loc.id} location={loc} unlocked={hasCheckedIn(loc.id)} size="sm" />
              ))}
            </div>
          </div>

          {/* Checkin History */}
          {checkins.length > 0 ? (
            <div className="space-y-3">
              <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
                <Footprints className="w-4 h-4 text-primary" />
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
                      className="w-full flex gap-3 rounded-2xl p-3.5 text-left transition-all hover:scale-[1.01]"
                      style={{ background: "var(--glass-bg)", border: "1px solid hsl(var(--glass-border))" }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "hsl(var(--primary)/0.35)")}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "hsl(var(--glass-border))")}
                    >
                      <img src={loc.cover} alt={loc.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-foreground font-semibold text-sm">{loc.name}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Music2 className="w-2.5 h-2.5 text-primary flex-shrink-0" />
                          <p className="text-muted-foreground text-xs truncate">《{loc.songs[0]?.name}》</p>
                        </div>
                        {checkin.content && (
                          <p className="text-muted-foreground text-xs mt-1 truncate">{checkin.content}</p>
                        )}
                        <p className="text-muted-foreground text-[10px] mt-1">
                          {new Date(checkin.createdAt).toLocaleDateString("zh-CN")}
                        </p>
                      </div>
                      {checkin.photos[0] && (
                        <img src={checkin.photos[0]} alt="" className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "var(--gradient-bloom)", boxShadow: "var(--shadow-bloom)", opacity: 0.6 }}>
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-display font-medium text-lg">旅程还未开始</p>
                <p className="text-muted-foreground text-sm mt-1">去地图上探索你的第一个音乐地标吧</p>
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
