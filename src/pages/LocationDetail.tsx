import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Music, MapPin, Users, Navigation, Camera, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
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
          <Button variant="outline" onClick={() => navigate("/")}>返回地图</Button>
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
      {/* Hero Image */}
      <div className="relative flex-shrink-0 h-56">
        <img
          src={location.cover}
          alt={location.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-card)]" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-background/70 backdrop-blur-sm border border-border/60 flex items-center justify-center text-foreground hover:bg-background/90 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Checked badge */}
        {checked && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-checked/90 backdrop-blur-sm text-checked-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
            <CheckCircle className="w-3.5 h-3.5" />
            已打卡
          </div>
        )}

        {/* Location name on image */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h1 className="text-foreground font-bold text-2xl">{location.name}</h1>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">{location.city} · {location.country}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-5">

          {/* Songs */}
          <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
            <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
              <Music className="w-4 h-4 text-primary" />
              关联歌曲
            </h2>
            <div className="space-y-2">
              {location.songs.map((song) => (
                <div key={song.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <Music className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-medium text-sm">《{song.name}》</p>
                    <p className="text-muted-foreground text-xs">
                      {song.artist}
                      {song.album ? ` · ${song.album}` : ""}
                      {" · "}
                      {song.year}年
                    </p>
                  </div>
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
          <div className="flex items-center gap-2 py-3 border-y border-border">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">
              已有 <span className="text-foreground font-semibold">{totalCount.toLocaleString()}</span> 人在此打卡
            </span>
          </div>

          {/* My Photos */}
          {myCheckins.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-foreground font-semibold text-sm flex items-center gap-2">
                <Camera className="w-4 h-4 text-primary" />
                我的打卡照片
              </h2>
              {myCheckins.map((checkin) => (
                <div key={checkin.id} className="bg-card border border-border rounded-2xl p-3 space-y-2">
                  {checkin.content && (
                    <p className="text-foreground text-sm">{checkin.content}</p>
                  )}
                  {checkin.photos.length > 0 && (
                    <div className={`grid gap-2 ${checkin.photos.length === 1 ? "grid-cols-1" : "grid-cols-3"}`}>
                      {checkin.photos.map((photo, idx) => (
                        <img
                          key={idx}
                          src={photo}
                          alt={`打卡照片 ${idx + 1}`}
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  )}
                  <p className="text-muted-foreground text-xs">
                    {new Date(checkin.createdAt).toLocaleDateString("zh-CN", {
                      year: "numeric", month: "long", day: "numeric"
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Bottom padding */}
          <div className="h-4" />
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex-shrink-0 p-4 pt-3 border-t border-border bg-card/80 backdrop-blur-sm flex gap-3">
        <Button
          variant="outline"
          className="flex-1 border-border text-foreground"
          onClick={handleNavigate}
        >
          <Navigation className="w-4 h-4 mr-2" />
          立即前往
        </Button>
        <Button
          className="flex-1 bg-primary text-primary-foreground font-semibold hover:brightness-110 disabled:opacity-50"
          onClick={() => navigate(`/checkin/${location.id}`)}
          disabled={checked}
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          {checked ? "已打卡" : "去打卡"}
        </Button>
      </div>
    </div>
  );
}
