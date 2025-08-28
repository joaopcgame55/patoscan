import Link from "next/link";

export default function Navbar({ user }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px", backgroundColor: "#222", color: "#fff" }}>
      <div>
        <Link href="/"><strong>PatoScan 🦆</strong></Link>
      </div>
      <div>
        <Link href="/">Home</Link> |{" "}
        <Link href="/vip">VIP</Link> |{" "}
        {user ? (
          <Link href="/perfil">Perfil</Link>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}