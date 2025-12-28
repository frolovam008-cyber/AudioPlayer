import type { Track } from "../types/Track";

const AUDIO_FOLDER = "/assets/audio";
const IMAGE_FOLDER = "/assets/images/tracks";

export const DEFAULT_IMAGE = "/assets/images/tracks/default.jpg";
export const DEFAULT_AUDIO = "/assets/audio/default.mp3";

function randomDate(start: Date, end: Date): string {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  ).toISOString();
}

async function fileExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

/**Добавляем к трекам пути, дату и флаг избранного*/
export async function addedTracks(
  tracks: Track[],
  favorites: number[] // ← массив id из избранного
): Promise<Track[]> {
  const start = new Date(2025, 7, 1);
  const end = new Date();

  const result: Track[] = [];

  for (const track of tracks) {
    const audioUrl = `${AUDIO_FOLDER}/${track.id}.mp3`;
    const imageUrl = `${IMAGE_FOLDER}/${track.id}.jpg`;

    result.push({
      ...track,
      track_url: (await fileExists(audioUrl)) ? audioUrl : DEFAULT_AUDIO,
      image_url: (await fileExists(imageUrl)) ? imageUrl : DEFAULT_IMAGE,
      created_at: randomDate(start, end),
      is_favorite: favorites.includes(track.id), // ← вот здесь проставляем
    });
  }

  return result;
}



// import type { Track } from "../types/Track";

// const AUDIO_FOLDER = "/assets/audio";   // public/assets/audio
// const IMAGE_FOLDER = "/assets/images/tracks"; // public/assets/images

// export const DEFAULT_IMAGE = "/assets/images/tracks/default.jpg";
// export const DEFAULT_AUDIO = "/assets/audio/default.mp3";

// function randomDate(start: Date, end: Date): string {
//   return new Date(
//     start.getTime() + Math.random() * (end.getTime() - start.getTime())
//   ).toISOString();
// }

// /**
//  * Проверяет, доступен ли файл в public (возвращает true/false)
//  */
// async function fileExists(url: string): Promise<boolean> {
//   try {
//     const res = await fetch(url, { method: "HEAD" });
//     return res.ok;
//   } catch {
//     return false;
//   }
// }

// /**
//  * Добавляем к трекам пути и дату
//  */
// export async function addedTracks(tracks: Track[]): Promise<Track[]> {
//   const start = new Date(2025, 7, 1);
//   const end = new Date();

//   const result: Track[] = [];

//   for (const track of tracks) {
//     const audioUrl = `${AUDIO_FOLDER}/${track.id}.mp3`;
//     const imageUrl = `${IMAGE_FOLDER}/${track.id}.jpg`;

//     result.push({
//       ...track,
//       track_url: (await fileExists(audioUrl)) ? audioUrl : DEFAULT_AUDIO,
//       image_url: (await fileExists(imageUrl)) ? imageUrl : DEFAULT_IMAGE,
//       created_at: randomDate(start, end),
//     });
//   }

//   return result;
// }


