import Link from "next/link";

export default function CardManga({ slug, capa }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", overflow: "hidden", margin: "10px", width: "200px" }}>
      <Link href={`/manga/${slug}`}>
        <img src={`/mangas/${slug}/${capa}`} alt={slug} style={{ width: "100%", height: "300px", objectFit: "cover" }} />
        <h3 style={{ textAlign: "center", padding: "10px" }}>{slug.replace(/-/g, " ")}</h3>
      </Link>
    </div>
  );
}