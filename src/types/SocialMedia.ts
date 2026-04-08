export type SocialMediaData = {
  profile: {
    name: string;
    username: string;
    avatar: string;
    totalViews: number;
  };
  posts: {
    id: string;
    title: string;
    thumbnail: string;
    views: number;
    likes: number;
    url?: string;
  }[];
};