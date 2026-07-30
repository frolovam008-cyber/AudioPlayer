import PlayerView from "../../components/player/PlayerView/_PlayerView";
import AudioPlayer from "./_AudioPlayer";

const playerView = new PlayerView();
const player = new AudioPlayer(playerView);

export { player, playerView };