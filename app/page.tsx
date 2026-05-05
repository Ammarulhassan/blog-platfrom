import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 px-4">
      {/* Decorative top */}
      <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.75rem" }} className="mb-6">✦ ✦ ✦</p>

      <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.15, fontWeight: 700 }}
        className="mb-4">
        Where Words<br />
        <em style={{ color: "var(--gold)" }}>Find Their Soul</em>
      </h1>

      <div className="gold-divider my-6" />

      <p style={{ color: "var(--muted)", fontFamily: "'Lora', serif", fontStyle: "italic", fontSize: "1.1rem", maxWidth: "480px", lineHeight: 1.8 }}
        className="mb-10">
        "Poetry is the spontaneous overflow of powerful feelings — it takes its origin from emotion recollected in tranquility."
        <br />
        <span style={{ fontSize: "0.85rem", color: "var(--gold)", fontStyle: "normal" }}>— William Wordsworth</span>
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        <Link href="/blog"
          style={{ background: "var(--gold)", color: "#0f0e0c", fontWeight: 600, letterSpacing: "0.1em", fontSize: "0.85rem" }}
          className="px-8 py-3 hover:opacity-90 transition-opacity">
          READ POEMS
        </Link>
        <Link href="/register"
          style={{ border: "1px solid var(--border)", color: "var(--cream)", letterSpacing: "0.1em", fontSize: "0.85rem" }}
          className="px-8 py-3 hover:border-amber-600 transition-colors">
          START WRITING
        </Link>
      </div>

      {/* Decorative bottom */}
      <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg w-full">
        {[["✍️", "Write", "Share your verses with the world"], ["📖", "Read", "Discover poems from every soul"], ["❤️", "Connect", "Like and comment on poems"]].map(([icon, title, desc]) => (
          <div key={title} className="flex flex-col items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <p style={{ color: "var(--gold)", fontFamily: "'Playfair Display', serif", fontSize: "0.95rem" }}>{title}</p>
            <p style={{ color: "var(--muted)", fontSize: "0.75rem", lineHeight: 1.5 }}>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
