import { useEffect, useMemo, useState } from "react";


// --- Profile & Data
const PROFILE = {
  name: "Loqman Aripin",
  headline: "Full Stack Engineer — React, Node.js, AWS",
  subhead:
    "I build production dashboards and data systems for enterprise teams. Focused on clean UX, performance, and reliability.",
  ctas: [
    { label: "View Projects", href: "#projects", primary: true },
    {
      label: "Download Resume",
      href: "/Loqman-Hakim-Resume.pdf",
      primary: false,
    },
  ],
  email: "loqmanhakim74@gmail.com",
  location: "Putrajaya, Malaysia",
  social: [
    { label: "GitHub", href: "https://github.com/programmingmy" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/loqman-al-hakim-aripin/",
    },
    { label: "YouTube", href: "https://www.youtube.com/@programmingmy" },
  ],
};

// === Skills (from your resume)
const SKILLS: Record<string, string[]> = {
  Languages: ["JavaScript", "TypeScript", "Python"],
  "Frameworks & Libraries": ["React", "NodeJS", "NextJS", "NestJS", "Flask"],
  Technologies: ["AWS", "Azure"],
};

// === Experience (from your resume)
const EXPERIENCE = [
  {
    company: "Accenture — Cyberjaya, Malaysia",
    role: "Full Stack Developer",
    period: "Aug 2024 – Present",
    bullets: [
      "Contributed to a distributed task system that reduced 10M‑record ingestion time from ~5 hours to ~50 minutes under limited hardware capacity.",
      "Acted as subject matter expert, mentoring teams and standardizing the system’s adoption for other heavy data operations across the organization.",
    ],
    tech: ["React", "Distributed Queues", "NextJS", "NestJS"],
  },
  {
    company: "Tata Consultancy Services — Kuala Lumpur, Malaysia",
    role: "Full Stack Developer",
    period: "Aug 2022 – Aug 2024",
    bullets: [
      "Delivered a new feature for a serverless full‑stack application (React, API Gateway, Lambda, DynamoDB) ensuring smooth integration without disrupting existing functionality.",
      "Resolved daily Excel ingestion from SharePoint by developing an AWS Lambda script with a cron trigger to automate extraction and population into a database.",
      "Assessed existing cloud resources and recommended a tailored migration strategy, enabling a seamless transition during the client’s cloud migration process.",
    ],
    tech: ["React", "AWS Lambda", "DynamoDB"],
  },
  {
    company: "Intel Corporation — Penang, Malaysia",
    role: "Pre‑Silicon Validation Engineer",
    period: "Jan 2020 – Apr 2022",
    bullets: [
      "Assisted IP designers in running sanity tests for a PCIe IP prototype and developed automation scripts in Perl and Bash to streamline patching.",
      "Collaborated with designers to debug simulation issues in a PCIe IP prototype, working hands‑on with error tracing in a SystemVerilog environment.",
      "Maintained and integrated Type‑C IP prototype updates in each patch drop, executed simulation and hardware tests, and supported the customer team with FPGA setup and validation.",
    ],
    tech: ["PythonSV", "Perl", "Bash", "FPGA"],
  },
];

// === Projects (from your resume)
const PROJECTS = [
  {
    title: "Gas Cylinder Inventory System",
    summary:
      "Interactive dashboard that visualizes real‑time gas production, inventory, and delivery data for data‑driven decisions.",
    value:
      "Implemented automated business alerts to enhance operational visibility and proactively detect irregularities in production and logistics.",
    stack: ["React", "Node.js/Adonis", "PostgreSQL", "Docker", "VPS"],
    links: {},
    image: "/gas.png",
  },
  {
    title: "Energy Management System Dashboard",
    summary:
      "Custom EMS dashboard for a university to visualize real‑time energy consumption across campus buildings.",
    value:
      "Used AWS IoT Core for 5‑minute meter readings; designed a cost‑optimized serverless architecture for high performance and low ops cost.",
    stack: ["React", "AWS IoT Core", "API Gateway", "Lambda", "DynamoDB"],
    links: {},
    image: "/ems.png",
  },
  {
    title: "Sunnah Garden — Habit Tracker (Web App)",
    summary:
      "Grow a digital garden by completing daily sunnah deeds; gamified habit tracking with a clean, friendly UX.",
    value:
      "Encourages consistency through delightful visuals and weekly progress constraints.",
    stack: ["NextJS", "Gemini 2.5 Pro", "PostgreSQL"],
    links: {live: "https://sunnahgarden.my/"},
    image: "/sunnah.png",
  },
];

// === Education
const EDUCATION = [
  {
    school: "University of Adelaide",
    degree: "Bachelor of Electrical and Electronics Engineering (Honours)",
  },
];

// --- UI Helpers
function Container({
  children,
  className = "",
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>
  );
}

function Badge({ children }: React.PropsWithChildren) {
  return (
    <span className="inline-block rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-sm font-medium text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200">
      {children}
    </span>
  );
}

function Card({
  children,
  className = "",
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm ring-1 ring-black/5 backdrop-blur transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60 ${className}`}
    >
      {children}
    </div>
  );
}

function Button({
  children,
  href,
  variant = "solid",
}: React.PropsWithChildren<{ href?: string; variant?: "solid" | "ghost" }>) {
  const classes =
    variant === "solid"
      ? "inline-flex items-center justify-center rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-2 font-semibold text-white shadow-sm transition hover:opacity-90 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
      : "inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-transparent px-4 py-2 font-semibold text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-800";
  if (href)
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  return <button className={classes}>{children}</button>;
}

// --- Dark Mode Hook
function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    if (stored) return stored;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return prefersDark ? "dark" : "light";
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return { theme, setTheme };
}

// --- Sections
function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60">
      <Container className="flex items-center justify-between py-3">
        <a
          href="#hero"
          className="font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          Loqman.dev
        </a>
        <div className="flex items-center gap-4">
          {[
            "About",
            "Skills",
            "Experience",
            "Projects",
            "Education",
            "Contact",
          ].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="hidden text-sm font-semibold text-zinc-700 hover:text-zinc-900 md:inline dark:text-zinc-300 dark:hover:text-white"
            >
              {l}
            </a>
          ))}
        </div>
      </Container>
    </nav>
  );
}

function Hero() {
  return (
    <header id="hero" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900" />
      <Container className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-semibold text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
            <span>Available for collaborations & consulting</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 md:text-5xl dark:text-white">
            {PROFILE.headline}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            {PROFILE.subhead}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {PROFILE.ctas.map((c) => (
              <Button
                key={c.label}
                href={c.href}
                variant={c.primary ? "solid" : "ghost"}
              >
                {c.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="py-16 md:py-20">
      <Container>
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            About Me
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700 dark:text-zinc-300">
            I’m {PROFILE.name}, a full‑stack engineer based in{" "}
            {PROFILE.location}. I build custom business dashboards, automation,
            and data tooling. I enjoy translating requirements into pragmatic,
            reliable systems with clear UX and strong performance.
          </p>
        </div>
      </Container>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-16 md:py-20">
      <Container>
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Skills
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Object.entries(SKILLS).map(([group, items]) => (
            <Card key={group}>
              <h3 className="mb-2 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20">
      <Container>
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Experience
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EXPERIENCE.map((job) => (
            <Card key={job.company}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {job.role}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    <strong>{job.company}</strong> • {job.period}
                  </p>
                </div>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-700 dark:text-zinc-300">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tech.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({ p }: { p: (typeof PROJECTS)[number] }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="aspect-[16/9] w-full overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          className="h-full w-full object-cover transition hover:scale-[1.02]"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          {p.title}
        </h3>
        <p className="mt-2 text-zinc-700 dark:text-zinc-300">{p.summary}</p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          <strong>Impact:</strong> {p.value}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-16 md:py-20">
      <Container>
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Projects
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="py-16 md:py-20">
      <Container>
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Education
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EDUCATION.map((e) => (
            <Card key={e.school}>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                {e.school}
              </h3>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                {e.degree}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  const social = useMemo(() => PROFILE.social.filter(Boolean), []);
  return (
    <section id="contact" className="py-16 md:py-20">
      <Container>
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Get in Touch
        </h2>
        <p className="max-w-3xl text-zinc-700 dark:text-zinc-300">
          Whether you’re looking to build a new dashboard, optimize a data
          pipeline, or discuss a consulting engagement, I’d love to hear from
          you.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button href={`mailto:${PROFILE.email}`} variant="solid">
            Email Me
          </Button>
          {social.map((s) => (
            <Button key={s.label} href={s.href} variant="ghost">
              {s.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <Container className="py-6">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
