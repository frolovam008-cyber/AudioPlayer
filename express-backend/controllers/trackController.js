const { tracks } = require("../data/tracks");
const User = require("../models/User");

const getTracks = (req, res) => {
  res.json(tracks);
};

const addToFavorites = (req, res) => {
  const { trackId } = req.body;
  const username = req.user.username;
  console.log("Добавляем для:", username, "ID:", trackId);
  User.addFavorite(username, trackId);
  console.log("Текущие избранные:", User.getFavorites(username));
  res.json({ message: "композиция добавлена в избранное" });
};

const removeFromFavorites = (req, res) => {
  const { trackId } = req.body;
  const username = req.user.username;

  User.removeFavorite(username, trackId);
  res.json({ message: "композиция убрана из избранного" });
};

const getFavorites = (req, res) => {
  const username = req.user.username;
  const favoriteTracks = User.getFavorites(username);
  console.log("Запрашивает избранное:", username, favoriteTracks);

  const favoriteTrackDetails = tracks.filter((track) =>
    favoriteTracks.includes(track.id)
  );
  res.json(favoriteTrackDetails);
};

module.exports = {
  getTracks,
  addToFavorites,
  removeFromFavorites,
  getFavorites,
};
