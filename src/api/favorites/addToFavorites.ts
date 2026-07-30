export default async function addToFavorites(trackId: number | string) {
  const token = localStorage.getItem("token");
  if (!token) {
    console.error("Нет токена, пользователь не авторизован");
    return;
  }

  // Преобразуем trackId к числу
  const bodyObj = { trackId: Number(trackId) };
  console.log("Отправляем в избранное:", bodyObj);

  try {
    const response = await fetch("/api/favorites", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(bodyObj),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Ошибка сервера при добавлении:", data);
      throw new Error(`Ошибка при добавлении трека ${trackId} в избранное`);
    }

    console.log(data.message);
    return data;
  } catch (err) {
    console.error(err);
  }
}
