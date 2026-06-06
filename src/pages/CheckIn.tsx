import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Camera, X, CheckCircle, Music, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLocationById } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";

type CheckinStep = "verify" | "form" | "success";

export default function CheckIn() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = id ? getLocationById(id) : null;
  const { addCheckin } = useCheckins();

  const [step, setStep] = useState<CheckinStep>("verify");
  const [verifying, setVerifying] = useState(false);
  const [content, setContent] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!location) {
    return (
      <div className="flex h-full items-center justify-center bg-background">
        <p className="text-muted-foreground">地点不存在</p>
      </div>
    );
  }

  const handleVerify = () => {
    setVerifying(true);
    if (!navigator.geolocation) {
      setTimeout(() => { setVerifying(false); setStep("form"); }, 1200);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (_pos) => {
        setVerifying(false);
        setStep("form"); // Allow check-in regardless (demo mode)
      },
      () => {
        setVerifying(false);
        setStep("form"); // GPS failed → allow anyway
      },
      { timeout: 5000 }
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.slice(0, 3 - photos.length).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        setPhotos((prev) => [...prev, result].slice(0, 3));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleSubmit = () => {
    addCheckin(location.id, content, photos);
    setStep("success");
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 flex items-center gap-3 px-4 pt-4 pb-3 border-b border-border">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-muted/60 border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-foreground font-bold text-base">打卡 · {location.name}</h1>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground text-xs">{location.city} · {location.country}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Step 1: GPS Verify */}
        {step === "verify" && (
          <div className="flex flex-col items-center justify-center h-full p-8 space-y-8">
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-accent/15 flex items-center justify-center animate-pulse">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-accent" />
                </div>
              </div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-foreground font-bold text-xl">验证位置</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                开启定位权限，验证你是否到达了<br />
                <span className="text-foreground font-medium">「{location.name}」</span>
              </p>
              <p className="text-muted-foreground text-xs">
                若无法到达，也可以直接演示打卡
              </p>
            </div>
            <div className="w-full space-y-3">
              <Button
                className="w-full bg-primary text-primary-foreground font-semibold hover:brightness-110"
                onClick={handleVerify}
                disabled={verifying}
              >
                {verifying ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    定位中…
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 mr-2" />
                    开启定位打卡
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="w-full border-border text-foreground"
                onClick={() => setStep("form")}
                disabled={verifying}
              >
                演示打卡（无需定位）
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Form */}
        {step === "form" && (
          <div className="p-4 space-y-5">
            {/* Location info */}
            <div className="flex gap-3 bg-card border border-border rounded-2xl p-3">
              <img
                src={location.cover}
                alt={location.name}
                className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-foreground font-semibold">{location.name}</p>
                {location.songs[0] && (
                  <div className="flex items-center gap-1 mt-1">
                    <Music className="w-3 h-3 text-primary" />
                    <span className="text-muted-foreground text-xs">《{location.songs[0].name}》</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 text-checked text-xs font-medium">
                <CheckCircle className="w-4 h-4" />
                到达
              </div>
            </div>

            {/* Text input */}
            <div className="space-y-2">
              <label className="text-foreground text-sm font-medium">打卡感想（选填）</label>
              <textarea
                className="w-full bg-card border border-border rounded-xl p-3 text-foreground text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
                rows={3}
                maxLength={100}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={`在「${location.name}」，我感受到了…`}
              />
              <div className="flex justify-end">
                <span className="text-muted-foreground text-xs">{content.length}/100</span>
              </div>
            </div>

            {/* Photos */}
            <div className="space-y-2">
              <label className="text-foreground text-sm font-medium">上传照片（最多3张）</label>
              <div className="grid grid-cols-4 gap-2">
                {photos.map((photo, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-border">
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-background/80 flex items-center justify-center"
                    >
                      <X className="w-3 h-3 text-foreground" />
                    </button>
                  </div>
                ))}
                {photos.length < 3 && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-xl border-2 border-dashed border-border flex items-center justify-center hover:border-primary/60 transition-colors"
                  >
                    <Camera className="w-5 h-5 text-muted-foreground" />
                  </button>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </div>
            </div>

            {/* Auto generated text */}
            <div className="bg-muted/40 border border-border rounded-xl p-3">
              <p className="text-muted-foreground text-xs leading-relaxed">
                打卡成功后将自动生成：<br />
                <span className="text-foreground font-medium">
                  「我在{location.name}完成打卡 · 《{location.songs[0]?.name}》」
                </span>
              </p>
            </div>

            <div className="h-4" />
          </div>
        )}

        {/* Step 3: Success */}
        {step === "success" && (
          <div className="flex flex-col items-center justify-center h-full p-8 space-y-8">
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-checked/15 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-checked/20 flex items-center justify-center animate-check-bounce">
                  <CheckCircle className="w-12 h-12 text-checked" />
                </div>
              </div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-foreground font-bold text-2xl">打卡成功！</h2>
              <p className="text-muted-foreground text-sm">
                我在<span className="text-foreground font-medium">「{location.name}」</span>完成打卡
              </p>
              {location.songs[0] && (
                <div className="flex items-center justify-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mt-2">
                  <Music className="w-3.5 h-3.5 text-primary" />
                  <span className="text-primary text-sm font-medium">《{location.songs[0].name}》</span>
                </div>
              )}
            </div>
            <div className="w-full space-y-3">
              <Button
                className="w-full bg-primary text-primary-foreground font-semibold hover:brightness-110"
                onClick={() => navigate("/profile")}
              >
                查看我的足迹
              </Button>
              <Button
                variant="outline"
                className="w-full border-border text-foreground"
                onClick={() => navigate("/")}
              >
                返回地图
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom button for form step */}
      {step === "form" && (
        <div className="flex-shrink-0 p-4 pt-3 border-t border-border bg-card/80 backdrop-blur-sm">
          <Button
            className="w-full bg-primary text-primary-foreground font-bold text-base py-6 hover:brightness-110"
            onClick={handleSubmit}
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            完成打卡
          </Button>
        </div>
      )}
    </div>
  );
}
