import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Music, MapPin, Users, Navigation, CheckCircle } from "lucide-react";
import { getLocationById } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";

export default function LocationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = id ? getLocationById(id) : null;
  const { hasCheckedIn, getCheckinsByLocation } = useCheckins();

  if (!location) {
    return (
      <div className="flex h-full items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">地点不存在</p>
          <button onClick={() => navigate("/")} className="text-primary text-sm underline underline-offset-4">返回地图</button>
        </div>
      </div>
    );
  }

  const checked = hasCheckedIn(location.id);
  const myCheckins = getCheckinsByLocation(location.id);
  const totalCount = location.checkinCount + myCheckins.length;

  const handleNavigate = () => {
    window.open(
      `https://uri.amap.com/marker?position=${location.lng},${location.lat}&name=${encodeURIComponent(location.name)}&src=musicmap`,
      "_blank"
    );
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Hero */}
      <div className="relative flex-shrink-0 h-60">
        <img src={location.cover} alt={location.name} className="w-full h-full object-cover" />
        {/* Multi-layer gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(var(--background)/0.3) 0%, hsl(var(--background)/0.95) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(var(--primary)/0.08) 0%, hsl(var(--accent)/0.08) 100%)" }} />

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center transition-all"
          style={{ background: "hsl(var(--background)/0.7)", backdropFilter: "blur(12px)", border: "1px solid hsl(var(--glass-border))" }}
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>

        {/* Checked badge */}
        {checked && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-semibold"
            style={{ background: "hsl(var(--checked)/0.85)", backdropFilter: "blur(8px)" }}>
            <CheckCircle className="w-3.5 h-3.5" />
            已打卡
          </div>
        )}

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h1 className="font-display font-bold text-foreground text-2xl leading-tight">{location.name}</h1>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">{location.city} · {location.country}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-5 space-y-5">

          {/* Songs Card */}
          <div className="rounded-2xl p-4 space-y-3" style={{ background: "var(--glass-bg)", border: "1px solid hsl(var(--glass-border))", backdropFilter: "blur(20px)" }}>
            <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
              <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: "var(--gradient-bloom)" }}>
                <Music className="w-3 h-3 text-white" />
              </div>
              关联歌曲
            </h2>
            <div className="space-y-3">
              {location.songs.map((song) => (
                <div key={song.id} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "hsl(var(--primary)/0.12)", border: "1px solid hsl(var(--primary)/0.2)" }}>
                    <Music className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-semibold text-sm">《{song.name}》</p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {song.artist}{song.album ? ` · ${song.album}` : ""} · {song.year}年
                    </p>
                  </div>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full text-primary" style={{ background: "hsl(var(--primary)/0.12)" }}>
                    {song.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Story */}
          <div className="space-y-2">
            <h2 className="text-foreground font-semibold text-sm">地点故事</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{location.description}</p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-2 py-3 border-y border-border/60">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">
              已有 <span className="text-foreground font-semibold">{totalCount.toLocaleString()}</span> 人在此打卡
            </span>
          </div>

          {/* My photos */}
          {myCheckins.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-foreground font-semibold text-sm">我的打卡记录</h2>
              {myCheckins.map((checkin) => (
                <div key={checkin.id} className="rounded-2xl p-4 space-y-3" style={{ background: "var(--glass-bg)", border: "1px solid hsl(var(--glass-border))" }}>
                  {checkin.content && <p className="text-foreground text-sm leading-relaxed">{checkin.content}</p>}
                  {checkin.photos.length > 0 && (
                    <div className={`grid gap-2 ${checkin.photos.length === 1 ? "grid-cols-1" : "grid-cols-3"}`}>
                      {checkin.photos.map((photo, idx) => (
                        <img key={idx} src={photo} alt="" className="w-full aspect-square object-cover rounded-xl" />
                      ))}
                    </div>
                  )}
                  <p className="text-muted-foreground text-xs">
                    {new Date(checkin.createdAt).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="h-4" />
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex-shrink-0 px-5 py-4 border-t border-border/60 flex gap-3" style={{ background: "hsl(var(--card)/0.9)", backdropFilter: "blur(20px)" }}>
        <button
          onClick={handleNavigate}
          className="flex-1 py-3 rounded-full border border-border text-foreground text-sm font-medium flex items-center justify-center gap-2 hover:border-primary/40 transition-all"
        >
          <Navigation className="w-4 h-4" />
          立即前往
        </button>
        <button
          onClick={() => navigate(`/checkin/${location.id}`)}
          disabled={checked}
          className="flex-1 py-3 rounded-full text-white text-sm font-semibold flex items-center justify-center gap-2 btn-bloom disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          style={!checked ? { background: "var(--gradient-bloom)" } : { background: "hsl(var(--muted))", color: "hsl(var(--muted-foreground))" }}
        >
          <CheckCircle className="w-4 h-4" />
          {checked ? "已打卡" : "去打卡"}
        </button>
      </div>
    </div>
  );
}
