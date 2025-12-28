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

// export default async function getFavorites() {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     console.error("Нет токена, пользователь не авторизован");
//     return [];
//   }

//   try {
//     const response = await fetch("/api/favorites", {
//       headers: {
//         "Authorization": `Bearer ${token}`,
//       },
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       console.error("Ошибка сервера при получении избранных:", data);
//       throw new Error("Не удалось загрузить избранные треки");
//     }

//     // теперь всегда массив треков
//     return data.favorites || [];
//   } catch (err) {
//     console.error("Ошибка при получении избранных:", err);
//     return [];
//   }
// }


// export default async function getFavorites(): Promise<number[]> {
//   const token = localStorage.getItem("token");
//   try {
//     const response = await fetch("/api/favorites", {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (!response.ok) {
//       throw new Error("Ошибка при получении избранных треков");
//     }

//     const favorites = (await response.json()) as number[];
//     console.log("Избранные id треков получены:", favorites);
//     return favorites;
//   } catch (err) {
//     console.error(err);
//     return [];
//   }
// }
