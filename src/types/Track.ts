// export interface Track {
//   id: number;
//   title: string;
//   artist: string;
//   album?: string;
//   created_at: string;   // ISO-строка даты
//   duration: number; // минуты с дробной частью, напр. 9.36
//   size_mb: number;
//   encoded_audio?: string;
//   image_url?: string;   // путь к картинке
//   track_url?: string;    // ссылка на трек
//   is_favorite?: boolean; // true если в избранном
// }
export interface Track {
  id: number;
  title: string;
  artist: string;
  album?: string;

  created_at: string;

  duration: number;
  size_mb: number;

  audioUrl: string; // 👈 ВМЕСТО track_url

  imageUrl?: string; // 👈 вместо image_url

  isFavorite?: boolean;
}