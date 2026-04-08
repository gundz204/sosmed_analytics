export const fetchInstagram = async (username: string) => {
  const API_KEY = process.env.NEXT_PUBLIC_INSTAGRAM_KEY!
  const cleanUsername = username.replace("@", "");

  const response = await fetch(
    `https://www.searchapi.io/api/v1/search?api_key=${API_KEY}&engine=instagram_profile&username=${cleanUsername}`
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil data Instagram");
  }

  const data = await response.json();

  return data;
};