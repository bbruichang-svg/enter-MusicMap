import { useNavigate } from "react-router-dom";
import { Music, MapPin, Users, ChevronRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Location } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";

interface LocationCardProps {
  location: Location;
  onClose: () => void;
}

export default function LocationCard({ location, onClose }: LocationCardProps) {
  const navigate = useNavigate();
  const { hasCheckedIn, checkins } = useCheckins();
  const checked = hasCheckedIn(location.id);
  const locationCheckins = checkins.filter((c) => c.locationId === location.id);
  const totalCount = location.checkinCount + locationCheckins.length;

  return (
    <div className="animate-card-slide-up bg-card/95 backdrop-blur-2xl border-t border-white/10 rounded-t-3xl p-5 shadow-card">
      {/* Handle */}
      <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ background: "hsl(var(--border))" }} />

      <div className="flex gap-4">
        {/* Cover */}
        <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 relative shadow-card">
          <img src={location.cover} alt={location.name} className="w-full h-full object-cover" />
          {checked && (
            <div className="absolute inset-0 bg-checked/40 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-checked" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-lg text-foreground leading-tight truncate">
                {location.name}
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground text-xs truncate">{location.city} · {location.country}</span>
              </div>
            </div>
            {checked && (
              <span className="flex-shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-checked/15 text-checked border border-checked/20">
                已打卡
              </span>
            )}
            {location.isHot && !checked && (
              <span className="flex-shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/25">
                热门
              </span>
            )}
          </div>

          {/* Songs */}
          <div className="mt-2.5 space-y-1.5">
            {location.songs.slice(0, 2).map((song) => (
              <div key={song.id} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md bg-primary/15 flex items-center justify-center flex-shrink-0">
                  <Music className="w-2.5 h-2.5 text-primary" />
                </div>
                <span className="text-foreground text-sm font-medium truncate">《{song.name}》</span>
                <span className="text-muted-foreground text-xs flex-shrink-0">{song.year}</span>
              </div>
            ))}
          </div>

          {/* Checkin count */}
          <div className="flex items-center gap-1.5 mt-2">
            <Users className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground text-xs">{totalCount.toLocaleString()} 人到访</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={onClose}
          className="flex-1 py-2.5 rounded-full border border-white/12 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-white/20 transition-all"
        >
          关闭
        </button>
        <button
          onClick={() => navigate(`/location/${location.id}`)}
          className="flex-1 py-2.5 rounded-full text-white text-sm font-semibold flex items-center justify-center gap-1.5 btn-bloom"
          style={{ background: "var(--gradient-bloom)" }}
        >
          查看详情 <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
