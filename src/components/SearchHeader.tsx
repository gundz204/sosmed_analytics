"use client";

import Input from "@/components/ui/Input";

interface Props {
  inputs: {
    tiktok: string;
    instagram: string;
    youtube: string;
  };
  loading: boolean;
  error: boolean;
  handleChange: (
    field: "tiktok" | "instagram" | "youtube",
    value: string
  ) => void;
  handleSearch: (forceRefresh?: boolean) => void;
}

export default function SearchHeader({
  inputs,
  loading,
  error,
  handleChange,
  handleSearch,
}: Props) {
  return (
    <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_#000]">
      <h1 className="text-3xl font-extrabold mb-2">
        Social Media Analytics
      </h1>

      <p className="text-gray-700 mb-6 font-medium">
        Masukkan username untuk melihat statistik profil dan postingan terbaru.
      </p>

      <div className="flex flex-col gap-4">

        <Input
          placeholder="@tiktok"
          value={inputs.tiktok}
          onChange={(val) => handleChange("tiktok", val)}
          onEnter={handleSearch}
          color="blue"
        />

        <Input
          placeholder="@instagram"
          value={inputs.instagram}
          onChange={(val) => handleChange("instagram", val)}
          onEnter={handleSearch}
          color="pink"
        />

        <Input
          placeholder="Channel YouTube"
          value={inputs.youtube}
          onChange={(val) => handleChange("youtube", val)}
          onEnter={handleSearch}
          color="red"
        />

        <div className="flex gap-3">
          {/* SEARCH */}
          <button
            onClick={() => handleSearch()}
            disabled={loading}
            className="flex-1 h-14 mt-2 bg-blue-500 text-white font-extrabold text-lg
    border-4 border-black shadow-[6px_6px_0px_#000]
    hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none
    transition-all disabled:opacity-50"
          >
            {loading ? "Mencari..." : "Cari Semua"}
          </button>

          {/* REFRESH */}
          <button
            onClick={() => handleSearch(true)}
            disabled={loading}
            className="h-14 mt-2 px-4 bg-yellow-400 font-extrabold text-lg
    border-4 border-black shadow-[6px_6px_0px_#000]
    hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none
    transition-all disabled:opacity-50"
          >
            🔄
          </button>
        </div>

        {error && (
          <p className="text-red-500 font-semibold">
            Isi minimal satu input!
          </p>
        )}
      </div>
    </div>
  );
}