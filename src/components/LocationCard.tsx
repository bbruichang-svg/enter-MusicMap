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
    <div className="animate-card-slide-up bg-card border border-border rounded-t-2xl p-5 pb-safe">
      {/* Handle */}
      <div className="w-10 h-1 bg-muted rounded-full mx-auto mb-4" />

      <div className="flex gap-4">
        {/* Cover */}
        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative">
          <img
            src={location.cover}
            alt={location.name}
            className="w-full h-full object-cover"
          />
          {checked && (
            <div className="absolute inset-0 bg-checked/40 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-checked" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-foreground font-bold text-lg leading-tight">
                {location.name}
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-muted-foreground text-xs">{location.city} · {location.country}</span>
              </div>
            </div>
            {checked && (
              <span className="flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-checked/20 text-checked">
                已打卡
              </span>
            )}
            {location.isHot && !checked && (
              <span className="flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-hot/20 text-hot">
                热门
              </span>
            )}
          </div>

          {/* Songs */}
          <div className="mt-2 space-y-1">
            {location.songs.slice(0, 2).map((song) => (
              <div key={song.id} className="flex items-center gap-1.5">
                <Music className="w-3 h-3 text-primary flex-shrink-0" />
                <span className="text-foreground text-sm font-medium truncate">《{song.name}》</span>
                <span className="text-muted-foreground text-xs flex-shrink-0">{song.year}</span>
              </div>
            ))}
          </div>

          {/* Checkin count */}
          <div className="flex items-center gap-1 mt-2">
            <Users className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground text-xs">{totalCount.toLocaleString()} 人已打卡</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4">
        <Button
          variant="outline"
          className="flex-1 border-border text-foreground"
          onClick={onClose}
        >
          关闭
        </Button>
        <Button
          className="flex-1 bg-primary text-primary-foreground hover:brightness-110 font-semibold"
          onClick={() => navigate(`/location/${location.id}`)}
        >
          查看详情 <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
