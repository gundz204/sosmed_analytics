export const fetchTiktok = async (username: string) => {
  const API_KEY = process.env.NEXT_PUBLIC_TIKTOK_KEY!;
  const cleanUsername = username.replace("@", "");

  const response = await fetch(
    `https://api.apify.com/v2/acts/clockworks~tiktok-scraper/run-sync-get-dataset-items?token=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        profiles: [cleanUsername],
        resultsPerPage: 5,
        profileScrapeSections: ["videos"],
        profileSorting: "latest",
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil data TikTok");
  }

  const data = await response.json();

  return data;
};