export async function register(username: string, password: string): Promise<void> {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Ошибка регистрации");
  }

  console.log("Пользователь зарегистрирован:", data.user);
}