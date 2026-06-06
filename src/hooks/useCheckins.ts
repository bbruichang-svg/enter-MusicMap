import { useState, useCallback } from "react";

export interface Checkin {
  id: string;
  locationId: string;
  content: string;
  photos: string[]; // base64
  createdAt: string;
}

const STORAGE_KEY = "music-map-checkins";

function loadCheckins(): Checkin[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCheckins(checkins: Checkin[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checkins));
}

export function useCheckins() {
  const [checkins, setCheckins] = useState<Checkin[]>(loadCheckins);

  const hasCheckedIn = useCallback(
    (locationId: string) => checkins.some((c) => c.locationId === locationId),
    [checkins]
  );

  const addCheckin = useCallback(
    (locationId: string, content: string, photos: string[]) => {
      const newCheckin: Checkin = {
        id: Date.now().toString(),
        locationId,
        content,
        photos,
        createdAt: new Date().toISOString(),
      };
      const updated = [...checkins, newCheckin];
      setCheckins(updated);
      saveCheckins(updated);
      return newCheckin;
    },
    [checkins]
  );

  const getCheckinsByLocation = useCallback(
    (locationId: string) => checkins.filter((c) => c.locationId === locationId),
    [checkins]
  );

  return { checkins, hasCheckedIn, addCheckin, getCheckinsByLocation };
}
