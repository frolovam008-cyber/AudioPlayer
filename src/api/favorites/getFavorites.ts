export default async function getFavorites() {
  const token = localStorage.getItem("token");
  if (!token) {
    console.error("Нет токена, пользователь не авторизован");
    return [];
  }

  try {
    const response = await fetch("/api/favorites", {
      headers: { "Authorization": `Bearer ${token}` },
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Ошибка сервера при получении избранных:", data);
      throw new Error("Не удалось загрузить избранные треки");
    }

    // сервер сразу отдаёт массив треков
    return data; 
  } catch (err) {
    console.error("Ошибка при получении избранных:", err);
    return [];
  }
}

