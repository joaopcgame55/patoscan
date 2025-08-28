import fs from "fs";
import path from "path";
import Link from "next/link";

export default function MangaPage({ params }) {
  const { slug } = params;
  const pastaManga = path.join(process.cwd(), "public/mangas", slug);

  let capitulos = [];
  if (fs.existsSync(pastaManga)) {
    capitulos = fs.readdirSync(pastaManga).filter(c => c !== "capa.jpg");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{slug.replace("-", " ")}</h1>
      {capitulos.length > 0 ? (
        capitulos.map((cap, i) => (
          <p key={i}>
            <Link href={`/manga/${slug}/${cap}`}>
              Capítulo {cap}
            </Link>
          </p>
        ))
      ) : (
        <p>Nenhum capítulo encontrado.</p>
      )}
    </div>
  );
}