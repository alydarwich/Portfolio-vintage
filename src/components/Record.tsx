"use client";

import { CSSProperties, useEffect, useState } from "react";
import {
  profile,
  experience,
  education,
  featuredProject,
  projects,
  skills,
} from "@/lib/resume";

/* ---------- shared type tokens ---------- */
const elite = "var(--font-elite), monospace";
const playfair = "var(--font-playfair), serif";
const nameplate = "var(--font-nameplate), serif";

type Page = "front" | "about" | "experience" | "works" | "contact";

/* live masthead — recomputed on the client so it reads today's date */
function buildMasthead() {
  const now = new Date();
  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const start = Date.UTC(now.getFullYear(), 0, 0);
  const issue = Math.floor((now.getTime() - start) / 86_400_000); // day of the year
  return { date, issue, year: now.getFullYear() };
}

const NAV: { key: Page; label: string }[] = [
  { key: "front", label: "Front Page" },
  { key: "about", label: "Profile" },
  { key: "experience", label: "Experience" },
  { key: "works", label: "Projects" },
  { key: "contact", label: "Contact" },
];

const PAGE_TITLE: Record<Page, string> = {
  front: "Front Page",
  about: "The Profile",
  experience: "Experience",
  works: "Selected Works",
  contact: "Correspondence",
};

/* ---------- small presentational helpers ---------- */
function Overline({ children, color = "var(--accent)", spacing = "5px" }: {
  children: React.ReactNode;
  color?: string;
  spacing?: string;
}) {
  return (
    <span
      style={{
        display: "block",
        fontFamily: elite,
        textTransform: "uppercase",
        letterSpacing: spacing,
        fontSize: 11,
        color,
        marginBottom: 6,
      }}
    >
      {children}
    </span>
  );
}

function Divider({ label, compact }: { label: string; compact?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        margin: compact ? "28px 0 18px" : "40px 0 18px",
      }}
    >
      <div style={{ flex: 1, borderTop: "3px double var(--ink)" }} />
      <div
        style={{
          fontFamily: elite,
          textTransform: "uppercase",
          letterSpacing: "5px",
          fontSize: 14,
          color: "var(--gold)",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div style={{ flex: 1, borderTop: "3px double var(--ink)" }} />
    </div>
  );
}

const dropCap: CSSProperties = {
  float: "left",
  fontFamily: playfair,
  fontWeight: 900,
  fontSize: 76,
  lineHeight: 0.72,
  padding: "6px 10px 0 0",
  color: "var(--accent)",
};

function GlanceRow({ label, value, gold, last }: {
  label: string;
  value: string;
  gold?: boolean;
  last?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 10,
        fontSize: 13,
        padding: "5px 0",
        borderBottom: last ? "none" : "1px dotted var(--dot)",
      }}
    >
      <span
        style={{
          fontFamily: elite,
          fontSize: 10,
          letterSpacing: 1,
          textTransform: "uppercase",
          color: "var(--muted)",
        }}
      >
        {label}
      </span>
      <span style={gold ? { color: "var(--gold)" } : undefined}>{value}</span>
    </div>
  );
}

function AtAGlance() {
  return (
    <div style={{ border: "1.5px solid var(--ink)", padding: "16px 18px" }}>
      <div
        style={{
          textAlign: "center",
          fontFamily: elite,
          textTransform: "uppercase",
          letterSpacing: "3px",
          fontSize: 11,
          color: "var(--accent)",
          borderBottom: "1px solid var(--ink)",
          paddingBottom: 7,
          marginBottom: 10,
        }}
      >
        At a Glance
      </div>
      <GlanceRow label="Role" value="Software Engineer" />
      <GlanceRow label="Based" value={profile.location} />
      <GlanceRow label="Focus" value="Web & Mobile" />
      <GlanceRow label="Shipping since" value={profile.shippingSince} />
      <GlanceRow label="Status" value={profile.status} gold last />
    </div>
  );
}

/* ================================================================= */
export default function Record() {
  const [page, setPage] = useState<Page>("front");
  const [masthead, setMasthead] = useState(buildMasthead);

  // refresh the date on mount (and if the tab is left open past midnight)
  useEffect(() => {
    const raf = requestAnimationFrame(() => setMasthead(buildMasthead()));
    const id = setInterval(() => setMasthead(buildMasthead()), 60_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, []);

  const go = (key: Page) => () => {
    setPage(key);
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "44px 18px 60px",
        fontFamily: "var(--font-baskerville), Georgia, serif",
        color: "var(--ink)",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          background: "var(--paper)",
          padding: "36px 52px 48px",
          boxShadow: "0 34px 90px rgba(0,0,0,.6)",
          border: "1px solid #ddceac",
          position: "relative",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(0,0,0,.015), transparent 55%)",
        }}
        className="record-sheet"
      >
        {/* ============ MASTHEAD / RUNNING HEADER ============ */}
        {page === "front" ? (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                fontFamily: elite,
                textTransform: "uppercase",
                letterSpacing: "2px",
                fontSize: 11,
                color: "var(--muted)",
                borderBottom: "1px solid var(--ink)",
                paddingBottom: 8,
              }}
            >
              <span suppressHydrationWarning>Vol. I — No. {masthead.issue}</span>
              <span style={{ color: "var(--gold)" }} suppressHydrationWarning>
                {masthead.date}
              </span>
              <span>Portfolio Edition</span>
            </div>
            <div style={{ textAlign: "center", padding: "16px 0 4px" }}>
              <div
                style={{
                  fontFamily: elite,
                  textTransform: "uppercase",
                  letterSpacing: "6px",
                  fontSize: 11,
                  color: "var(--muted)",
                  marginBottom: 6,
                }}
              >
                The Personal Record of a Software Engineer
              </div>
              <h1
                style={{
                  fontFamily: nameplate,
                  fontWeight: 700,
                  margin: 0,
                  lineHeight: 0.92,
                  fontSize: "clamp(52px,9vw,116px)",
                  color: "#1c160f",
                }}
              >
                {profile.name}
              </h1>
            </div>
            <div style={{ borderTop: "1px solid var(--ink)", marginTop: 10 }} />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: elite,
                textTransform: "uppercase",
                letterSpacing: "3px",
                fontSize: 11,
                color: "var(--ink-soft)",
                padding: "7px 2px",
              }}
            >
              <span>Software Engineer · Full-Stack</span>
              <span style={{ color: "var(--gold)", letterSpacing: "5px" }}>✦ ✦ ✦</span>
              <span>{profile.location}</span>
            </div>
            <div style={{ borderTop: "4px double var(--ink)" }} />
            <p
              style={{
                textAlign: "center",
                fontFamily: playfair,
                fontStyle: "italic",
                fontSize: 17,
                color: "var(--ink-soft)",
                margin: "14px 0 8px",
              }}
            >
              &ldquo;{profile.tagline}&rdquo;
            </p>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: elite,
                textTransform: "uppercase",
                letterSpacing: "2px",
                fontSize: 11,
                color: "var(--muted)",
                borderBottom: "1px solid var(--ink)",
                paddingBottom: 8,
              }}
            >
              <span>The Darwich Record</span>
              <span style={{ color: "var(--gold)" }} suppressHydrationWarning>
                {masthead.date}
              </span>
              <button
                type="button"
                onClick={go("front")}
                className="btn-reset rec-link"
                style={{ color: "var(--ink-soft)" }}
              >
                ← Return to Front Page
              </button>
            </div>
            <div style={{ textAlign: "center", padding: "14px 0 2px" }}>
              <h1
                style={{
                  fontFamily: playfair,
                  fontWeight: 900,
                  margin: 0,
                  lineHeight: 1,
                  fontSize: "clamp(38px,6vw,72px)",
                  color: "#1c160f",
                }}
              >
                {PAGE_TITLE[page]}
              </h1>
            </div>
            <div style={{ borderTop: "1px solid var(--ink)", marginTop: 12 }} />
            <div style={{ borderTop: "4px double var(--ink)" }} />
          </div>
        )}

        {/* ============ NAVIGATION ============ */}
        <nav
          style={{
            borderBottom: "1px solid var(--ink)",
            padding: "9px 0",
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "8px 22px",
            fontFamily: elite,
            textTransform: "uppercase",
            letterSpacing: "2px",
            fontSize: 11,
            marginBottom: 8,
          }}
        >
          {NAV.map((n) => (
            <button
              key={n.key}
              type="button"
              onClick={go(n.key)}
              aria-current={n.key === page ? "page" : undefined}
              className="btn-reset nav-link"
              style={{
                whiteSpace: "nowrap",
                paddingBottom: 2,
                color: n.key === page ? "var(--accent)" : "var(--ink-soft)",
                borderBottom:
                  n.key === page ? "2px solid var(--gold)" : "2px solid transparent",
              }}
            >
              {n.label}
            </button>
          ))}
        </nav>

        {/* ============ FRONT PAGE ============ */}
        {page === "front" && (
          <div>
            <div
              className="front-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: 38,
                alignItems: "start",
                paddingTop: 16,
              }}
            >
              <div>
                <Overline>❖ From the Editor&rsquo;s Desk ❖</Overline>
                <h2
                  style={{
                    fontFamily: playfair,
                    fontWeight: 900,
                    lineHeight: 1.02,
                    fontSize: "clamp(30px,4.4vw,52px)",
                    margin: "2px 0 14px",
                    color: "#1c160f",
                  }}
                >
                  {profile.headline}
                </h2>
                <p
                  style={{
                    fontFamily: playfair,
                    fontStyle: "italic",
                    fontSize: 19,
                    lineHeight: 1.45,
                    color: "var(--ink-soft)",
                    margin: "0 0 16px",
                  }}
                >
                  {profile.dek}
                </p>
                <div style={{ borderTop: "1px solid var(--ink)", marginBottom: 16 }} />
                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.72,
                    textAlign: "justify",
                    hyphens: "auto",
                    margin: "0 0 14px",
                  }}
                >
                  <span style={dropCap}>I</span>
                  {profile.bioLead}
                </p>
                <button
                  type="button"
                  onClick={go("about")}
                  className="btn-reset rec-arrow"
                  style={{ color: "var(--accent)" }}
                >
                  Read the full profile →
                </button>
              </div>

              <div>
                <AtAGlance />
                <div style={{ border: "1.5px solid var(--ink)", padding: "14px 18px", marginTop: 14 }}>
                  <div
                    style={{
                      textAlign: "center",
                      fontFamily: elite,
                      textTransform: "uppercase",
                      letterSpacing: "3px",
                      fontSize: 11,
                      color: "var(--accent)",
                      borderBottom: "1px solid var(--ink)",
                      paddingBottom: 7,
                      marginBottom: 9,
                    }}
                  >
                    The Latest
                  </div>
                  <p style={{ margin: "0 0 8px", fontSize: 13.5, lineHeight: 1.6 }}>
                    Finishing a <strong>B.S. in Computer Science</strong> — Islamic University of
                    Lebanon, July 2026.
                  </p>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "var(--ink-soft)" }}>
                    Most recently shipping production web at <strong>Codelta</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* IN THIS ISSUE */}
            <Divider label="In This Issue" compact />
            <div className="issue-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
              <button
                type="button"
                onClick={go("experience")}
                className="issue-card"
                style={{ paddingRight: 26, display: "block" }}
              >
                <Overline spacing="2px">Page 2 · Experience</Overline>
                <span className="issue-head" style={{ ...issueHead, display: "block" }}>
                  From Codelta to Touch — Shipping Real Systems
                </span>
                <span style={{ ...issueBody, display: "block" }}>
                  Production client websites, a headless CMS architecture, and an internal
                  enterprise platform serving 63 employees.
                </span>
              </button>
              <button
                type="button"
                onClick={go("works")}
                className="issue-card"
                style={{ padding: "0 26px", borderLeft: "1px solid var(--rule)", display: "block" }}
              >
                <Overline spacing="2px">Page 3 · Selected Works</Overline>
                <span className="issue-head" style={{ ...issueHead, display: "block" }}>
                  Habbuna: A Full-Stack Marketplace — &amp; More
                </span>
                <span style={{ ...issueBody, display: "block" }}>
                  A multi-role marketplace across web and mobile, Stripe payments, AI search, and
                  a Redis caching layer.
                </span>
              </button>
              <button
                type="button"
                onClick={go("contact")}
                className="issue-card"
                style={{ paddingLeft: 26, borderLeft: "1px solid var(--rule)", display: "block" }}
              >
                <Overline spacing="2px">Page 4 · Correspondence</Overline>
                <span className="issue-head" style={{ ...issueHead, display: "block" }}>Open to New Opportunities</span>
                <span style={{ ...issueBody, display: "block" }}>
                  Where to write, and what I&rsquo;m building toward as I finish my degree.
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ============ PROFILE ============ */}
        {page === "about" && (
          <div>
            <div
              className="front-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: 36,
                alignItems: "start",
                paddingTop: 16,
              }}
            >
              <div
                className="bio-cols"
                style={{
                  columnCount: 2,
                  columnGap: 30,
                  fontSize: 15,
                  lineHeight: 1.72,
                  textAlign: "justify",
                  hyphens: "auto",
                }}
              >
                <p style={{ margin: "0 0 14px" }}>
                  <span style={dropCap}>I</span>
                  {profile.bioLead}
                </p>
                <p style={{ margin: 0 }}>{profile.bioTail}</p>
              </div>
              <AtAGlance />
            </div>

            {/* TOOLKIT */}
            <Divider label="The Engineer's Toolkit" />
            <div
              className="toolkit-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                borderTop: "1px solid var(--ink)",
                borderBottom: "1px solid var(--ink)",
              }}
            >
              {skills.map((col, i) => (
                <div
                  key={col.title}
                  style={{
                    padding: i === 0 ? "16px 22px 16px 0" : "16px 22px",
                    borderLeft: i === 0 ? "none" : "1px solid var(--rule)",
                  }}
                >
                  <Overline spacing="2px">{col.title}</Overline>
                  <div style={{ fontSize: 14, lineHeight: 1.9 }}>
                    {col.items.map((it) => (
                      <div key={it}>{it}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* EDUCATION */}
            <Divider label="Schooling" />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "150px 1fr",
                gap: 26,
                padding: "16px 0",
                borderTop: "2px solid var(--ink)",
                borderBottom: "1px solid var(--ink)",
              }}
              className="ledger-row"
            >
              <div style={{ fontFamily: elite, fontSize: 12, letterSpacing: 1, color: "var(--accent)" }}>
                {education.period}
              </div>
              <div>
                <span style={{ fontFamily: playfair, fontWeight: 700, fontSize: 19 }}>
                  {education.degree}
                </span>{" "}
                <span style={{ fontStyle: "italic" }}>· {education.school}</span>
                <p style={{ margin: "5px 0 0", fontSize: 14, lineHeight: 1.65, color: "var(--ink-soft)" }}>
                  {education.location}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ============ EXPERIENCE ============ */}
        {page === "experience" && (
          <div>
            <p
              style={{
                textAlign: "center",
                fontFamily: playfair,
                fontStyle: "italic",
                fontSize: 16,
                color: "var(--ink-soft)",
                margin: "16px 0 6px",
              }}
            >
              A running ledger of where I&rsquo;ve shipped, and what I built there.
            </p>
            <Divider label="The Career Ledger" />
            {experience.map((job, i) => (
              <div
                key={job.company}
                className="ledger-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "170px 1fr",
                  gap: 26,
                  padding: "18px 0",
                  borderTop: i === 0 ? "2px solid var(--ink)" : "1px solid var(--rule)",
                }}
              >
                <div>
                  <div style={{ fontFamily: elite, fontSize: 12, letterSpacing: 1, color: "var(--accent)" }}>
                    {job.period}
                  </div>
                  <div style={{ fontFamily: elite, fontSize: 10, letterSpacing: 1, color: "var(--muted)", marginTop: 6 }}>
                    {job.location}
                  </div>
                </div>
                <div>
                  <span style={{ fontFamily: playfair, fontWeight: 700, fontSize: 21 }}>{job.role}</span>{" "}
                  <span style={{ fontStyle: "italic" }}>· {job.company}</span>
                  <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
                    {job.bullets.map((b, bi) => (
                      <li
                        key={bi}
                        style={{
                          fontSize: 14,
                          lineHeight: 1.62,
                          color: "var(--ink-soft)",
                          marginBottom: 7,
                          textAlign: "justify",
                        }}
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--ink)" }} />
          </div>
        )}

        {/* ============ PROJECTS ============ */}
        {page === "works" && (
          <div>
            <div
              className="feature-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.25fr",
                gap: 34,
                alignItems: "start",
                margin: "16px 0 8px",
              }}
            >
              <div
                style={{
                  aspectRatio: "5/6",
                  background:
                    "repeating-linear-gradient(45deg, #e6d9b8 0 9px, #d9caa2 9px 18px)",
                  border: "1.5px solid var(--ink)",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <div
                  style={{
                    fontFamily: elite,
                    textTransform: "uppercase",
                    fontSize: 10,
                    letterSpacing: 1,
                    background: "var(--ink)",
                    color: "var(--paper)",
                    padding: "5px 8px",
                    margin: 10,
                  }}
                >
                  Fig. 1 — Habbuna marketplace
                </div>
              </div>
              <div>
                <Overline color="var(--gold)" spacing="3px">
                  {featuredProject.category}
                </Overline>
                <h3
                  style={{
                    fontFamily: playfair,
                    fontWeight: 900,
                    fontSize: "clamp(28px,3.4vw,40px)",
                    lineHeight: 1.05,
                    margin: "0 0 6px",
                    color: "#1c160f",
                  }}
                >
                  {featuredProject.name}
                </h3>
                <div style={{ fontFamily: elite, fontSize: 11, letterSpacing: 1, color: "var(--muted)", marginBottom: 12 }}>
                  {featuredProject.period}
                </div>
                <ul style={{ margin: "0 0 14px", paddingLeft: 18 }}>
                  {featuredProject.bullets.map((b, bi) => (
                    <li
                      key={bi}
                      style={{ fontSize: 14.5, lineHeight: 1.62, marginBottom: 8, textAlign: "justify" }}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
                <div
                  style={{
                    fontFamily: elite,
                    fontSize: 12,
                    letterSpacing: 1,
                    color: "var(--ink-soft)",
                    borderTop: "1px solid var(--ink)",
                    borderBottom: "1px solid var(--ink)",
                    padding: "8px 0",
                  }}
                >
                  THE STACK — {featuredProject.stack}
                </div>
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--ink)", margin: "26px 0" }} />

            <div className="works-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
              {projects.map((p, i) => (
                <div key={p.name} style={{ paddingRight: i === 0 ? 26 : 0 }}>
                  <Overline spacing="2px">{p.category}</Overline>
                  <h4 style={{ ...issueHead, fontSize: 23 }}>{p.name}</h4>
                  {p.bullets.map((b, bi) => (
                    <p key={bi} style={{ fontSize: 14, lineHeight: 1.68, textAlign: "justify", margin: "0 0 12px" }}>
                      {b}
                    </p>
                  ))}
                  <div
                    style={{
                      fontFamily: elite,
                      fontSize: 11,
                      letterSpacing: 1,
                      color: "var(--ink-soft)",
                      borderTop: "1px solid var(--ink)",
                      paddingTop: 7,
                    }}
                  >
                    {p.stack}
                  </div>
                </div>
              ))}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="issue-card"
                style={{ padding: "0 26px", borderLeft: "1px solid var(--rule)", display: "block" }}
              >
                <Overline spacing="2px">The Repositories</Overline>
                <h4 style={{ ...issueHead, fontSize: 23 }}>More on GitHub</h4>
                <p style={issueBody}>
                  Side projects, experiments, and coursework live in the archives at{" "}
                  {profile.github}.
                </p>
              </a>
            </div>
          </div>
        )}

        {/* ============ CONTACT ============ */}
        {page === "contact" && (
          <div>
            <p
              style={{
                textAlign: "center",
                fontFamily: playfair,
                fontStyle: "italic",
                fontSize: 16,
                color: "var(--ink-soft)",
                margin: "16px 0 22px",
              }}
            >
              Finishing a B.S. in Computer Science — open to conversations about full-stack,
              web, and mobile engineering roles.
            </p>
            <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
              <ContactCard label="Electronic Mail" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactCard label="By Telephone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
              <ContactCard label="The Repositories" value={profile.github} href={profile.githubUrl} external />
              <ContactCard label="Professional Notices" value={profile.linkedin} href={profile.linkedinUrl} external />
            </div>
          </div>
        )}

        {/* ============ COLOPHON ============ */}
        <div
          style={{
            borderTop: "4px double var(--ink)",
            marginTop: 26,
            paddingTop: 14,
            textAlign: "center",
            fontFamily: elite,
            textTransform: "uppercase",
            letterSpacing: "2px",
            fontSize: 10,
            color: "var(--muted)",
          }}
        >
          <span suppressHydrationWarning>© {masthead.year}</span> {profile.name} ·{" "}
          {profile.location} ·{" "}
          <span style={{ color: "var(--gold)" }}>The Darwich Record</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- inline style constants ---------- */
const issueHead: CSSProperties = {
  fontFamily: playfair,
  fontWeight: 700,
  fontSize: 22,
  lineHeight: 1.1,
  margin: "0 0 8px",
  color: "#1c160f",
};

const issueBody: CSSProperties = {
  fontSize: 14,
  lineHeight: 1.65,
  textAlign: "justify",
  margin: 0,
};

function ContactCard({ label, value, href, external }: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="contact-card"
      style={{
        border: "1.5px solid var(--ink)",
        padding: "18px 20px",
        textDecoration: "none",
        display: "block",
      }}
    >
      <div
        style={{
          fontFamily: elite,
          textTransform: "uppercase",
          letterSpacing: "2px",
          fontSize: 10,
          color: "var(--gold)",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div style={{ fontFamily: playfair, fontSize: 19, color: "#1c160f" }}>{value}</div>
    </a>
  );
}
