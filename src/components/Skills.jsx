const groups = [
  { title: "Languages", items: ["Java", "Python", "JavaScript (ES6)"] },
  { title: "Frontend", items: ["React.js", "HTML", "CSS"] },
  { title: "Backend & APIs", items: ["FastAPI", "REST APIs", "WebSockets", "JWT Auth"] },
  { title: "AI / ML", items: ["YOLOv8", "OpenCV", "Scikit-learn", "SVM", "Random Forest", "TF-IDF"] },
  { title: "Core CS", items: ["DSA", "OOP", "DBMS", "Computer Networks", "OSI", "TCP/IP", "HTTP"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code", "SQLite", "SQLAlchemy", "Recharts", "Axios"] },
];

const marquee = ["Python", "FastAPI", "React", "YOLOv8", "OpenCV", "JWT", "WebSockets", "Scikit-learn", "Java", "SQL", "Git", "REST"];

export function Skills() {
  return (
    <section id="skills" style={{ padding: "5rem 1.5rem", background: "#0a0f0d" }}>
      <style>{`
        @keyframes skills-scroll-x {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .skills-animate-scroll {
          animation: skills-scroll-x 20s linear infinite;
        }
        .skills-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 1.5rem;
          transition: transform 0.3s ease;
        }
        .skills-card:hover {
          transform: translateY(-4px);
        }
        .skills-tag {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          padding: 0.25rem 0.625rem;
          font-size: 0.75rem;
          color: #d1d5db;
          transition: all 0.2s;
          cursor: default;
        }
        .skills-tag:hover {
          border-color: rgba(29, 233, 182, 0.4);
          color: #1de9b6;
          background: rgba(29, 233, 182, 0.05);
        }
      `}</style>

      <div style={{ maxWidth: 1152, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span style={{
            color: "#1de9b6",
            fontSize: "0.875rem",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}>
            Tech Stack
          </span>
          <h2 style={{
            fontSize: "2.25rem",
            fontWeight: 700,
            color: "#ffffff",
            marginTop: "0.5rem",
            marginBottom: "1rem",
            fontFamily: "inherit",
          }}>
            Tools I use to{" "}
            <span style={{ color: "#1de9b6" }}>ship</span>.
          </h2>
          <p style={{
            color: "#9ca3af",
            maxWidth: 560,
            margin: "0 auto",
            lineHeight: 1.7,
            fontSize: "0.95rem",
          }}>
            A pragmatic mix of full-stack frameworks, machine learning libraries, and core CS fundamentals.
          </p>
        </div>

        {/* Marquee */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            marginBottom: "3.5rem",
            padding: "0.5rem 0",
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="skills-animate-scroll" style={{ display: "flex", gap: "0.75rem", width: "max-content" }}>
            {[...marquee, ...marquee, ...marquee].map((t, i) => (
              <span
                key={i}
                style={{
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.15)",
                  background: "rgba(255,255,255,0.05)",
                  padding: "0.5rem 1rem",
                  fontSize: "0.875rem",
                  fontFamily: "monospace",
                  color: "#9ca3af",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ color: "#1de9b6", marginRight: "0.375rem" }}>·</span>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1rem",
        }}>
          {groups.map((g) => (
            <div key={g.title} className="skills-card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                <span style={{ height: 1, width: 16, background: "rgba(29,233,182,0.6)", display: "inline-block" }} />
                <h3 style={{
                  fontSize: "0.6875rem",
                  fontFamily: "monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "#1de9b6",
                  margin: 0,
                }}>
                  {g.title}
                </h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {g.items.map((it) => (
                  <span key={it} className="skills-tag">{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;