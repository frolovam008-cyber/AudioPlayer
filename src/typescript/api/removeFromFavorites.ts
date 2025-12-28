export default async function removeFromFavorites(trackId: number) {
  const token = localStorage.getItem("token");
  if (!token) {
    console.error("Нет токена, пользователь не авторизован");
    return;
  }

  try {
    const response = await fetch(`/api/favorites`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ trackId }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Ошибка сервера при удалении:", data);
      throw new Error(`Ошибка при удалении трека ${trackId} из избранного`);
    }

    console.log("Трек удалён:", data);
    return data;
  } catch (err) {
    console.error(err);
  }
}



// export default async function removeFromFavorites(trackId: number | string) {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     console.error("Нет токена, пользователь не авторизован");
//     return;
//   }

//   // Преобразуем trackId к числу
//   const bodyObj = { trackId: Number(trackId) };
//   console.log("Отправляем в избранное:", bodyObj);

//   try {
//     const response = await fetch(`/api/favorites/${id}`, {
//       method: "DELETE",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       console.error("Ошибка сервера при удалении:", data);
//       throw new Error(`Ошибка при удалении трека ${id} из избранного`);
//     }

//     console.log("Трек удалён:", data);
//     return data;
//   } catch (err) {
//     console.error(err);
//   }
// }
