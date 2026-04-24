import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #faf9f6;
    color: #1a1a1a;
  }

  .port { background: #faf9f6; min-height: 100vh; }

  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    border-bottom: 0.5px solid rgba(0,0,0,0.1);
    background: rgba(250,249,246,0.95);
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(8px);
  }

  .nav-logo {
    font-family: 'DM Serif Display', serif;
    font-size: 20px;
    color: #1a1a1a;
    letter-spacing: -0.3px;
  }

  .nav-links { display: flex; gap: 1.5rem; }

  .nav-links button {
    font-size: 13px;
    font-weight: 400;
    color: #666;
    background: none;
    border: none;
    cursor: pointer;
    letter-spacing: 0.3px;
    transition: color 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .nav-links button:hover { color: #1a1a1a; }

  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 4rem 2rem 3rem;
    max-width: 900px;
    margin: 0 auto;
    align-items: center;
  }

  @media (max-width: 600px) {
    .hero { grid-template-columns: 1fr; }
    .hero-right { justify-content: flex-start !important; }
    .contact-grid { grid-template-columns: 1fr !important; }
    .about-grid { grid-template-columns: 1fr !important; }
  }

  .hero-tag {
    display: inline-block;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #8B5E3C;
    background: #f5ede4;
    padding: 4px 10px;
    border-radius: 20px;
    margin-bottom: 1rem;
  }

  .hero h1 {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    line-height: 1.15;
    color: #1a1a1a;
    margin-bottom: 0.75rem;
    letter-spacing: -0.5px;
  }

  .hero h1 em {
    font-style: italic;
    color: #8B5E3C;
  }

  .hero-sub {
    font-size: 14px;
    color: #666;
    line-height: 1.7;
    margin-bottom: 1.5rem;
    max-width: 340px;
  }

  .hero-btns { display: flex; gap: 10px; flex-wrap: wrap; }

  .btn-primary {
    padding: 9px 20px;
    background: #1a1a1a;
    color: #faf9f6;
    font-size: 13px;
    font-weight: 500;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: opacity 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .btn-primary:hover { opacity: 0.8; }

  .btn-outline {
    padding: 9px 20px;
    background: transparent;
    color: #1a1a1a;
    font-size: 13px;
    font-weight: 500;
    border: 0.5px solid #1a1a1a;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .btn-outline:hover { background: #f0ede8; }

  .hero-right {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .avatar-wrap {
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f5ede4 0%, #e8ddd4 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 3px solid #e0d4c8;
    font-family: 'DM Serif Display', serif;
    font-size: 64px;
    color: #8B5E3C;
  }

  .stats-row {
    display: flex;
    gap: 1.5rem;
    padding: 1.5rem 2rem;
    max-width: 900px;
    margin: 0 auto;
    border-top: 0.5px solid rgba(0,0,0,0.1);
    border-bottom: 0.5px solid rgba(0,0,0,0.1);
  }

  .stat { text-align: center; flex: 1; }
  .stat-num { font-family: 'DM Serif Display', serif; font-size: 28px; color: #1a1a1a; }
  .stat-lbl { font-size: 12px; color: #888; margin-top: 2px; letter-spacing: 0.3px; }

  section {
    max-width: 900px;
    margin: 0 auto;
    padding: 2.5rem 2rem;
  }

  .section-alt {
    background: #fff;
    border-top: 0.5px solid rgba(0,0,0,0.1);
    border-bottom: 0.5px solid rgba(0,0,0,0.1);
  }

  .section-alt > section { background: transparent; }

  .section-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #8B5E3C;
    margin-bottom: 0.5rem;
  }

  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 28px;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    line-height: 1.2;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
    align-items: start;
  }

  .about-text {
    font-size: 14px;
    line-height: 1.8;
    color: #555;
  }

  .about-highlights { display: flex; flex-direction: column; gap: 10px; }

  .highlight-card {
    background: #faf9f6;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 10px;
    padding: 12px 14px;
  }

  .h-icon { font-size: 16px; margin-bottom: 4px; }
  .h-title { font-size: 13px; font-weight: 500; color: #1a1a1a; }
  .h-sub { font-size: 12px; color: #888; }

  .edu-item {
    display: flex;
    gap: 1rem;
    padding: 1rem 0;
    border-bottom: 0.5px solid rgba(0,0,0,0.08);
    align-items: flex-start;
  }

  .edu-item:last-child { border-bottom: none; }

  .edu-year {
    min-width: 80px;
    font-size: 12px;
    color: #8B5E3C;
    font-weight: 500;
    padding-top: 2px;
  }

  .edu-degree { font-size: 15px; font-weight: 500; color: #1a1a1a; }
  .edu-college { font-size: 13px; color: #666; margin-top: 2px; }
  .edu-badge {
    display: inline-block;
    margin-top: 6px;
    font-size: 11px;
    background: #f5ede4;
    color: #8B5E3C;
    padding: 3px 8px;
    border-radius: 20px;
    font-weight: 500;
  }

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 10px;
  }

  .skill-pill {
    background: #fff;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 13px;
    color: #1a1a1a;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: border-color 0.2s;
  }

  .skill-pill:hover { border-color: #8B5E3C; }

  .skill-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #8B5E3C;
    flex-shrink: 0;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px;
  }

  .project-card {
    background: #fff;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 12px;
    padding: 1.25rem;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
  }

  .project-card:hover {
    border-color: #8B5E3C;
    transform: translateY(-2px);
  }

  .proj-num {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: #f5ede4;
    line-height: 1;
    margin-bottom: 0.75rem;
  }

  .proj-name { font-size: 15px; font-weight: 500; color: #1a1a1a; margin-bottom: 6px; }
  .proj-desc { font-size: 13px; color: #666; line-height: 1.6; margin-bottom: 10px; }

  .proj-tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .proj-tag {
    font-size: 11px;
    background: #f5f4f0;
    color: #555;
    padding: 3px 8px;
    border-radius: 20px;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .contact-card {
    background: #fff;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 10px;
    padding: 1rem 1.25rem;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    transition: border-color 0.2s;
    text-decoration: none;
  }

  .contact-card:hover { border-color: #8B5E3C; }

  .contact-icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: #f5ede4;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .contact-label { font-size: 12px; color: #888; }
  .contact-val { font-size: 13px; font-weight: 500; color: #1a1a1a; }

  footer {
    text-align: center;
    padding: 2rem;
    font-size: 12px;
    color: #888;
    border-top: 0.5px solid rgba(0,0,0,0.1);
    margin-top: 1rem;
  }
  .profile-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }
`;

const data = {
  name: "BHAGYASREE RANGU",
  initials: "BR",
  tagline: "AI & Data Science Graduate | Building Intelligent, Real-World Solutions",
  bio: "AI & Data Science graduate with a problem-solving mindset and a passion for intelligent systems. I don’t just analyze data—I use it to build solutions that create real impact.",
  stats: [
    { num: "4+", label: "Projects" },
    { num: "8.09", label: "CGPA" },
    { num: "4", label: "Internships" },
    { num: "2026", label: "Graduating" },
  ],
  education: [
    {
      year: "2022–2026",
      degree: "B.Tech — Artificial Intelligence & Data Science",
      college: "Lakireddy Bali Reddy College of Engineering (Autonomous), Mylavaram",
      badge: "CGPA: 8.09 / 10",
    },
    {
      year: "2020–2022",
      degree: "Intermediate — MPC",
      college: "Sri Chaitanya Jr.College, Vijayawada",
      badge: "Percentage: 75.8",
    },
    {
      year: "2019–2020",
      degree: "SSC — 10th Grade",
      college: "Kennedy High School, Vijayawada",
      badge: "GPA: 10 / 10",
    },
  ],
  skills: [
    "Python", "Java", "HTML, CSS", "JavaScript","SQL",
    "Machine Learning",
    "Generative AI",
    "Data Structures & Algorithms","VS Code",
    "Git & GitHub"
  ],
  projects: [
    {
      num: "01",
      name: "Explainable Deep Learning for Eye Anemia Diagnosis",
      desc: "Built CNN-based anemia detection system using TensorFlow. Used VGG19, InceptionNet, MobileNet and SVM models for classification.",
      tags: ["CNN", "VGG19", "InceptionNet", "MobileNet", "SVM", "Flask"]
    },
    {
      num: "02",
      name: "URL Management System",
      desc: "Designed backend system for storing and managing URLs using PostgreSQL. Implemented secure REST APIs with JWT authentication.",
      tags: ["PostgreSQL", "REST API", "JWT"]
    },
    {
      num: "03",
      name: "Neural Style Transfer",
      desc: "Implemented CNN-based neural style transfer preserving artistic style and image content.",
      tags: ["CNN", "Deep Learning", "Computer Vision"]
    },
    {
      num: "04",
      name: "AI Language Translator (LLM-Based Application)",
      desc: "Developed an AI-powered language translation system using OpenAI APIs. Built interactive UI using Gradio for real-time multilingual translation.",
      tags: ["OpenAI API", "LLM", "Gradio", "NLP"]
    },
    {
      num: "05",
      name: "Social Media Application (MERN Stack)",
      desc: "Developed a social media platform supporting posts, likes, and comments. Implemented JWT authentication and MongoDB Atlas database integration.",
      tags: ["MongoDB", "Express", "React", "Node", "JWT", "MERN"]
    }
  ],
  contact: [
    {
      icon: "✉",
      label: "Email",
      val: "bhagyasreerangu2461@gmail.com",
      href: "mailto:bhagyasreerangu2461@gmail.com"
    },
    {
      icon: "👤",
      label: "LinkedIn",
      val: "LinkedIn Profile",
      href: "https://www.linkedin.com/in/bhagyasree-rangu/"
    },
    {
      icon: "📄",
      label: "GitHub",
      val: "GitHub Profile",
      href: "https://github.com/BHAGYASREE-RANGU"
    },
    {
      icon: "📍",
      label: "Location",
      val: "Vijayawada, India",
      href: null
    }
  ],
};

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Portfolio() {
  return (
    <>
      <style>{styles}</style>
      <div className="port">
        {/* Nav */}
        <nav>
          <span className="nav-logo">{data.name}</span>
          <div className="nav-links">
            {["about", "edu", "skills", "projects", "contact"].map((id) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>
        </nav>

        {/* Hero */}
        <div className="hero">
          <div className="hero-left">
            <span className="hero-tag">{data.tagline}</span>
            <h1>
              Hello, I'm<br />
              <em>{data.name}</em>
            </h1>
            <p className="hero-sub">{data.bio}</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => scrollTo("projects")}>
                View Projects
              </button>
              <button className="btn-outline" onClick={() => scrollTo("contact")}>
                Contact Me
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="avatar-wrap">
              <img src="/profile.png" alt="profile" className="profile-img" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {data.stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat-num">{s.num}</div>
              <div className="stat-lbl">{s.label}</div>
            </div>
          ))}
        </div>

        {/* About */}
        <section id="about">
          <div className="section-label">01 — About</div>
          <div className="section-title">A bit about me</div>
          <div className="about-grid">
            <p className="about-text">
              I am a recent B.Tech graduate in Artificial Intelligence and Data Science with a strong interest in building data-driven and intelligent systems. I have worked on real-world projects involving AI models, focusing on extracting meaningful insights and building accurate predictive systems. I am skilled in Data Structures, SQL, and problem-solving, and I actively practice coding to strengthen my analytical thinking. I am passionate about leveraging AI and data to solve meaningful problems and am eager to begin my professional career in a challenging and growth-oriented environment.
            </p>
            <div className="about-highlights">
              {[
                { icon: "🎓", title: "B.Tech AI & DS", sub: "LBRCE, 2022–2026" },
              ].map((h) => (
                <div key={h.title} className="highlight-card">
                  <div className="h-icon">{h.icon}</div>
                  <div className="h-title">{h.title}</div>
                  <div className="h-sub">{h.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <div className="section-alt">
          <section id="edu">
            <div className="section-label">02 — Education</div>
            <div className="section-title">Academic journey</div>
            {data.education.map((e) => (
              <div key={e.year} className="edu-item">
                <div className="edu-year">{e.year}</div>
                <div>
                  <div className="edu-degree">{e.degree}</div>
                  <div className="edu-college">{e.college}</div>
                  <span className="edu-badge">{e.badge}</span>
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* Skills */}
        <section id="skills">
          <div className="section-label">03 — Skills</div>
          <div className="section-title">What I work with</div>
          <div className="skills-grid">
            {data.skills.map((skill) => (
              <div key={skill} className="skill-pill">
                <span className="skill-dot" />
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <div className="section-alt">
          <section id="projects">
            <div className="section-label">04 — Projects</div>
            <div className="section-title">Things I've built</div>
            <div className="projects-grid">
              {data.projects.map((p) => (
                <div key={p.num} className="project-card">
                  <div className="proj-num">{p.num}</div>
                  <div className="proj-name">{p.name}</div>
                  <div className="proj-desc">{p.desc}</div>
                  <div className="proj-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="proj-tag">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Contact */}
        <section id="contact">
          <div className="section-label">05 — Contact</div>
          <div className="section-title">Let's connect</div>
          <div className="contact-grid">
            {data.contact.map((c) =>
              c.href ? (
                <a key={c.label} className="contact-card" href={c.href} target="_blank" rel="noreferrer">
                  <div className="contact-icon">{c.icon}</div>
                  <div>
                    <div className="contact-label">{c.label}</div>
                    <div className="contact-val">{c.val}</div>
                  </div>
                </a>
              ) : (
                <div key={c.label} className="contact-card">
                  <div className="contact-icon">{c.icon}</div>
                  <div>
                    <div className="contact-label">{c.label}</div>
                    <div className="contact-val">{c.val}</div>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        <footer>Designed &amp; built with care — {data.name} &copy; 2026</footer>
      </div>
    </>
  );
}