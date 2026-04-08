import SocialProfile from "@/components/ui/SocialProfile";
import SocialPostCard from "@/components/ui/SocialPostCard";
import { SocialMediaData } from "@/types/SocialMedia"

interface Props { data: SocialMediaData; theme?: "purple" | "yellow" | "red"; type: string; }

export default function SocialMediaCard({ data, type }: Props) {
  return (
    <div className="space-y-8 bg-white p-8 border-4 border-black shadow-[8px_8px_0px_#000]">

      <SocialProfile profile={data.profile} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.posts.map((post) => (
          <SocialPostCard key={post.id} post={post} type={type} />
        ))}
      </div>

    </div>
  );
}