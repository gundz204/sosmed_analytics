export const fetchYoutube = async (query: string) => {
  const encodedQuery = encodeURIComponent(query);
  const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_KEY!;

  // 1. SEARCH CHANNEL
  const searchRes = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodedQuery}&key=${API_KEY}`
  );

  if (!searchRes.ok) throw new Error("Gagal search channel");

  const searchData = await searchRes.json();

  if (!searchData.items?.length) {
    throw new Error("Channel tidak ditemukan");
  }

  const channelId = searchData.items[0].id.channelId;

  // 2. CHANNEL DETAIL
  const channelRes = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&id=${channelId}&key=${API_KEY}`
  );

  if (!channelRes.ok) throw new Error("Gagal ambil channel");

  const channelData = await channelRes.json();
  const channel = channelData.items?.[0];

  if (!channel) throw new Error("Data channel tidak ditemukan");

  const uploadsPlaylistId =
    channel.contentDetails.relatedPlaylists.uploads;

  // 3. VIDEO LIST
  const videoListRes = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=5&key=${API_KEY}`
  );

  if (!videoListRes.ok) throw new Error("Gagal ambil video list");

  const videoListData = await videoListRes.json();

  const videoIds = videoListData.items?.map(
    (item: any) => item.snippet.resourceId.videoId
  ) || [];

  if (videoIds.length === 0) {
    return {
      channel: {
        id: channel.id,
        name: channel.snippet.title,
        username: channel.snippet.customUrl || "N/A",
        thumbnail: channel.snippet.thumbnails.high.url,
        totalViews: channel.statistics.viewCount,
      },
      videos: [],
    };
  }

  // 4. VIDEO DETAIL
  const videoRes = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoIds.join(",")}&key=${API_KEY}`
  );

  if (!videoRes.ok) throw new Error("Gagal ambil video detail");

  const videoData = await videoRes.json();

  return {
    channel: {
      id: channel.id,
      name: channel.snippet.title,
      username: channel.snippet.customUrl || "N/A",
      thumbnail: channel.snippet.thumbnails.high.url,
      totalViews: channel.statistics.viewCount,
    },
    videos: videoData.items.map((v: any) => ({
      id: v.id,
      title: v.snippet.title,
      thumbnail: v.snippet.thumbnails.high.url,
      views: Number(v.statistics.viewCount) || 0,
    })),
  };
};