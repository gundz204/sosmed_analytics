interface Props {
  post: any;
  type: string;
}

export default function SocialPostCard({ post, type }: Props) {
  const renderViews = () => {
    if (type === "instagram") {
      return post.views > 0
        ? `${post.views.toLocaleString()} views`
        : `${post.likes.toLocaleString()} likes`;
    }
    return `${post.views.toLocaleString()} views`;
  };

  return (
    <a
      href={post.url}
      target="_blank"
      className="border-4 border-black bg-white p-3 shadow-[6px_6px_0_black]
      hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
    >
      <img
        src={`/api/image-proxy?url=${encodeURIComponent(post.thumbnail)}`}
        className="border-4 border-black mb-3 w-full"
      />

      <p className="font-bold text-sm line-clamp-2">
        {post.title}
      </p>

      <div className="inline-block mt-2 bg-yellow-300 border-2 border-black px-2 py-1 font-bold">
        {renderViews()}
      </div>
    </a>
  );
}