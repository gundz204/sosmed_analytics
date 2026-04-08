"use client";

import { useState } from "react";
import { fetchYoutube } from "@/services/youtube.service";
import { fetchTiktok } from "@/services/tiktok.service";
import { fetchInstagram } from "@/services/instagram.service";

export const useSocialMedia = () => {
  const [cache, setCache] = useState<{
    tiktok: Record<string, any>;
    instagram: Record<string, any>;
    youtube: Record<string, any>;
  }>({
    tiktok: {},
    instagram: {},
    youtube: {},
  });

  const [inputs, setInputs] = useState({
    tiktok: "",
    instagram: "",
    youtube: "",
  });

  const [data, setData] = useState({
    tiktok: null as any[] | null,
    instagram: null as any | null,
    youtube: null as any | null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (
    platform: "tiktok" | "instagram" | "youtube",
    value: string
  ) => {
    setInputs((prev) => ({ ...prev, [platform]: value }));
  };

  const handleSearch = async (forceRefresh = false) => {
  if (!inputs.tiktok && !inputs.instagram && !inputs.youtube) {
    setError(true);
    setTimeout(() => setError(false), 1500);
    return;
  }

  setLoading(true);

  try {
    // 🔵 TIKTOK
    if (inputs.tiktok) {
      const username = inputs.tiktok.replace("@", "");

      if (!forceRefresh && cache.tiktok[username]) {
        setData((prev) => ({
          ...prev,
          tiktok: cache.tiktok[username],
        }));
      } else {
        const result = await fetchTiktok(username);

        setCache((prev) => ({
          ...prev,
          tiktok: { ...prev.tiktok, [username]: result },
        }));

        setData((prev) => ({
          ...prev,
          tiktok: result,
        }));
      }
    }

    // 🟣 INSTAGRAM
    if (inputs.instagram) {
      const username = inputs.instagram.replace("@", "");

      if (!forceRefresh && cache.instagram[username]) {
        setData((prev) => ({
          ...prev,
          instagram: cache.instagram[username],
        }));
      } else {
        const result = await fetchInstagram(username);

        setCache((prev) => ({
          ...prev,
          instagram: { ...prev.instagram, [username]: result },
        }));

        setData((prev) => ({
          ...prev,
          instagram: result,
        }));
      }
    }

    // 🔴 YOUTUBE
    if (inputs.youtube) {
      const key = inputs.youtube;

      if (!forceRefresh && cache.youtube[key]) {
        setData((prev) => ({
          ...prev,
          youtube: cache.youtube[key],
        }));
      } else {
        const result = await fetchYoutube(key);

        setCache((prev) => ({
          ...prev,
          youtube: { ...prev.youtube, [key]: result },
        }));

        setData((prev) => ({
          ...prev,
          youtube: result,
        }));
      }
    }
  } catch (err) {
    console.error(err);
    alert("Terjadi kesalahan saat mengambil data.");
  } finally {
    setLoading(false);
  }
};

  return {
    inputs,
    data,
    loading,
    error,
    handleChange,
    handleSearch,
  };
};