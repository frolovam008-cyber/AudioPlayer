export async function getUserProfile() {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, пользователь не авторизован");

  //  тут запрос на сервер, пока сделаем заглушку
  return {
    id: 1,
    name: "Marina",
    avatar: "/assets/images/profile/marina.jpg" 
  };
}