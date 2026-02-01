export default function Home() {
  const projects = [
    {
      title: "静的ポートフォリオ（HTML/CSS）",
      desc: "レスポンシブ対応の1ページポートフォリオ。",
      demo: "https://my-next-portfolio-seven.vercel.app/",
      repo: "https://github.com/ilio-tech/my-next-portfolio",
      tags: ["HTML", "CSS", "JS"],
    },
    {
      title: "Next.jsポートフォリオ（このサイト）",
      desc: "App Router / TypeScript で作成。コンポーネント分割と読みやすさ重視。",
      demo: "",
      repo: "",
      tags: ["Next.js", "TypeScript"],
    },
  ];

  return (
    <main style={{ maxWidth: 980, margin: "0 auto", padding: "48px 16px", lineHeight: 1.7 }}>
      <header style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <strong>Your Name</strong>
        <nav style={{ display: "flex", gap: 12 }}>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section style={{ marginTop: 40 }}>
        <p style={{ opacity: 0.8 }}>未経験 Webエンジニア / Frontend</p>
        <h1 style={{ fontSize: 40, margin: "8px 0 12px" }}>丁寧に作って、改善を回す。</h1>
        <p style={{ maxWidth: 760, opacity: 0.9 }}>
          React/Next.js を中心に学習し、公開まで含めて自走できる状態を目指しています。
          ポートフォリオは「触って分かる」「READMEで意図が伝わる」を重視しています。
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
          <a href="#projects" style={btnPrimary}>制作物を見る</a>
          <a href="https://github.com/ilio-tech" target="_blank" rel="noreferrer" style={btnGhost}>
            GitHub
          </a>
        </div>
      </section>

      <section id="projects" style={{ marginTop: 56 }}>
        <h2 style={{ fontSize: 22 }}>Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginTop: 14 }}>
          {projects.map((p) => (
            <article key={p.title} style={card}>
              <h3 style={{ margin: 0 }}>{p.title}</h3>
              <p style={{ margin: "8px 0 10px", opacity: 0.85 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {p.tags.map((t) => (
                  <span key={t} style={chip}>{t}</span>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
                {p.demo ? (
                  <a href={p.demo} target="_blank" rel="noreferrer" style={linkBtn}>Demo</a>
                ) : (
                  <span style={{ opacity: 0.6 }}>Demo: 準備中</span>
                )}
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noreferrer" style={linkBtn}>GitHub</a>
                ) : (
                  <span style={{ opacity: 0.6 }}>Repo: 準備中</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" style={{ marginTop: 56 }}>
        <h2 style={{ fontSize: 22 }}>Skills</h2>
        <ul>
          <li>Frontend: HTML / CSS / JavaScript / TypeScript（学習中）</li>
          <li>Framework: React（学習中） / Next.js（このサイト）</li>
          <li>Tools: Git / GitHub / VS Code</li>
        </ul>
      </section>

      <section id="contact" style={{ marginTop: 56 }}>
        <h2 style={{ fontSize: 22 }}>Contact</h2>
        <p>ご連絡：yourmail@example.com</p>
      </section>

      <footer style={{ marginTop: 60, opacity: 0.7 }}>
        <small>© {new Date().getFullYear()} Your Name</small>
      </footer>
    </main>
  );
}

const btnPrimary: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: 12,
  background: "#111",
  color: "#fff",
  textDecoration: "none",
  border: "1px solid #111",
};

const btnGhost: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: 12,
  background: "transparent",
  color: "#111",
  textDecoration: "none",
  border: "1px solid #ddd",
};

const card: React.CSSProperties = {
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 16,
};

const chip: React.CSSProperties = {
  border: "1px solid #e5e7eb",
  borderRadius: 999,
  padding: "4px 10px",
  fontSize: 12,
};

const linkBtn: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  textDecoration: "none",
};
