import { SocialMediaData } from "@/types/SocialMedia";

export function mapYoutube(data: any): SocialMediaData {
  return {
    profile: {
      name: data.channel.name,
      username: data.channel.username,
      avatar: data.channel.thumbnail,
      totalViews: Number(data.channel.totalViews) || 0,
    },
    posts: data.videos.map((v: any) => ({
      id: v.id,
      title: v.title,
      thumbnail: v.thumbnail,
      views: Number(v.views) || 0,
      likes: 0,
    })),
  };
}

export function mapTiktok(data: any[]): SocialMediaData {
  const profile = data[0]?.authorMeta;

  return {
    profile: {
      name: profile?.name,
      username: profile?.name,
      avatar: profile?.avatar,
      totalViews: data.reduce((acc, item) => acc + item.playCount, 0),
    },
    posts: data.map((item) => ({
      id: item.id,
      title: item.text,
      thumbnail: item.videoMeta.coverUrl,
      views: item.playCount,
      url: item.webVideoUrl,
      likes: 0,
    })),
  };
}

export function mapInstagram(data: any): SocialMediaData {
  const posts = data.posts || [];

  return {
    profile: {
      name: data.profile.name,
      username: data.profile.username,
      avatar: data.profile.avatar_hd,
      totalViews: posts.reduce((acc: number, p: any) => acc + (p.views || 0), 0),
    },
    posts: posts.map((p: any) => ({
      id: p.id,
      title: p.caption,
      thumbnail: p.thumbnail,
      views: p.views || 0,
      likes: p.likes,
      url: p.link,
    })),
  };
}