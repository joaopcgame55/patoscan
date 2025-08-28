import { useState } from "react";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import { loginUser } from "../lib/auth";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginUser(email, senha);
    if (result.success) {
      router.push("/perfil");
    } else {
      setErro(result.message);
    }
  };

  return (
    <div>
      <Navbar />
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "50px auto", display: "flex", flexDirection: "column" }}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ marginBottom: "10px", padding: "8px" }} />
        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ marginBottom: "10px", padding: "8px" }} />
        <button type="submit" style={{ padding: "10px", backgroundColor: "blue", color: "#fff" }}>Entrar</button>
        {erro && <p style={{ color: "red" }}>{erro}</p>}
      </form>
    </div>
  );
}