import Link from "next/link";

const categories = [
  { name: "Fashion", slug: "fashion", emoji: "👗" },
  { name: "Tech", slug: "tech", emoji: "📱" },
  { name: "Home", slug: "home", emoji: "🏠" },
  { name: "Gifts", slug: "gifts", emoji: "🎁" },
];

const products = [
  { id: "1", name: "Viral LED Decor", price: 3750, category: "home" },
  { id: "2", name: "Minimal Wallet", price: 2990, category: "fashion" },
];

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>SHOP WITH GENIE</h1>
        <span>📍 Gampaha District</span>
      </header>

      <h2>Granting Your Global Shopping Desires</h2>
      <p>Trending Malaysia Products 🇲🇾 → 🇱🇰 (7–14 Days)</p>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            style={{
              textAlign: "center",
              padding: 12,
              border: "1px solid #ddd",
              borderRadius: 12,
              textDecoration: "none",
            }}
          >
            <div style={{ fontSize: 22 }}>{c.emoji}</div>
            {c.name}
          </Link>
        ))}
      </section>

      <h3 style={{ marginTop: 24 }}>Trending Now</h3>

      {products.map((p) => (
        <Link
          key={p.id}
          href={`/product/${p.id}`}
          style={{
            display: "block",
            border: "1px solid #ddd",
            padding: 12,
            borderRadius: 12,
            marginTop: 10,
            textDecoration: "none",
          }}
        >
          <h4>{p.name}</h4>
          <strong>LKR {p.price.toLocaleString()}</strong>
        </Link>
      ))}
    </main>
  );
}
