import type { LoginResponse } from "../../types/LoginResponse";

export async function login(username: string, password: string): Promise<string> {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  });

  const data: LoginResponse = await response.json();

  if (!response.ok || !data.token) {
    throw new Error(data.message || "Ошибка при авторизации");
  }

  // Сохраняем токен
  localStorage.setItem("token", data.token);

  return data.token;
}
