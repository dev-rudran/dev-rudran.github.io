import { useEffect, useRef, useState, lazy, Suspense } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Download,
  X,
  ShieldCheck,
  FileCode2,
} from "lucide-react";

const Scene3DInner = lazy(() => import("./Scene3DInner.jsx"));

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Linux", href: "#linux" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const FLAGSHIPS = [
  {
    name: "pipelineguard",
    pitch: "CI/CD security gate — one command, pass/fail exit codes.",
    desc: "Scans staged changes and git history for secrets (21 rules + entropy, redacted output), audits dependencies against OSV with a license denylist and a CycloneDX 1.5 SBOM, and runs 19 checks on Dockerfiles, GitHub Actions workflows and repo hygiene (unpinned actions, write-all permissions, pull_request_target, script injection, committed .env files). A policy file turns findings into a CI exit code with severity thresholds, budgets and expiring allowances.",
    stats: ["352 tests", "10,273 lines", "21 secret rules", "SARIF 2.1.0"],
    tags: ["Python", "OSV", "CycloneDX", "GitHub Actions", "pre-commit"],
    href: "https://github.com/dev-rudran/pipelineguard",
    output: `pipelineguard 0.1.0  target: examples/vulnerable-repo

secrets  (11 finding(s), 0.03s)
  CRITICAL PIPE-SEC-001   .env:2
           AWS access key ID detected. Redacted value: AKIA...6HHC.
  CRITICAL PIPE-SEC-002   .env:3
           AWS secret access key detected. Redacted value: wJal...EY00.
  CRITICAL PIPE-SEC-003   .env:4
           GitHub token detected. Redacted value: ghp_...J4R0.
  HIGH     PIPE-SEC-018   .env:5
           Generic credential assignment detected. Redacted value: rJCZ...FCB8.
  CRITICAL PIPE-SEC-008   .env:6
           Stripe live secret key detected. Redacted value: sk_l...BVrJ.
  HIGH     PIPE-SEC-006   .env:7
           Slack token detected. Redacted value: xoxb...ghij.`,
  },
  {
    name: "cloudrift",
    pitch: "Policy-as-code scanner for Terraform plans and Kubernetes YAML.",
    desc: "53 declarative policies (35 AWS, 18 Kubernetes) covering storage, network, IAM, database, compute, messaging and logging, plus workloads, RBAC, secrets and network policy on the Kubernetes side. Fully offline — no cloud API calls, no credentials, no terraform or kubectl binary needed. Understands TF modules, replacements and cross-resource references; handles multi-document K8s YAML with source line numbers, through a small validated expression language (no eval).",
    stats: ["406 tests", "7,714 lines", "53 policies", "Py 3.10–3.13 CI"],
    tags: ["Python", "Terraform", "Kubernetes", "SARIF"],
    href: "https://github.com/dev-rudran/cloudrift",
    output: `cloudrift 0.1.0
Targets: examples/vulnerable
Policies: 49   Resources: 23

CRITICAL (8)
  CLDR-0001  S3 bucket ACL grants public access
    resource: aws_s3_bucket.logs
    fix: Set acl = "private" and remove public grants.

  CLDR-0013  IAM policy grants full administrative access
    resource: aws_iam_policy.admin
    fix: Remove the statement. Use a dedicated break-glass role with MFA.

  CLDR-0014  Root account access key is declared
    resource: aws_iam_access_key.root
    fix: Delete root access keys. Use IAM roles or federation instead.`,
  },
  {
    name: "argus-detect",
    pitch: "Streaming Linux log detection engine, mapped to MITRE ATT&CK.",
    desc: "40 bundled rules covering 57 ATT&CK technique IDs — SSH brute force and password spraying, login-after-failures, cron/systemd persistence, log and audit tampering, reverse shells, credential file access. Reads OpenSSH auth logs, RFC 3164/5424 syslog, JSON-lines and auditd with auto-detected format; malformed lines are counted, not fatal. Detection logic lives in versioned YAML behind a small rule language with sliding-window thresholds, distinct-value counts and two-stage sequences. One runtime dependency, no network, no database, no agent.",
    stats: ["314 tests", "8,542 lines", "40 rules", "57 ATT&CK IDs"],
    tags: ["Python", "YAML rules", "MITRE ATT&CK", "SARIF"],
    href: "https://github.com/dev-rudran/argus-detect",
    output: `argus 0.1.0  detection report
rules 36  |  events 196  |  files 9  |  malformed 144
window 2026-11-03 03:00:01 .. 2026-11-10 03:55:01 UTC

CRITICAL  ARGUS-0004  SSH login succeeds after repeated failures
  group: src_ip=91.240.118.172   logsource: linux/sshd
  ATT&CK: T1078 Valid Accounts; T1110.001 Password Guessing; T1021.004 SSH
  evidence (4 of 4 matched events):
    02:20:20  sshd  Failed password for root from 91.240.118.172 port 40224
    02:20:30  sshd  Failed password for root from 91.240.118.172 port 40226
    02:30:14  sshd  Accepted password for deploy from 91.240.118.172 port 44322

CRITICAL  ARGUS-0018  Shadow password file accessed
  ATT&CK: T1003 OS Credential Dumping; T1552.001 Credentials In Files`,
  },
  {
    name: "aegis-audit",
    pitch: "CIS-aligned Linux hardening auditor with weighted scoring.",
    desc: "85 rules across SSH, kernel params, filesystem permissions, accounts/passwords, logging/auditd, firewall, packages, services and crypto, each tied to a CIS reference. Scoring is weighted by severity rather than a raw pass rate, with per-category A–F grades and gates on minimum score or severity. Exceptions expire so accepted risk can't go stale silently, and baselines plus a diff command catch regressions. Remediation is dry-run by default with structured fixes only — no shell — and atomic file replacement with backups. Can audit a mounted image or container filesystem via --root with symlink-escape protection.",
    stats: ["159 tests", "9,804 lines", "85 rules", "A–F grading"],
    tags: ["Python", "CIS Benchmarks", "SARIF", "Remediation"],
    href: "https://github.com/dev-rudran/aegis-audit",
    output: `$ aegis --help
usage: aegis [-h] [--version] [--root PATH] [-f {console,json,md,html,sarif}]
             [-o PATH] [--baseline PATH] [--category NAME] [--tag TAG]
             [--fail-on {critical,high,medium,low,never}] [--min-score N]
             [--remediate] [--apply] [--no-color] [--quiet] COMMAND ...

CIS-aligned Linux host hardening auditor with weighted scoring,
time-bound exceptions, safe remediation, and CI-ready reports.

  audit     evaluate the rule pack against a host (default command)
  rules     inspect and validate rule packs
  explain   explain what a rule checks and how to fix it
  diff      compare two JSON audit reports`,
  },
  {
    name: "httpwarden",
    pitch: "Passive HTTP security header and TLS auditor.",
    desc: "Audits a site's response headers against the OWASP Secure Headers Project: CSP quality (unsafe-inline, unsafe-eval, wildcard sources), HSTS max-age and includeSubDomains, clickjacking protection via X-Frame-Options or frame-ancestors, Referrer-Policy (evaluated the way browsers do, last known token wins), Cross-Origin-Opener-Policy, Permissions-Policy, version disclosure and per-cookie Secure/HttpOnly/SameSite flags. Also checks the negotiated TLS version and certificate expiry. Strictly passive: only normal GET/HEAD requests, no payloads, so it is safe to run against sites you don't own. Weighted score with an A–F grade, cited references on every finding, console/JSON/SARIF output.",
    stats: ["131 tests", "963 lines", "11 checks", "SARIF 2.1.0"],
    tags: ["Python", "OWASP", "TLS", "SARIF"],
    href: "https://github.com/dev-rudran/httpwarden",
    output: `$ httpwarden scan https://example.com
Target: https://example.com
  Status: 200
  Score: 53.0/100  Grade: F

  [FAIL] Content-Security-Policy (high)
        No Content-Security-Policy header was sent.
  [FAIL] Strict-Transport-Security (high)
        No Strict-Transport-Security header was sent over HTTPS.
  [FAIL] Clickjacking protection (medium)
        Neither a restrictive X-Frame-Options nor CSP frame-ancestors was found.
  [PASS] Server/version disclosure (low)
        No version-identifying Server or X-Powered-By header found.
  [PASS] TLS protocol version (critical)
        Negotiated protocol TLSv1.3 is modern and acceptable.`,
  },
];

const SMALL_PROJECTS = [
  {
    name: "Secure Login System",
    desc: "bcrypt hashing, brute-force lockout, per-IP rate limiting, opaque session tokens with auto-expiry, username/email enumeration protection. All auth logic server-side.",
    tags: ["Python", "PostgreSQL", "Supabase Edge Functions"],
    href: "https://github.com/dev-rudran/Secure-Login-System",
  },
  {
    name: "Vulnerability Scanner",
    desc: "Scanner for authorised web and local targets, written to understand detection logic hands-on rather than just run a tool.",
    tags: ["Python"],
    href: "https://github.com/dev-rudran/Vulnerability-Scanner",
  },
  {
    name: "Password Strength Checker",
    desc: "Scores passwords in real time, fully client-side — no storage, no logging, no API calls.",
    tags: ["React", "Vite"],
    href: "https://github.com/dev-rudran/Password-Strength-Test",
  },
  {
    name: "Encrypted-Chat",
    desc: "Peer-to-peer encrypted chat client written in Python.",
    tags: ["Python", "Cryptography"],
    href: "https://github.com/dev-rudran/Encrypted-Chat",
  },
  {
    name: "LockedIn / FitStake",
    desc: "Landing page for a social fitness betting app concept.",
    tags: ["React"],
    href: "https://dev-rudran.github.io/LockedIn/",
  },
];

const EXPERIENCE = [
  {
    role: "Sales Supervisor & GDS Operator",
    org: "Dyninno Group, Riga",
    period: "Apr 2025 — Nov 2026",
    points: [
      "Led a sales team end to end: coaching, day-to-day performance and escalations.",
      "A team I hired and trained from scratch made USD 5,000 profit in its first month.",
      "Operate GDS travel booking platforms for reservation management.",
      "Resolve technical and operational queries, translating system behaviour into plain language for customers.",
    ],
  },
  {
    role: "Hardware Manager & PC Build Specialist",
    org: "Aarush InfoTech, Delhi",
    period: "Dec 2022 — Oct 2023",
    points: [
      "Built and configured custom systems for enterprise and individual clients.",
      "Diagnosed and resolved hardware and software faults for 50+ customers.",
      "Handled OS installation, driver management, optimisation and component sourcing.",
    ],
  },
  {
    role: "Technical & Sales Support Consultant",
    org: "Azure Telecom, India",
    period: "Apr 2022 — Nov 2022",
    points: [
      "Technical support and troubleshooting for telecom products and services.",
      "Account management and retention conversations with customers.",
    ],
  },
];

const SKILL_GROUPS = [
  { title: "Languages", items: "Python · JavaScript · SQL · Java · C · Bash" },
  { title: "Web", items: "HTML5 · CSS3 · React · Vite · REST APIs" },
  {
    title: "Systems & DevOps",
    items: "Linux (RHEL, Ubuntu) · system administration · server configuration · Git/GitHub · GitHub Actions · CI/CD · Docker (basics) · SSH hardening",
  },
  { title: "Databases", items: "PostgreSQL · SQL · schema design · query optimisation · Oracle" },
  {
    title: "Security",
    items: "Authentication & session management · bcrypt hashing · rate limiting · OWASP Top 10 · vulnerability assessment · Nmap · Wireshark · Burp Suite · firewall configuration · log monitoring",
  },
  { title: "Data & ML", items: "Pandas · NumPy · scikit-learn · Matplotlib · data cleaning · model evaluation" },
];

const CV_VARIANTS = [
  { label: "Security (primary)", file: "security.pdf" },
  { label: "Backend", file: "backend.pdf" },
  { label: "DevOps", file: "devops.pdf" },
  { label: "IT Support", file: "itsupport.pdf" },
  { label: "Automation / QA", file: "automation.pdf" },
  { label: "Frontend", file: "frontend.pdf" },
  { label: "Sales / Customer Success", file: "sales.pdf" },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function BackgroundFX() {
  return (
    <div aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-scanline" />
    </div>
  );
}

function Scene3D() {
  const [mountable, setMountable] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!reduced && isDesktop) setMountable(true);
  }, []);

  if (!mountable) return null;

  return (
    <div
      className="pointer-events-none absolute right-0 top-10 hidden h-[340px] w-[340px] lg:block"
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Scene3DInner />
      </Suspense>
    </div>
  );
}

function ScrollScrubbedScan() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    let raf = null;

    const resize = () => {
      canvas.width = canvas.clientWidth * window.devicePixelRatio;
      canvas.height = canvas.clientHeight * window.devicePixelRatio;
    };
    resize();

    const lines = [
      "$ pipelineguard scan --target .",
      "$ cloudrift check infra/",
      "$ argus-detect run --since 24h",
      "$ aegis audit --min-score 80",
      "report: all clear — 0 critical findings",
    ];

    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(Math.max((vh - rect.top) / (rect.height + vh), 0), 1);
      const dpr = window.devicePixelRatio;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      ctx.fillStyle = "#05060580";
      ctx.fillRect(0, 0, w, h);

      const revealCount = Math.floor(progress * lines.length);
      ctx.font = "13px 'JetBrains Mono', monospace";
      lines.slice(0, revealCount + 1).forEach((l, i) => {
        const isCurrent = i === revealCount;
        const charCount = isCurrent
          ? Math.floor((progress * lines.length - revealCount) * l.length)
          : l.length;
        ctx.fillStyle = i < revealCount ? "rgba(52,211,153,0.55)" : "rgba(52,211,153,0.9)";
        ctx.fillText(l.slice(0, charCount), 20, 24 + i * 22);
      });

      const barW = w - 40;
      ctx.strokeStyle = "rgba(255,255,255,0.15)";
      ctx.strokeRect(20, h - 30, barW, 6);
      ctx.fillStyle = "#34d399";
      ctx.fillRect(20, h - 30, barW * progress, 6);
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div ref={wrapRef} className="relative mx-auto mt-16 h-[26vh] max-w-5xl" aria-hidden="true">
      <div className="sticky top-24 h-48 overflow-hidden rounded-md border border-white/10">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    </div>
  );
}

function CountUp({ to, duration = 1400, suffix = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      setValue(to);
      return;
    }
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(to * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to, duration, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const STATS_STRIP = [
  { value: 5, suffix: "", label: "Maintained tools" },
  { value: 36, suffix: "k+", label: "Lines of Python" },
  { value: 1362, suffix: "", label: "Tests passing" },
  { value: 210, suffix: "", label: "Detection & policy rules" },
];

function StatsStrip() {
  return (
    <Reveal>
      <div className="relative mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4">
        {STATS_STRIP.map((s) => (
          <div key={s.label}>
            <p className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/50">{s.label}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function BootSequence({ onDone }) {
  const lines = [
    "$ pipelineguard scan --target ~/portfolio",
    "secrets: 0 found  |  deps: clean  |  ci: hardened",
    "$ whoami",
    "rudra — security tooling, not slop",
  ];
  const [text, setText] = useState("");
  const [lineIdx, setLineIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    if (lineIdx >= lines.length) {
      const t = setTimeout(onDone, 220);
      return () => clearTimeout(t);
    }
    const full = lines[lineIdx];
    let i = text.length;
    if (i >= full.length) {
      const t = setTimeout(() => {
        setLineIdx((v) => v + 1);
        setText("");
      }, 160);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setText(full.slice(0, i + 1)), 14);
    return () => clearTimeout(t);
  }, [text, lineIdx]);

  return (
    <div
      className="mb-5 h-20 rounded-md border border-white/10 bg-black/60 p-3 font-mono text-[12px] leading-relaxed text-emerald-300/90 sm:h-16"
      aria-hidden="true"
    >
      {lines.slice(0, lineIdx).map((l) => (
        <p key={l} className="truncate text-emerald-300/60">
          {l}
        </p>
      ))}
      <p className="truncate">
        {text}
        <span className="caret-blink">▌</span>
      </p>
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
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
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition:
          "opacity 0.5s cubic-bezier(0.22,1,0.36,1) " + delay + "ms, transform 0.5s cubic-bezier(0.22,1,0.36,1) " + delay + "ms",
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, id }) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-emerald-400/80">{eyebrow}</p>
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0a0c0a] text-white">
      <BackgroundFX />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <Navbar setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main">
        <Hero cvOpen={cvOpen} setCvOpen={setCvOpen} />
        <Projects />
        <Experience />
        <Linux />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Navbar({ setMenuOpen }) {
  return (
    <header className="sticky inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0a0c0a]/90 backdrop-blur">
      <nav className="flex items-center justify-between px-6 py-4 sm:px-10 lg:px-16" aria-label="Primary">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-white">
          Rudra Tushir
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-widest text-white/70 transition hover:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded border border-emerald-400/40 px-4 py-2 font-mono text-xs uppercase tracking-widest text-emerald-400 transition hover:bg-emerald-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            Contact
          </a>
        </div>
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
          onClick={() => setMenuOpen(true)}
          className="flex flex-col gap-1.5 p-2 md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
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
  if (!menuOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#0a0c0a]" role="dialog" aria-modal="true">
      <div className="flex items-center justify-between px-6 py-5">
        <span className="font-display text-lg font-semibold">Rudra Tushir</span>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="flex flex-col items-center justify-center gap-8 px-6 py-16">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-display text-3xl font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function Hero({ cvOpen, setCvOpen }) {
  const [bootDone, setBootDone] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem("bootSeen") === "1";
  });

  const handleBootDone = () => {
    window.sessionStorage.setItem("bootSeen", "1");
    setBootDone(true);
  };

  return (
    <section id="top" className="relative overflow-hidden px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24 lg:px-16">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
        aria-hidden="true"
      />
      <Scene3D />
      <div className="relative mx-auto max-w-5xl">
        {!bootDone && <BootSequence onDone={handleBootDone} />}
        <Reveal>
          <p className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-emerald-400/80">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Riga, Latvia · open to remote or on-site
          </p>
          <h1 className="font-display text-[clamp(2.2rem,6vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white">
            I build <GlitchWord text="security tooling" /> — and I can explain the risk to people
            who don't work in security.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Final-year CS student at Riga Technical University who builds security
            tooling rather than just using it. Five maintained Python projects — a
            CI/CD security gate, an IaC misconfiguration scanner, a log detection
            engine with MITRE ATT&CK mapping, a CIS-aligned Linux hardening
            auditor, and a passive HTTP header and TLS auditor. Same principles
            throughout: safe by default, credential-free,
            deterministic, SARIF output, reviewable in a pull request.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded bg-emerald-400 px-6 py-3 font-mono text-xs uppercase tracking-widest text-black transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="relative">
              <button
                type="button"
                onClick={() => setCvOpen((v) => !v)}
                aria-expanded={cvOpen}
                className="inline-flex items-center gap-2 rounded border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition hover:border-emerald-400 hover:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download CV
              </button>
              {cvOpen && (
                <div className="absolute left-0 top-full z-20 mt-2 w-64 rounded border border-white/15 bg-[#111411] p-2 shadow-xl">
                  {CV_VARIANTS.map((v) => (
                    <a
                      key={v.file}
                      href={"/cv/" + v.file}
                      download
                      className="block rounded px-3 py-2 font-mono text-xs text-white/80 transition hover:bg-white/10 hover:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
                    >
                      {v.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>
        <StatsStrip />
      </div>
      <ScrollScrubbedScan />
    </section>
  );
}

function GlitchWord({ text }) {
  const [glitching, setGlitching] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setGlitching(true), 1600);
    const t2 = setTimeout(() => setGlitching(false), 1960);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [reduced]);

  return (
    <span className={"glitch-word" + (glitching ? " glitching" : "")} data-text={text}>
      {text}
    </span>
  );
}

function FlagshipCard({ project, index }) {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 3).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = "";
  };

  return (
    <Reveal delay={0} className="scroll-mt-24">
      <article
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="card-tilt grid gap-8 rounded-lg border border-white/10 bg-white/[0.02] p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-400/80">Flagship 0{index + 1}</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">{project.name}</h3>
          <p className="mt-2 text-base text-emerald-300/90">{project.pitch}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">{project.desc}</p>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label={project.name + " stats"}>
            {project.stats.map((s) => (
              <li key={s} className="rounded border border-emerald-400/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                {s}
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={project.name + " tech"}>
            {project.tags.map((t) => (
              <li key={t} className="rounded border border-white/15 px-2.5 py-1 text-xs text-white/50">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" /> View source <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="rounded-md border border-white/15 bg-black p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" aria-hidden="true" />
            <span className="ml-2 font-mono text-[11px] text-white/60">real output, captured from the repo</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre font-mono text-[11px] leading-relaxed text-emerald-300/90">
            {project.output.split("\n").map((line, i) => {
              let cls = "text-emerald-300/90";
              if (line.includes("CRITICAL")) cls = "text-red-400";
              else if (line.includes("HIGH")) cls = "text-amber-400";
              return (
                <span key={i} className={cls}>
                  {line}
                  {"\n"}
                </span>
              );
            })}
          </pre>
        </div>
      </article>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Security tooling" title="Projects I maintain" />
        <div className="flex flex-col gap-8">
          {FLAGSHIPS.map((p, i) => (
            <FlagshipCard key={p.name} project={p} index={i} />
          ))}
        </div>

        <h3 className="mt-20 font-display text-xl font-semibold text-white">More projects</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SMALL_PROJECTS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded border border-white/10 p-6 transition hover:border-emerald-400/40 hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base font-semibold text-white">{p.name}</h4>
                <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded border border-white/15 px-2 py-0.5 text-[11px] text-white/65">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/65">
          More on GitHub: YT-Music-Lite, Shredder, Version-Manager —{" "}
          <a href="https://github.com/dev-rudran" target="_blank" rel="noreferrer" className="underline hover:text-emerald-400">
            full list
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Experience" title="Work history" />
        <div className="space-y-12">
          {EXPERIENCE.map((job) => (
            <div key={job.role} className="border-l-2 border-emerald-400/30 pl-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">{job.role}</h3>
                <span className="font-mono text-xs text-white/60">{job.period}</span>
              </div>
              <p className="mt-1 text-sm text-white/50">{job.org}</p>
              <ul className="mt-3 space-y-1.5">
                {job.points.map((pt) => (
                  <li key={pt} className="text-sm leading-relaxed text-white/60">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Linux() {
  return (
    <section id="linux" className="border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Daily driver" title="Yes, I use Arch. Btw." />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-base leading-relaxed text-white/70">
              Linux isn't a line on a CV, it's what I run. Arch across my personal
              machines, RHEL and Ubuntu on servers — pacman, the AUR, systemd and
              a bootloader I've broken and fixed enough times to stop being
              scared of it.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Equally comfortable keeping a rolling-release box stable and
              auditing a production RHEL host. If it runs Linux, I'll make it
              faster, safer, and scriptable.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Arch Linux", "pacman / AUR", "systemd", "SSH hardening", "Bash"].map((t) => (
                <span key={t} className="rounded border border-emerald-400/25 px-3 py-1 font-mono text-[11px] text-emerald-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <ArchTerminal />
        </div>
      </div>
    </section>
  );
}

function ArchTerminal() {
  const commands = [
    { cmd: "uname -a", out: "Linux arch 6.x-arch1-1-x86_64 GNU/Linux", outClass: "text-white/80" },
    { cmd: "sudo pacman -Syu", out: "→ 42 packages upgraded · 0 failed", outClass: "text-emerald-400" },
    { cmd: "whoami", out: "rudra", outClass: "font-semibold text-white" },
  ];
  const wrapRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (reduced) {
      setStarted(true);
      setRevealed(commands.length);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!started || reduced || revealed >= commands.length) return;
    const t = setTimeout(() => setRevealed((v) => v + 1), 550);
    return () => clearTimeout(t);
  }, [started, revealed, reduced]);

  return (
    <div
      ref={wrapRef}
      className="rounded-md border border-white/15 bg-black p-5"
      role="img"
      aria-label="Terminal mockup showing an Arch Linux system update and a whoami command"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" aria-hidden="true" />
        <span className="ml-2 font-mono text-[11px] text-white/60">rudra@arch — zsh</span>
      </div>
      <div className="space-y-2 font-mono text-[13px] leading-relaxed">
        {commands.slice(0, Math.max(revealed, reduced ? commands.length : 0)).map((c, i) => (
          <div key={c.cmd}>
            <p className="text-white/50">
              <span className="text-emerald-400">➜</span> ~ <span className="text-emerald-400">{c.cmd}</span>
            </p>
            <p className={c.outClass}>{c.out}</p>
          </div>
        ))}
        {started && revealed < commands.length && !reduced && (
          <p className="text-white/50">
            <span className="text-emerald-400">➜</span> ~ <span className="caret-blink text-emerald-400">▌</span>
          </p>
        )}
        {(started === false || (revealed >= commands.length && !reduced)) && (
          <p className="text-white/50">
            <span className="text-emerald-400">➜</span> ~ <span className="caret-blink">▌</span>
          </p>
        )}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Toolbox" title="Skills" />
        <div className="grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} className="rounded border border-white/10 p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400/80">{g.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{g.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Background" title="Education & certifications" />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex items-start gap-4 rounded border border-white/10 p-6">
            <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-semibold text-white">BSc Computer Science</h3>
              <p className="mt-1 text-sm text-white/50">Riga Technical University · 2023 – Feb 2027 (expected)</p>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                Data Structures · Database Management · System Programming · Networking · Cybersecurity Fundamentals · Numerical Methods
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded border border-white/10 p-6">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-semibold text-white">Certifications</h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-white/55">
                <li>
                  Introduction to Cybersecurity — Cisco Networking Academy ·{" "}
                  <a
                    href="https://www.credly.com/badges/406484f8-36b6-4f36-949e-6a7e7a1a3de5"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-emerald-400"
                  >
                    Credly
                  </a>
                </li>
                <li>
                  Cisco Networking Academy badge ·{" "}
                  <a
                    href="https://www.credly.com/badges/6b1dec4d-32b6-45dc-b960-79184b5eeb72"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-emerald-400"
                  >
                    Credly
                  </a>
                </li>
                <li>Higher Secondary Certificate, CBSE — Science with Computer Science, 2020–2022</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Get in touch" title="Let's talk" />
        <p className="max-w-xl text-base leading-relaxed text-white/60">
          Open to security / DevSecOps / SOC roles, IT support and sysadmin
          work, and backend or automation roles. Also happy to talk about
          tech sales, customer success or SDR work — the technical and
          people-facing combination is the point.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <ContactItem icon={Mail} label="Email" value="rudraworking@proton.me" href="mailto:rudraworking@proton.me" />
          <ContactItem icon={Linkedin} label="LinkedIn" value="rudra-tushir" href="https://www.linkedin.com/in/rudra-tushir/" />
          <ContactItem icon={Github} label="GitHub" value="dev-rudran" href="https://github.com/dev-rudran" />
        </div>
        <a
          href="/cv/security.pdf"
          download
          className="mt-10 inline-flex items-center gap-2 rounded bg-emerald-400 px-6 py-3 font-mono text-xs uppercase tracking-widest text-black transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <FileCode2 className="h-4 w-4" aria-hidden="true" /> Download CV (PDF)
        </a>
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
      className="flex items-center gap-3 rounded border border-white/10 p-4 transition hover:border-emerald-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
    >
      <Icon className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-widest text-white/60">{label}</span>
        <span className="block text-sm text-white/85">{value}</span>
      </span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-xs text-white/60 sm:flex-row">
        <p>© 2026 Rudra Tushir</p>
        <a href="#top" className="hover:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
          Back to top
        </a>
      </div>
    </footer>
  );
}

export default App;
