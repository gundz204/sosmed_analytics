interface Props {
  profile: any;
}

export default function SocialProfile({ profile }: Props) {
  return (
    <div className="border-4 border-black p-6 shadow-[6px_6px_0_black]">
      <div className="flex items-center gap-4">
        <img
          src={`/api/image-proxy?url=${encodeURIComponent(profile.avatar)}`}
          className="w-20 h-20 border-4 border-black"
        />

        <div>
          <h1 className="text-2xl font-extrabold uppercase">
            {profile.name}
          </h1>

          <p className="font-semibold">{profile.username}</p>

          <div className="inline-block mt-2 bg-yellow-300 border-2 border-black px-2 py-1 font-extrabold">
            {profile.totalViews.toLocaleString()} views
          </div>
        </div>
      </div>
    </div>
  );
}