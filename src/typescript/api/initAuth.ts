// import { login } from "./login";
// import { register } from "./register";

// const username = "user1";
// const password = "securepassword";

// export default async function initAuth() {
//   try {
//     // пробуем сразу войти
//     let token = await login(username, password);
//     localStorage.setItem("token", token);
//     console.log("Вход успешен:", token);
//   } catch (err) {
//     console.warn("Не удалось войти, пробуем зарегистрировать:", err);

//     // если логин не сработал → создаём пользователя
//     await register(username, password);

//     // и снова логинимся
//     const token = await login(username, password);
//     localStorage.setItem("token", token);
//     console.log("Пользователь создан и вошли:", token);
//   }
// }

// import { login } from "./login";
// import { register } from "./register";
// import { getUserProfile } from "./getUserProfile";

// const username = "user1";
// const password = "securepassword";

// export default async function initAuth() {
//   let token = localStorage.getItem("token");

//   try {
//     if (!token) {
//       // если нет токена — пробуем войти
//       token = await login(username, password);
//       localStorage.setItem("token", token);
//     }
//   } catch (err) {
//     console.warn("Не удалось войти, пробуем зарегистрировать:", err);

//     // если логин не сработал → создаём пользователя
//     await register(username, password);

//     // и снова логинимся
//     token = await login(username, password);
//     localStorage.setItem("token", token);
//   }

//   // --- сразу получаем профиль ---
//   const user = await getUserProfile();
//   return user; // { id, name, avatar }
// }

import { login } from "./login";
import { register } from "./register";
import { getUserProfile } from "./getUserProfile";

const username = "user1";
const password = "securepassword";

async function getValidToken() {
  let token = localStorage.getItem("token");

  // если токена нет → сразу логинимся
  if (!token) {
    token = await login(username, password);
    localStorage.setItem("token", token);
    return token;
  }

  // проверим токен: работает ли он?
  try {
    await getUserProfile(); // если вернётся без ошибок → токен годен
    return token;
  } catch (err: any) {
    console.warn("Старый токен невалиден, логинимся заново…");
    token = await login(username, password);
    localStorage.setItem("token", token);
    return token;
  }
}

export default async function initAuth() {
  let token: string;

  try {
    token = await getValidToken();
  } catch (err) {
    console.warn("Не удалось войти, пробуем зарегистрировать:", err);

    // если логин не сработал → создаём пользователя
    await register(username, password);

    // и снова логинимся
    token = await login(username, password);
    localStorage.setItem("token", token);
  }

  // --- теперь токен точно валидный ---
  const user = await getUserProfile();
  return user;
}

