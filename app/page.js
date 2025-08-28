import fs from "fs";
import path from "path";
import CardManga from "../components/CardManga";

export default function Home() {
  const pastaMangas = path.join(process.cwd(), "public/mangas");
  let mangas = [];
  try {
    mangas = fs.readdirSync(pastaMangas).filter(m => fs.existsSync(path.join(pastaMangas, m, "capa.jpg")));
  } catch (e) {
    console.error(e);
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", padding: "20px" }}>
      {mangas.map((manga, i) => (
        <CardManga key={i} slug={manga} capa="capa.jpg" />
      ))}
    </div>
  );
}