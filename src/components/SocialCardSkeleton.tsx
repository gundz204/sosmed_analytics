// components/SocialCardSkeleton.tsx
import React from "react";
import Skeleton from "@/components/ui/Skeleton";

interface Props {
  withProfile?: boolean;
  totalItems?: number;
}

const SocialCardSkeleton: React.FC<Props> = ({
  withProfile = true,
  totalItems = 6,
}) => {
  return (
    <div className="space-y-8 bg-white p-8 border-4 border-black shadow-[8px_8px_0px_#000]">

      {/* PROFILE */}
      {withProfile && (
        <div className="border-4 border-black bg-gray-200 p-6 shadow-[6px_6px_0_black]">
          <div className="flex items-center gap-4">
            <Skeleton className="w-20 h-20 border-4 border-black" />

            <div className="flex flex-col gap-2">
              <Skeleton className="w-40 h-6" />
              <Skeleton className="w-28 h-4" />
              <Skeleton className="w-32 h-6 mt-2 border-2 border-black" />
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <Skeleton className="w-32 h-8 border-4 border-black" />
        <Skeleton className="w-20 h-8 border-4 border-black" />
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: totalItems }).map((_, i) => (
          <div
            key={i}
            className="border-4 border-black bg-white p-3 shadow-[6px_6px_0_black]"
          >
            <Skeleton className="w-full h-40 border-4 border-black mb-3" />

            <div className="flex flex-col gap-2">
              <Skeleton className="w-full h-4" />
              <Skeleton className="w-3/4 h-4" />
            </div>

            <Skeleton className="w-24 h-6 mt-3 border-2 border-black" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialCardSkeleton;