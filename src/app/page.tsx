"use client";

import SearchHeader from "@/components/SearchHeader";
import SocialMediaCard from "@/components/SocialMediaCard";
import SocialCardSkeleton from "@/components/SocialCardSkeleton";
import { useSocialMedia } from "@/hooks/useSocialMedia";
import { mapYoutube, mapTiktok, mapInstagram } from "@/utils/SocialMediaMaper"

export default function Home() {
  const {
    inputs,
    data,
    loading,
    error,
    handleChange,
    handleSearch,
  } = useSocialMedia();

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center py-12 font-sans">
      <main className="w-full max-w-4xl px-6 flex flex-col gap-8">

        {/* HEADER */}
        <SearchHeader
          inputs={inputs}
          loading={loading}
          error={error}
          handleChange={handleChange}
          handleSearch={handleSearch}
        />

        {/* RESULT */}
        <div className="flex flex-col gap-8">
          {/* TikTok */}
          {loading && <SocialCardSkeleton />}
          {!loading && data.tiktok && <SocialMediaCard data={mapTiktok(data.tiktok)} type="tiktok" />}

          {/* Instagram */}
          {loading && <SocialCardSkeleton />}
          {!loading && data.instagram && <SocialMediaCard data={mapInstagram(data.instagram)} type="instagram" />}

          {/* YouTube (kalau gak butuh profile) */}
          {loading && <SocialCardSkeleton withProfile={false} />}
          {!loading && data.youtube && <SocialMediaCard data={mapYoutube(data.youtube)} type="youtube" />}
        </div>

      </main>
    </div>
  );
}