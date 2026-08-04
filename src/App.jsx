import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Crown,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  Globe,
  MapPin,
  Code2,
  BrainCircuit,
  Layout,
  Database,
  Server,
  Workflow,
  ShieldCheck,
  Network,
  Cpu,
  GraduationCap,
  BadgeCheck,
  Sparkles,
  Layers,
  Terminal,
  Boxes,
} from "lucide-react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Linux", href: "#linux" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  {
    icon: Code2,
    title: "Languages",
    items: "Python · Java · C · Bash · SQL · Assembly",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    items: "TensorFlow · scikit-learn · NumPy · Pandas · Neural Networks",
  },
  {
    icon: Layout,
    title: "Web Development",
    items: "HTML5 · CSS3 · JavaScript · React · Figma · UI/UX",
  },
  {
    icon: Database,
    title: "Databases & Data",
    items: "SQL · Oracle · Database Design · Query Optimization",
  },
  {
    icon: Server,
    title: "Backend & Systems",
    items: "Arch Linux · RHEL / Ubuntu · Bash · Server Config & Deployment",
  },
  {
    icon: Workflow,
    title: "DevOps & Tools",
    items: "Git · GitHub Actions · CI/CD · Docker · Agile / Jira",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    items: "Nmap · Wireshark · Burp Suite · OWASP · Security Hardening",
  },
  {
    icon: Network,
    title: "Networking",
    items: "TCP/IP · DNS · DHCP · OSI Model · Troubleshooting",
  },
  {
    icon: Cpu,
    title: "Hardware & IT Support",
    items: "PC Building · Diagnostics · OS Configuration · IT Support",
  },
];

const EXPERIENCE = [
  {
    role: "Open Source Developer & Contributor",
    org: "Plutonium · XLabs · AtlasOS · KernelOS",
    period: "2021 — Present",
    points: [
      "Contributed bug fixes, feature enhancements and code optimizations to production-grade open source projects.",
      "Collaborated with distributed teams of developers across the globe using Git and GitHub.",
      "Owned codebase navigation, pull request management and code review processes.",
    ],
  },
  {
    role: "Travel Agent & GDS Operator",
    org: "Dyninno",
    period: "2025 — Present",
    points: [
      "Operate Global Distribution System (GDS) platforms for travel booking and reservation management.",
      "Process customer travel arrangements with precision while guiding clients through technical and operational questions.",
    ],
  },
  {
    role: "Custom PC Builder & IT Support Specialist",
    org: "Aarush InfoTech",
    period: "2022 — 2023",
    points: [
      "Built and configured custom computers for enterprise and individual clients.",
      "Resolved hardware and software issues for 50+ customers, including OS installation and system optimization.",
      "Managed inventory and coordinated with suppliers for hardware components.",
    ],
  },
  {
    role: "Technical & Sales Support",
    org: "Azure Telecom",
    period: "2022",
    points: [
      "Provided technical support for telecommunications products and services.",
      "Assisted customers with troubleshooting, account management and retention initiatives.",
    ],
  },
  {
    role: "Personal Trainer & Floor Manager",
    org: "Iron Kingdom",
    period: "2019 — 2020",
    points: [
      "Delivered personalized fitness programs to a diverse clientele while managing gym floor operations.",
      "Built strong interpersonal and leadership skills in a high-energy environment.",
    ],
  },
];

const PROJECTS = [
  {
    name: "Plutonium",
    tag: "Call of Duty Community Platform",
    desc: "High-traffic community game platform — shipped code optimizations and feature work that improved stability for thousands of daily players.",
  },
  {
    name: "XLabs",
    tag: "Client-Side Engineering",
    desc: "Contributed fixes and build tooling for a modded game client, navigating a large legacy codebase with disciplined PR practices.",
  },
  {
    name: "AtlasOS",
    tag: "Windows Optimization Framework",
    desc: "Community feature development for an open source Windows performance framework used by a worldwide user base.",
  },
  {
    name: "Kernel Tinkering",
    tag: "System-Level Tooling",
    desc: "Low-level system utilities and hardening work for Kernel — deep Linux, boot and performance fundamentals, powered by my Arch-based daily workflow.",
  },
];

const EDUCATION = [
  {
    title: "B.Sc. Computer Science",
    org: "Riga Technical University",
    period: "2023 — 2026 (Expected)",
    detail:
      "Data Structures · Database Management · System Programming · Networking · Cybersecurity Fundamentals · Numerical Methods",
  },
  {
    title: "Professional Fitness Training Certification",
    org: "IFSI · SPEFL · EREPS Recognized",
    period: "2023",
    detail: "Demonstrates commitment to professional development and personal discipline.",
  },
  {
    title: "Higher Secondary (HSSC) — Science with Computer Science",
    org: "CBSE Board",
    period: "2020 — 2022",
  },
  {
    title: "Secondary School Certificate",
    org: "CBSE Board",
    period: "2018 — 2020",
  },
];

const CERTIFICATIONS = [
  "Arch Linux Power User — Daily Driver, AUR & System Administration",
  "Open Source Community Contributor — Plutonium, XLabs, AtlasOS, KernelOS",
  "Professional Fitness Training — IFSI, SPEFL, EREPS",
  "System Administration & Linux Proficiency — Home Labs",
  "McKinsey Forward Certification — Credly Verified",
  "Web Development — Frontend, Backend & Databases",
];

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.8s ease-out ${delay}ms, transform 0.8s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-white/50 sm:text-xs">
        {eyebrow}
      </p>
      <h2 className="font-podium text-3xl uppercase leading-[0.92] tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Skills />
      <Linux />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <nav className="flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
        <a
          href="#top"
          className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl"
        >
          Rudra&nbsp;Tushir
        </a>

        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-inter text-sm uppercase tracking-widest text-white/80 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="group hidden items-center gap-2 border border-white/30 px-6 py-3 text-xs uppercase tracking-widest transition hover:border-white/60 hover:bg-white/10 md:inline-flex"
        >
          Get In Touch
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="flex flex-col space-y-1.5 p-2 md:hidden"
        >
          <span className="h-0.5 w-6 bg-white" />
          <span className="h-0.5 w-6 bg-white" />
          <span className="h-0.5 w-4 bg-white" />
        </button>
      </nav>
    </header>
  );
}

function MobileMenu({ menuOpen, setMenuOpen }) {
  const links = [...NAV_LINKS, { label: "Get In Touch", href: "#contact" }];
  const isLast = (i) => i === links.length - 1;

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-sm transition-all duration-500 ${
        menuOpen ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <span className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl">
          Rudra&nbsp;Tushir
        </span>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="p-2"
        >
          <X className="h-7 w-7 text-white" />
        </button>
      </div>

      <div className="flex h-[calc(100%-88px)] flex-col items-center justify-center gap-8 px-6 sm:gap-10">
        {links.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={
              isLast(i)
                ? "group mt-4 flex items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest transition hover:border-white/60 hover:bg-white/10"
                : "font-podium text-4xl uppercase tracking-tight text-white transition hover:text-white/60 sm:text-5xl"
            }
            style={{
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              transition: `opacity 0.6s ease-out ${i * 80 + 100}ms, transform 0.6s ease-out ${
                i * 80 + 100
              }ms`,
            }}
          >
            {link.label}
            {isLast(i) && (
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </a>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />

      <div className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-2 animate-fade-up mb-6 lg:mb-8">
          <Crown className="h-4 w-4 text-white/70" />
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
            Software Developer · Open Source Contributor
          </span>
        </div>

        <h1 className="font-podium uppercase leading-[0.92] tracking-tight animate-fade-up-delay-1">
          <span className="block text-[clamp(2.8rem,8vw,7rem)]">Build.</span>
          <span className="block text-[clamp(2.8rem,8vw,7rem)]">Disrupt.</span>
          <span className="block text-[clamp(2.8rem,8vw,7rem)]">Conquer.</span>
        </h1>

        <p className="mt-6 max-w-md font-inter text-sm leading-relaxed text-white/70 animate-fade-up-delay-2 sm:text-base lg:mt-8">
          I craft software and systems that don't just work —{" "}
          <span className="font-bold text-white">they lead.</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up-delay-3 sm:gap-6 lg:mt-10">
          <a
            href="#work"
            className="group flex items-center gap-2 bg-black px-5 py-3 font-inter text-[11px] uppercase tracking-widest transition hover:bg-neutral-900 sm:px-7 sm:py-4 sm:text-xs"
          >
            View My Work
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <div className="hidden items-center gap-3 sm:flex">
            <Award className="h-8 w-8 text-white/50" />
            <div className="font-inter text-xs uppercase tracking-wider text-white/60">
              <p className="font-semibold">Top-Rated</p>
              <p>Open Source Contributor</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-6 animate-fade-up-delay-4 sm:mt-10 sm:gap-12 lg:mt-14 lg:gap-16">
          <Stat value="4+" label="Years of Experience" />
          <Stat value="50+" label="Customers Supported" />
          <Stat value="20+" label="Projects Delivered" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-inter text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {value}
      </p>
      <p className="mt-1 font-inter text-[9px] uppercase tracking-widest text-white/50 sm:text-xs">
        {label}
      </p>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="01 — About" title="The Developer Behind The Code" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal delay={100}>
            <p className="font-inter text-lg leading-relaxed text-white/80 sm:text-xl">
              Results-driven Computer Science student with{" "}
              <span className="font-semibold text-white">4+ years of hands-on experience</span> in
              software development, open source contribution and technical support — proven across
              production codebases, distributed teams and real-world systems.
            </p>
            <p className="mt-6 font-inter text-base leading-relaxed text-white/60 sm:text-lg">
              From debugging kernel-level projects and hardening Linux servers to designing
              responsive interfaces and securing networks, I bring a full-stack curiosity to every
              challenge. I'm passionate about scalable solutions, the open source community, and
              clean code that ships.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Arch Linux", "System Administration", "Open Source", "Cybersecurity", "AI / ML"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="border border-white/20 px-4 py-2 font-inter text-[10px] uppercase tracking-widest text-white/60 transition hover:border-white/50 hover:text-white"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </Reveal>

          <Reveal delay={250}>
            <div className="border border-white/15 p-8 sm:p-10">
              <p className="mb-8 font-inter text-[10px] uppercase tracking-[0.35em] text-white/50">
                Quick Facts
              </p>
              <Fact icon={MapPin} label="Location" value="Doma Square, Riga LV-1050, Latvia" />
              <Fact icon={Mail} label="Email" value="rudraworking@proton.me" />
              <Fact icon={Phone} label="Phone" value="+371 27861538" />
              <Fact icon={GraduationCap} label="Education" value="B.Sc. CS · Riga Technical University" />
              <Fact icon={Globe} label="Website" value="rudratushir.com" />
              <div className="mt-8 flex gap-3 border-t border-white/10 pt-8">
                <SocialLink href="https://github.com/dev-rudran" label="GitHub" icon={Github} />
                <SocialLink
                  href="https://www.linkedin.com/in/rudra-tushir/"
                  label="LinkedIn"
                  icon={Linkedin}
                />
                <SocialLink href="https://rudratushir.com" label="Website" icon={Globe} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Fact({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4 border-b border-white/10 py-4 first:pt-0 last:border-b-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
      <div>
        <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-white/40">{label}</p>
        <p className="mt-1 font-inter text-sm text-white/85">{value}</p>
      </div>
    </div>
  );
}

function SocialLink({ href, label, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="group flex items-center gap-2 border border-white/20 px-5 py-3 font-inter text-[10px] uppercase tracking-widest text-white/70 transition hover:border-white/60 hover:bg-white/10 hover:text-white"
    >
      <Icon className="h-4 w-4" />
      {label}
      <ArrowUpRight className="h-3 w-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="02 — Skills" title="What I Bring To The Table" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.title} delay={(i % 3) * 120}>
              <div className="group h-full border border-white/15 p-7 transition hover:border-white/50 hover:bg-white/[0.03]">
                <skill.icon className="mb-6 h-6 w-6 text-white/50 transition group-hover:text-white" />
                <h3 className="font-podium text-lg uppercase tracking-tight">{skill.title}</h3>
                <p className="mt-3 font-inter text-sm leading-relaxed text-white/50">
                  {skill.items}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Linux() {
  const highlights = [
    {
      icon: Layers,
      title: "Arch Linux Daily Driver",
      items: "pacman · AUR · yay · Rolling Releases · systemd",
    },
    {
      icon: Server,
      title: "Distros & Servers",
      items: "RHEL · Ubuntu · Debian · Headless Servers · SSH",
    },
    {
      icon: Terminal,
      title: "Shell & Automation",
      items: "Bash Scripting · Cron & Timers · Dotfiles · Neovim",
    },
    {
      icon: ShieldCheck,
      title: "Security Hardening",
      items: "SSH Hardening · Firewalls · fail2ban · AppArmor",
    },
    {
      icon: Cpu,
      title: "Kernel & Low-Level",
      items: "Boot Process · GRUB · System Tuning · Performance",
    },
    {
      icon: Boxes,
      title: "Home Lab & Virtualization",
      items: "QEMU/KVM · Docker · Containers · Log Monitoring",
    },
  ];

  return (
    <section
      id="linux"
      className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="03 — Linux" title="Yes, I Use Arch. Btw." />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={100}>
            <p className="font-inter text-lg leading-relaxed text-white/80 sm:text-xl">
              Linux isn't just a skill on my resume, it's my{" "}
              <span className="font-semibold text-white">daily driver</span>. I run Arch Linux
              across my personal machines and servers, and I've spent years taming the command
              line, building home labs and hardening systems from the ground up.
            </p>
            <p className="mt-6 font-inter text-base leading-relaxed text-white/60 sm:text-lg">
              From pacman and the AUR to systemd, bootloaders and kernel-level tinkering
              - I'm equally comfortable keeping a bleeding-edge Arch setup stable and
              auditing an RHEL server in production. If it runs Linux, I'll make it faster, safer
              and more automated.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Arch Linux", "pacman / AUR", "Bash", "systemd", "Hardening"].map((tag) => (
                <span
                  key={tag}
                  className="border border-green-400/30 px-4 py-2 font-inter text-[10px] uppercase tracking-widest text-green-400/80 transition hover:border-green-400 hover:text-green-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={250}>
            <div className="border border-white/20 bg-[#0a0a0a] p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-3 font-inter text-xs text-white/40">rudra@arch — zsh</span>
              </div>
              <div className="space-y-3 font-mono text-sm leading-relaxed">
                <p className="text-white/50">
                  <span className="text-green-400">➜</span> ~ <span className="text-green-400">uname -a</span>
                </p>
                <p className="text-white/85">
                  Linux arch 6.x-arch1-1-x86_64 GNU/Linux
                </p>
                <p className="text-white/50">
                  <span className="text-green-400">➜</span> ~ <span className="text-green-400">sudo pacman -Syu</span>
                </p>
                <p className="text-white/50">:: Synchronizing package databases...</p>
                <p className="text-green-400">→ 42 packages upgraded · 0 failed</p>
                <p className="text-white/50">
                  <span className="text-green-400">➜</span> ~{" "}
                  <span className="text-green-400">sudo systemctl start portfolio</span>
                </p>
                <p className="text-white/85">[OK] Built with love on Arch Linux.</p>
                <p className="text-white/50">
                  <span className="text-green-400">➜</span> ~ <span className="text-green-400">whoami</span>
                </p>
                <p className="font-semibold text-white">rudra</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 120}>
              <div className="group h-full border border-white/15 p-7 transition hover:border-green-400/60 hover:bg-white/[0.03]">
                <item.icon className="mb-6 h-6 w-6 text-green-400/80 transition group-hover:text-green-400" />
                <h3 className="font-podium text-lg uppercase tracking-tight">{item.title}</h3>
                <p className="mt-3 font-inter text-sm leading-relaxed text-white/50">
                  {item.items}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="04 — Experience" title="Places I've Left A Mark" />

        <div className="relative border-l border-white/15 pl-8 sm:pl-12">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.role} delay={100} className="relative mb-14 last:mb-0">
              <span className="absolute -left-[41px] top-2 h-2.5 w-2.5 rounded-full bg-white sm:-left-[57px]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-podium text-xl uppercase tracking-tight sm:text-2xl">
                  {job.role}
                </h3>
                <span className="font-inter text-[10px] uppercase tracking-[0.3em] text-white/50 sm:text-xs">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 font-inter text-sm uppercase tracking-widest text-white/60">
                {job.org}
              </p>
              <ul className="mt-4 space-y-2">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 font-inter text-sm leading-relaxed text-white/60"
                  >
                    <span className="mt-2 h-px w-4 shrink-0 bg-white/40" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="05 — Work" title="Open Source & Projects" />

        <div className="grid gap-5 sm:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 120}>
              <a
                href="https://github.com/dev-rudran"
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col border border-white/15 p-8 transition hover:border-white/60 hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-podium text-2xl uppercase tracking-tight sm:text-3xl">
                    {project.name}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <p className="mt-2 font-inter text-[10px] uppercase tracking-[0.3em] text-white/50">
                  {project.tag}
                </p>
                <p className="mt-5 font-inter text-sm leading-relaxed text-white/60">
                  {project.desc}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section
      id="education"
      className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="06 — Education" title="Credentials & Certifications" />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-8 font-inter text-[10px] uppercase tracking-[0.35em] text-white/50">
              Education
            </p>
            <div className="space-y-6">
              {EDUCATION.map((edu, i) => (
                <Reveal key={edu.title} delay={i * 100}>
                  <div className="border-l-2 border-white/30 pl-6 transition hover:border-white">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-podium text-lg uppercase tracking-tight">{edu.title}</h3>
                      <span className="font-inter text-[10px] uppercase tracking-[0.25em] text-white/50">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 font-inter text-sm uppercase tracking-widest text-white/60">
                      {edu.org}
                    </p>
                    {edu.detail && (
                      <p className="mt-2 font-inter text-sm leading-relaxed text-white/50">
                        {edu.detail}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-8 font-inter text-[10px] uppercase tracking-[0.35em] text-white/50">
              Certifications & Achievements
            </p>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, i) => (
                <Reveal key={cert} delay={i * 100}>
                  <div className="flex items-start gap-4 border border-white/15 px-6 py-5 transition hover:border-white/50">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                    <p className="font-inter text-sm leading-relaxed text-white/70">{cert}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={400}>
              <div className="mt-8 flex items-center gap-5 border border-white/15 p-6">
                <a
                  href="https://www.credly.com/go/7w9F5VKBd72I1vQz5Sz2P"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 transition hover:opacity-70"
                >
                  <img
                    src="https://images.credly.com/size/80x80/images/94f4180f-4139-4529-9cd1-c5ae95b12f5f/blob"
                    alt="McKinsey Forward Certification"
                    className="h-16 w-16"
                  />
                </a>
                <div>
                  <p className="font-podium text-base uppercase tracking-tight">McKinsey Forward</p>
                  <p className="mt-1 font-inter text-xs leading-relaxed text-white/50">
                    Problem-solving, communication and digital skills — verified on Credly.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 flex items-center gap-2 font-inter text-[10px] uppercase tracking-[0.35em] text-white/50 sm:text-xs">
            <Sparkles className="h-4 w-4 text-white/70" />
            07 — Contact
          </p>
          <h2 className="font-podium text-[clamp(2.2rem,6vw,5rem)] uppercase leading-[0.92] tracking-tight">
            Let's Build
            <br />
            Something Great.
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-lg font-inter text-base leading-relaxed text-white/60 sm:text-lg">
            Open to internships, freelance work, open source collaborations and interesting
            conversations. My inbox is always open.
          </p>
        </Reveal>

        <Reveal delay={350}>
          <div className="mt-12 flex flex-wrap gap-4 sm:gap-6">
            <a
              href="mailto:rudraworking@proton.me"
              className="group flex items-center gap-3 border border-white/30 px-8 py-4 font-inter text-xs uppercase tracking-widest transition hover:border-white hover:bg-white hover:text-black"
            >
              <Mail className="h-4 w-4" />
              Send An Email
            </a>
            <a
              href="https://github.com/dev-rudran"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-white/30 px-8 py-4 font-inter text-xs uppercase tracking-widest transition hover:border-white hover:bg-white hover:text-black"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rudra-tushir/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-white/30 px-8 py-4 font-inter text-xs uppercase tracking-widest transition hover:border-white hover:bg-white hover:text-black"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={450}>
          <div className="mt-16 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <ContactItem icon={Mail} label="Email" value="rudraworking@proton.me" href="mailto:rudraworking@proton.me" />
            <ContactItem icon={Phone} label="Phone" value="+371 27861538" href="tel:+37127861538" />
            <ContactItem icon={Github} label="GitHub" value="@dev-rudran" href="https://github.com/dev-rudran" />
            <ContactItem icon={Globe} label="Website" value="rudratushir.com" href="https://rudratushir.com" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactItem({ icon: Icon, label, value, href }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-4 transition hover:opacity-70"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 transition group-hover:border-white">
        <Icon className="h-4 w-4 text-white/70" />
      </span>
      <span>
        <span className="block font-inter text-[9px] uppercase tracking-[0.3em] text-white/40">
          {label}
        </span>
        <span className="block font-inter text-sm text-white/85">{value}</span>
      </span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-inter text-xs uppercase tracking-widest text-white/40">
          © 2026 Rudra Tushir — All Rights Reserved
        </p>
        <p className="font-inter text-xs uppercase tracking-widest text-white/40">
          Built With React + Tailwind CSS
        </p>
        <a
          href="#top"
          className="group flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/60 transition hover:text-white"
        >
          Back To Top
          <ArrowUpRight className="h-4 w-4 rotate-45 transition group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}

export default App;
