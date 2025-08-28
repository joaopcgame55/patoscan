import fs from "fs";
import path from "path";

export default function CapituloPage({ params }) {
  const { slug, cap } = params;
  const pastaCapitulo = path.join(process.cwd(), "public/mangas", slug, cap);

  let paginas = [];
  try {
    paginas = fs.readdirSync(pastaCapitulo).filter((file) =>
      [".jpg", ".jpeg", ".png", ".webp"].some((ext) => file.toLowerCase().endsWith(ext))
    );
  } catch (e) {
    console.error("Erro ao carregar capítulo:", e);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "10px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        {slug.replace("-", " ")} - Capítulo {cap}
      </h1>
      {paginas.length > 0 ? (
        paginas.map((pagina, i) => (
          <img key={i} src={`/mangas/${slug}/${cap}/${pagina}`} alt={`Página ${i + 1}`} style={{ width: "100%", maxWidth: "900px", height: "auto", display: "block", marginBottom: "0px" }} />
        ))
      ) : (
        <p>Capítulo não encontrado.</p>
      )}
    </div>
  );
}