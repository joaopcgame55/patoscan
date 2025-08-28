import Navbar from "../components/Navbar";
import "../globals.css";

export const metadata = {
  title: "PatoScan 🦆",
  description: "Site de leitura de mangás",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}