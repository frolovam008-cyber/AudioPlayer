import "../../style.scss";
import "virtual:svg-icons-register";
import { el } from "redom";
import { createPlayer} from "../umGame/createPlayer";
import { createCategory } from "../umGame/createCategory";
import type { UmTrack } from "../types/UmTrack";

export function UMgamePage() {
  const page = el("div.game.container");

  const tracksDisney: UmTrack[] = [
    {
      id: 1,
      title: "Track 1",
      urlSong: "assets/um_audio/um_tracks/disney/Darkwing_Duck_song.mp3",
      urlMinus: "/assets/um_audio/um_tracks/disney/Darkwing_Duck_minus.mp3",
    },
    {
      id: 2,
      title: "Track 2",
      urlSong: "/assets/um_audio/um_tracks/disney/Gardemaryny_song.mp3",
      urlMinus: "assets/um_audio/um_tracks/disney/Gardemariny_minus.mp3",
    },
        {
      id: 2,
      title: "Track 2",
      urlSong: "/assets/um_audio/um_tracks/disney/Gardemaryny_song.mp3",
      urlMinus: "assets/um_audio/um_tracks/disney/Gardemariny_minus.mp3",
    },
  ];

  const tracksCartoons: UmTrack[] = [
    {
      id: 3,
      title: "Track 3",
      urlSong:
        "/assets/um_audio/um_tracks/disney/Marimade_Under_The_Sea_song.mp3",
      urlMinus:
        "/assets/um_audio/um_tracks/disney/Marimade_Under_The_Sea_minus.mp3",
    },
  ];

  const playerControls = createPlayer();

  page.append(
    createCategory("Дисней", tracksDisney, playerControls),
    createCategory("Мультфильмы", tracksCartoons, playerControls),
    playerControls.player
  );

  return page;
}
