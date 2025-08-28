import fs from "fs";
import path from "path";

const usersPath = path.join(process.cwd(), "database/users.json");

export function loginUser(email, senha) {
  if (!fs.existsSync(usersPath)) return { success: false, message: "Nenhum usuário cadastrado" };
  const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
  const user = users.find(u => u.email === email && u.senha === senha);
  if (user) return { success: true, user };
  return { success: false, message: "Email ou senha incorretos" };
}