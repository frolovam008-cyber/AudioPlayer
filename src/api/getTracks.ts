import type { Track } from "../types/Track";

export default async function getTracks(): Promise<Track[]> {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Нет токена авторизации — пользователь не залогинен.");
  }

  const response = await fetch("/api/tracks", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error(`Ошибка загрузки треков: ${response.statusText}`);
  }
 
  const tracks = (await response.json()) as Track[];
  return tracks;
}
