import { useEffect, useRef, useState } from "react";

// ─────────────────────────────────────────────────────────────
// jalexolson.com v3 — AI builder profile, in step with the resume.
// Hero -> Builds -> Approach -> Field reports -> Background ->
// More builds -> Contact.
// Earlier versions: the v1 generalist page is archived verbatim
// in jalexolson-backup-v1.jsx; the v2 consulting page (offers and
// pricing) is in git history at d526da0.
// Single default export, no required props, system fonts only.
// Facts on this page mirror the resume. Change one, change both.
// ─────────────────────────────────────────────────────────────

const PHOTO = "/jack-maroon-bells.webp";
const EMAIL = "jack@jalexolson.com";

const C = {
  paper: "#F7F8F6",
  card: "#FFFFFF",
  ink: "#182028",
  slate: "#4E5A66",
  faint: "#5D6873",
  line: "#E3E6E3",
  accent: "#E8631C",
  accentText: "#A8440E",
  accentSoft: "rgba(232,99,28,0.08)",
  green: "#1F7A4D",
  panel: "#131A21",
  panelText: "#E8ECEF",
  panelFaint: "#9AA6B0",
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
};

// ───────────── DATA (edit freely) ─────────────

const MARQUEE = [
  "Claude Code", "Claude API", "MCP servers", "n8n", "Evals", "Workflow automation",
  "TypeScript", "Python", "Postgres", "Supabase", "Cloudflare Workers",
];

// Hero numbers. Each one is backed by a build or a role further down.
const STATS = [
  ["197K", "renders logged by Rendr.it"],
  ["20K+", "price observations in BuildAGolfSim"],
  ["100+", "client sites run in production"],
  ["11", "years at an insurance and benefits firm"],
];

// The headline builds, in resume order. `points` are the resume bullets.
const BUILDS = [
  {
    // Named with Jack's go-ahead (Dec 2026) while he confirms with the client.
    name: "Atlas Payments CRM",
    status: "live",
    statusLabel: "In daily use",
    what: "A custom CRM that about 8 staff use every day",
    points: [
      "Built the company's entire CRM from scratch as a three-month client engagement. The team runs on it every day in place of Salesforce or HubSpot.",
      "Implemented an MCP server so the company's LLM can work with the CRM.",
      "Connected it to third-party applications, including credit card processing: processor file ingestion and a user offboarding flow with access revocation.",
    ],
    stack: ["Custom CRM", "MCP server", "Payments integration"],
  },
  {
    name: "BuildAGolfSim",
    status: "live",
    statusLabel: "Live",
    what: "Consumer price comparison product for golf simulators",
    href: "https://buildagolfsim.com",
    hrefLabel: "buildagolfsim.com",
    points: [
      "Took it from idea to production: prototyped in Lovable, rebuilt with Claude Code on Cloudflare Workers and Supabase, and cut over in December 2026 with every user account and password intact.",
      "Built the price pipeline from scheduled triggers through queues to a validator: 20,000+ price observations across 202 products and 49 retailers.",
      "Ran the rebuild as parallel Claude Code sessions working a backlog under written rules, with a pass-or-fail check for every fix, CI blocking deploys, and staging before production.",
    ],
    stack: ["Claude Code", "Cloudflare Workers", "Queues", "Supabase"],
    img: "/bags.webp",
    imgW: 1000,
    imgH: 633,
    imgAlt: "BuildAGolfSim home page: a room check that shows which kinds of launch monitor fit a 12 by 17 foot room, with a to-scale drawing of the room",
  },
  {
    name: "Rendr.it",
    status: "live",
    statusLabel: "In production",
    what: "Prerendering service running for 5 client websites",
    points: [
      "Built a Cloudflare Worker that serves rendered pages to search and AI crawlers while people get the app. About 197,000 renders logged as of December 2026.",
      "Contained an open-proxy abuse incident (6,844 container restarts) with a domain allowlist, per-origin rate limits and hard timeouts, with no outage for the client sites it serves.",
    ],
    stack: ["Cloudflare Workers", "Docker", "Redis"],
    img: "/rendrit-dashboard.webp",
    imgW: 1000,
    imgH: 621,
    imgAlt: "Rendr.it prerender dashboard: 610 active URLs, 100 percent success rate, prerender activity and cache hit rate charts, 5,781 pages tracked",
  },
  {
    name: "Automations and internal tools",
    status: "live",
    statusLabel: "In daily use",
    what: "The tooling I run my own work on",
    points: [
      "Built the CRM and ticketing platform that ran a 100+ site agency when nothing off the shelf fit.",
      "Run self-hosted n8n with multi-agent content workflows, Claude Code skills and an MCP server.",
      "Used AI to automate security, backups, monitoring and client revisions on the server that hosts about 30 client sites. Work I once paid a contractor for every month now takes me 1 to 3 hours a week.",
      "Python tooling: a model eval rig and a trading bot with Monte Carlo parameter sweeps.",
    ],
    stack: ["n8n", "Claude Code skills", "MCP", "Python"],
    img: "/agent-workflow.webp",
    imgW: 1000,
    imgH: 527,
    imgAlt: "Multi-agent content automation workflow with research agents, planners, and writers wired together in n8n",
  },
  {
    name: "Bylaws.app",
    status: "live",
    statusLabel: "Live site",
    href: "https://bylaws.app",
    hrefLabel: "bylaws.app",
    what: "A Claude pipeline that audits HOA governing documents against Colorado statute",
    points: [
      "A fast model screens each document and a stronger model audits it against the statute text.",
      "A regression harness built on an attorney's reviewed findings tests every prompt change before it ships.",
      "The site is live and it has no outside users yet. I list it for the testing method, not for traction.",
    ],
    stack: ["Claude API", "Regression harness", "Statute corpus"],
  },
];

// How the work goes when I sit down with a team.
const STEPS = [
  {
    icon: "search",
    title: "Watch the work",
    text:
      "I sit with the people who do the job and map the workflow before I build anything. I spent more than a decade in insurance sales and marketing myself, so I ask about the work, not the tech.",
  },
  {
    icon: "code",
    title: "Ship the simplest thing",
    text:
      "A Claude skill, an n8n workflow or a short script usually beats a platform project. I prototype fast and rebuild properly once it earns its place. BuildAGolfSim started as a Lovable prototype.",
  },
  {
    icon: "gauge",
    title: "Make it trustworthy",
    text:
      "Written rules for the coding agents, a pass-or-fail check for every fix, CI that blocks deploys, and staging before production. Prompt changes get regression tests like any other change.",
  },
  {
    icon: "plug",
    title: "Measure it and hand it off",
    text:
      "At my agency I built the dashboards that showed each client its results month over month. What I build gets documented and handed over so the team that uses it can run it.",
  },
];

// Work history, newest first. Titles and years are as Jack gave
// them in December 2026 and match the resume. `dates` is optional.
const BACKGROUND = [
  {
    org: "Independent builder",
    role: "Colorado",
    text:
      "I scope, build and run software for clients and for my own products, from first conversation to handoff and support. Recent work includes building the CRM that Atlas Payments runs on, with an MCP server for its LLM and a credit card processor integration, and several e-commerce stores, one of which I operated for a year.",
  },
  {
    org: "Levotate",
    role: "Founder · web development and marketing agency (J Faction LLC)",
    dates: "2016 to present · started as J Faction, rebranded 2020",
    text:
      "Started as a side business alongside my marketing job. Worked directly with owners of e-commerce, SaaS, B2B and B2C businesses to automate marketing and lead handling, using HubSpot at the agency. Ran 100+ client WordPress sites in production at its peak and still manage about 30 on a server I administer, in 1 to 3 hours a week, after automating security, backups, monitoring and client revisions with AI. Led a small team of developers and advertising specialists.",
  },
  {
    org: "The Olson Group",
    role: "Employee benefits and group insurance",
    dates: "VP of Marketing, 2020 to 2025 · Director of Marketing, 2014 to 2020",
    text:
      "Built the company website and managed its CRMs, Salesforce and HubSpot. Connected the CRM to the email marketing platform to automate lead generation, and built the website funnel that produced 20+ qualified leads a month. Grew website traffic 131% in a year. Set goals with leadership and the sales team, prepared budgets, and reported results to the board.",
  },
  {
    org: "State Farm",
    role: "Sales and marketing",
    dates: "2013 to 2014",
    text:
      "Passed the Property and Casualty and the Life and Health licensing exams, and hit sales quota every month.",
  },
  {
    org: "Education",
    role: "University of Nebraska-Lincoln",
    text: "B.S. in Business Administration, 2012.",
  },
];

// Smaller builds for the reel. Only projects with a screenshot.
const MORE = [
  {
    name: "OleyBot",
    kind: "live",
    img: "/oleybot.webp",
    imgAlt: "OleyBot landing page: Be first to the drop, with the Discord restock monitor dashboard showing live watching status and recent catches",
    what: "Licensed desktop automation for streamers and TCG collectors",
    detail:
      "Commercial desktop app with license validation, gated binary distribution through Supabase Edge Functions and signed URLs, and Stripe billing.",
    stack: ["Supabase", "Edge Functions", "React", "Stripe"],
  },
  {
    name: "Bonsai Mail",
    kind: "live",
    img: "/bonsai-mail.webp",
    imgAlt: "Bonsai Mail campaign analytics: 6.7K emails sent, 4.44 percent reply rate, 44 opportunities worth 22,000 dollars",
    what: "Cold email platform with multi-tenant OAuth",
    detail:
      "Sending infrastructure on Microsoft 365 and Google OAuth. I migrated the single-tenant Azure app registration to multi-tenant and hardened token refresh and delivery paths.",
    stack: ["Supabase", "Microsoft Graph", "OAuth 2.0", "React"],
  },
  {
    name: "Blocknerds",
    kind: "live",
    img: "/blocknerds.webp",
    imgAlt: "Blocknerds swing dashboard for ETH reading weak bullish at 50 percent confidence, with signal breakdown across trend, flow, structure, and exhaustion, and liquidation-sourced floor and ceiling levels",
    what: "Real-time crypto market intelligence dashboard",
    detail:
      "Live derivatives data: CVD, open interest, funding, liquidation maps, and a fleet of alert bots running under PM2 on my own server.",
    stack: ["React/Vite", "CoinGlass API", "Node", "PM2"],
  },
  {
    name: "CampSpot Finder",
    kind: "side",
    img: "/campspot-finder.webp",
    imgAlt: "CampSpot Finder ranking Colorado camping lots by overall score, with June sun position, shade and accessibility ratings, and an illustrated Jellystone Park campground map",
    detail:
      "Ranks Colorado camping lots by sun position, shade, hookups, and ten rating criteria, with month-by-month sun modeling and illustrated campground maps.",
    stack: ["React", "Maps", "Geo data"],
  },
  {
    name: "Workout Tracker",
    kind: "side",
    img: "/workout-tracker.webp",
    imgAlt: "Spartan 300 workout tracker with progress bars and rep counters for pull-ups, deadlifts, and push-ups",
    detail:
      "A no fluff training log: programs, sets, progressive overload. Fast enough to use between sets.",
    stack: ["React", "Mobile-first"],
  },
  {
    name: "Levotate",
    kind: "running",
    img: "/levotate.webp",
    imgAlt: "Levotate agency site: next-level lead generation for local businesses, with a client website preview",
    what: "My web development and marketing agency",
    detail:
      "Ran over a hundred WordPress sites in production at its peak. Still manages about 30 client sites on a server I administer, with security, backups and monitoring automated.",
    stack: ["WordPress", "cPanel/WHM", "Cloudflare", "SEO"],
  },
];

const INCIDENTS = [
  {
    id: "IR-01",
    sev: "SEV-1",
    title: "Open-proxy abuse on the prerender fleet",
    problem: "prerender endpoint abused as a free rendering proxy; containers restarted 6,844 times",
    fix: "domain allowlist, per-origin rate limits at the Worker, hard container timeouts",
    outcome: "abuse traffic to zero; the client sites it serves never saw an outage",
  },
  {
    id: "IR-02",
    sev: "SEV-2",
    title: "License gating rebuilt for OleyBot binaries",
    problem: "issued download links for licensed binaries could be shared by anyone",
    fix: "edge functions validate the license per request and issue short-lived signed URLs",
    outcome: "piracy path closed, zero added friction for real customers",
  },
  {
    id: "IR-03",
    sev: "SEV-2",
    title: "Cloudflare Workers quota exhaustion",
    problem: "traffic spike burned through the Workers request quota, every site at risk at once",
    fix: "cache in front of the Worker; tiered routing so only bot traffic pays the Worker cost",
    outcome: "request volume down an order of magnitude, headroom for the next spike",
  },
  {
    id: "IR-04",
    sev: "SEV-3",
    title: "Next.js CVE audit across client properties",
    problem: "published Next.js CVE, a hundred client properties to check by hand",
    fix: "scripted framework fingerprinting across every property, patched the exposed sites",
    outcome: "everything patched inside the disclosure window, repeatable script for the next CVE",
  },
  {
    id: "IR-05",
    sev: "SEV-3",
    title: "A headless CMS and SEO pipeline, end to end",
    problem: "retail client's React app invisible to search: no structured data, and a script-stripping bug corrupting prerendered HTML in two layers",
    fix: "Sanity Studio on their subdomain, JSON-LD structured data layer, fixed the prerender proxy, added AI crawler support",
    outcome: "marketers publish in Sanity; crawlers get complete structured HTML at the edge",
  },
];

const LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, primary: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/j-alex-olson/" },
  { label: "GitHub", href: "https://github.com/jfaction22" },
];

const BADGES = {
  live: { label: "Live", color: "#1F7A4D", border: "rgba(31,122,77,0.4)" },
  side: { label: "Side project", color: "#5D6873", border: "#E3E6E3" },
  running: { label: "Still running", color: "#1F7A4D", border: "rgba(31,122,77,0.4)" },
  wip: { label: "In progress", color: "#A8440E", border: "rgba(232,99,28,0.5)" },
};

// ───────────── SMALL PIECES ─────────────

// Inline SVG icons: zero network requests, inherit currentColor.
const ICON_PATHS = {
  code: <path d="M8 6 3 12l5 6M16 6l5 6-5 6" />,
  bot: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <path d="M12 8V4M9 4h6" />
      <circle cx="9" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  gauge: (
    <>
      <path d="M5 19a9 9 0 1 1 14 0" />
      <path d="m12 13 4-4" />
      <circle cx="12" cy="13" r="1.4" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
    </>
  ),
  plug: <path d="M9 6V2M15 6V2M7 6h10v4a5 5 0 0 1-10 0V6ZM12 15v7" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

function ArchMark() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="10"
      viewBox="0 0 12 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{ flexShrink: 0 }}
    >
      <path d="M1.5 10 V6 A4.5 4.5 0 0 1 10.5 6 V10" />
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontFamily: C.mono,
        fontSize: 12,
        letterSpacing: 2.2,
        textTransform: "uppercase",
        color: C.accentText,
        marginBottom: 14,
      }}
    >
      <ArchMark />
      {children}
    </div>
  );
}

function Chip({ children, tone = "line" }) {
  const tones = {
    line: { border: C.line, color: C.slate, bg: C.card },
    accent: { border: C.accent, color: C.accentText, bg: C.accentSoft },
    green: { border: "rgba(31,122,77,0.35)", color: C.green, bg: "rgba(31,122,77,0.07)" },
  };
  const t = tones[tone];
  return (
    <span
      style={{
        fontFamily: C.mono,
        fontSize: 11,
        padding: "3px 9px",
        borderRadius: 999,
        border: `1px solid ${t.border}`,
        color: t.color,
        background: t.bg,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function LiveDot() {
  return <span aria-hidden="true" className="pf-dot" style={{ background: C.green }} />;
}

// ───────────── PAGE ─────────────

export default function Portfolio() {
  const rootRef = useRef(null);
  const spotRef = useRef(null);
  const [perf, setPerf] = useState(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("pf-hydrated");

    // Scroll reveals. Content is fully visible without JS; this only
    // adds motion once hydrated, and only if the user allows motion.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("pf-in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      root.querySelectorAll(".pf-reveal").forEach((el) => io.observe(el));
    } else {
      root.querySelectorAll(".pf-reveal").forEach((el) => el.classList.add("pf-in"));
    }

    // Spotlight reel: scale each card by its distance from center,
    // and auto-advance like a marquee until the user takes the wheel.
    const spot = spotRef.current;
    let spotCleanup = () => {};
    if (spot) {
      const cards = Array.from(spot.children);
      let raf = 0;
      const paint = () => {
        raf = 0;
        const mid = spot.scrollLeft + spot.clientWidth / 2;
        for (const c of cards) {
          const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) / spot.clientWidth;
          const t = Math.max(0, 1 - d * 2.2);
          c.style.setProperty("--s", (0.88 + 0.16 * t).toFixed(3));
          c.style.setProperty("--o", (0.55 + 0.45 * t).toFixed(3));
          c.classList.toggle("pf-spot-live", t > 0.85);
        }
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
      spot.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      paint();

      let idx = 0;
      let hold = 0;
      const center = (i) => {
        const c = cards[i];
        spot.scrollTo({ left: c.offsetLeft - (spot.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
      };
      center(0);
      let timer = 0;
      if (!reduce) {
        timer = window.setInterval(() => {
          if (Date.now() < hold || document.hidden) return;
          idx = (idx + 1) % cards.length;
          center(idx);
        }, 4200);
        const pause = () => {
          hold = Date.now() + 9000;
          const mid = spot.scrollLeft + spot.clientWidth / 2;
          idx = cards.reduce((best, c, i) =>
            Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) <
            Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid) ? i : best, 0);
        };
        spot.addEventListener("pointerdown", pause, { passive: true });
        spot.addEventListener("wheel", pause, { passive: true });
        spot.addEventListener("touchstart", pause, { passive: true });
      }
      spotCleanup = () => {
        spot.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (timer) clearInterval(timer);
        if (raf) cancelAnimationFrame(raf);
      };
    }

    // Live performance readout: the page measures itself.
    const measure = () => {
      const nav = performance.getEntriesByType("navigation")[0];
      if (!nav) return;
      const assets = performance
        .getEntriesByType("resource")
        .reduce((sum, r) => sum + (r.transferSize || 0), 0);
      setPerf({
        ms: Math.max(1, Math.round(nav.domContentLoadedEventEnd)),
        kb: Math.round((assets + (nav.transferSize || 0)) / 1024),
      });
    };
    if (document.readyState === "complete") measure();
    else window.addEventListener("load", measure, { once: true });

    return () => {
      io && io.disconnect();
      spotCleanup();
      window.removeEventListener("load", measure);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pf-shell"
      style={{
        background: C.paper,
        color: C.ink,
        fontFamily: C.sans,
        minHeight: "100vh",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{`
        /* dot grid + faint arch tattoo, staggered like a brick pattern */
        .pf-shell {
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cpath d='M29 42 V35 a7 7 0 0 1 14 0 V42' fill='none' stroke='%23E8631C' stroke-opacity='0.09' stroke-width='1.5'/%3E%3C/svg%3E"),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cpath d='M29 42 V35 a7 7 0 0 1 14 0 V42' fill='none' stroke='%23E8631C' stroke-opacity='0.09' stroke-width='1.5'/%3E%3C/svg%3E"),
            radial-gradient(rgba(24,32,40,0.075) 1px, transparent 1px);
          background-size: 144px 144px, 144px 144px, 22px 22px;
          background-position: 0 0, 72px 72px, 0 0;
          overflow-x: clip;
        }
        .pf-shell ::selection { background: rgba(232,99,28,0.25); }
        /* highlighter swipe on the headline's key phrase */
        .pf-hl {
          background-image: linear-gradient(100deg,
            rgba(232,99,28,0) 0.5%, rgba(232,99,28,0.24) 3%,
            rgba(232,99,28,0.24) 97%, rgba(232,99,28,0) 99.5%);
          background-repeat: no-repeat;
          background-position: 0 72%;
          animation: pf-swipe .55s ease .6s both;
        }
        @keyframes pf-swipe {
          from { background-size: 0% 42%; }
          to { background-size: 100% 42%; }
        }
        /* full-bleed marquee: transform-only, pauses on hover */
        .pf-marquee {
          width: 100vw;
          margin-left: calc(50% - 50vw);
          overflow: hidden;
          border-top: 1px solid ${C.line};
          border-bottom: 1px solid ${C.line};
          background: ${C.card};
          padding: 13px 0;
        }
        .pf-marquee-track {
          display: flex;
          width: max-content;
          animation: pf-scroll 32s linear infinite;
        }
        .pf-marquee:hover .pf-marquee-track { animation-play-state: paused; }
        .pf-marquee-row { display: flex; align-items: center; }
        .pf-m-item {
          font-family: ${C.mono};
          font-size: 12px;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: ${C.slate};
          padding: 0 16px;
          white-space: nowrap;
        }
        .pf-m-sep { color: ${C.accent}; font-size: 11px; }
        @keyframes pf-scroll { to { transform: translateX(-50%); } }
        .pf-dot {
          display: inline-block;
          width: 8px; height: 8px;
          border-radius: 999px;
          box-shadow: 0 0 0 3px rgba(31,122,77,0.15);
        }
        .pf-hydrated .pf-dot { animation: pf-pulse 2.4s ease-in-out infinite; }
        @keyframes pf-pulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(31,122,77,0.15); }
          50% { box-shadow: 0 0 0 6px rgba(31,122,77,0.06); }
        }
        @keyframes pf-rise {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        /* hero intro: pure CSS, runs on load. Text fades in quickly;
           the photo animates transform only so LCP is never delayed. */
        .pf-intro > * { animation: pf-rise .5s ease both; }
        .pf-intro > *:nth-child(1) { animation-delay: .05s; }
        .pf-intro > *:nth-child(2) { animation-delay: .12s; }
        .pf-intro > *:nth-child(3) { animation-delay: .2s; }
        .pf-intro > *:nth-child(4) { animation-delay: .28s; }
        .pf-intro > *:nth-child(5) { animation-delay: .36s; }
        /* hero CTA: matches the outlined orange offset-shadow style */
        .pf-cta {
          display: inline-block;
          font-family: ${C.mono};
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.3px;
          color: ${C.accentText};
          background: ${C.accentSoft};
          border: 1px solid ${C.accent};
          padding: 14px 36px;
          border-radius: 10px;
          text-decoration: none;
          box-shadow: 3px 3px 0 ${C.accent};
          transition: transform .15s ease, box-shadow .15s ease, background .15s ease;
        }
        .pf-cta:hover {
          background: rgba(232,99,28,0.14);
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0 ${C.accent};
        }
        @keyframes pf-settle {
          from { transform: translateY(22px); }
          to { transform: translateY(0); }
        }
        /* scroll reveals: hidden ONLY after hydration (.pf-hydrated),
           so the page is complete for crawlers and no-JS visitors */
        .pf-hydrated .pf-reveal {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity .55s ease, transform .55s ease;
        }
        .pf-hydrated .pf-reveal.pf-in { opacity: 1; transform: none; }
        /* cards stagger in behind their section (animation, not
           transition, so hover transforms stay instant) */
        .pf-hydrated .pf-reveal .pf-card { opacity: 0; }
        .pf-hydrated .pf-reveal.pf-in .pf-card { animation: pf-rise .5s ease both; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(2) { animation-delay: .07s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(3) { animation-delay: .14s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(4) { animation-delay: .21s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(5) { animation-delay: .28s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(6) { animation-delay: .35s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(7) { animation-delay: .42s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(8) { animation-delay: .49s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(9) { animation-delay: .56s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(10) { animation-delay: .63s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(11) { animation-delay: .7s; }
        .pf-hydrated .pf-reveal.pf-in .pf-card:nth-child(12) { animation-delay: .77s; }
        /* nav underline sweep */
        .pf-nav a { position: relative; }
        .pf-nav a::after {
          content: "";
          position: absolute; left: 0; bottom: -3px;
          width: 100%; height: 1.5px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .25s ease;
        }
        .pf-nav a:hover::after, .pf-nav a:focus-visible::after { transform: scaleX(1); }
        /* keyboard navigation: visible focus everywhere */
        .pf-root a:focus-visible, .pf-root button:focus-visible {
          outline: 2px solid ${C.accent};
          outline-offset: 2px;
          border-radius: 4px;
        }
        .pf-hero { display: grid; grid-template-columns: 1.2fr .8fr; gap: 44px; align-items: center; }
        /* arch frame: top corners fully round (browser clamps 999px
           to half the width), bottom matches the card radius */
        .pf-hero-photo { --pf-arch: 999px 999px 22px 22px; }
        /* Shadow lives on the wrapper so it traces the arch and the
           offset panel together. */
        .pf-photo-frame {
          position: relative;
          /* reserve room for the offset accent panel so it never
             overflows the layout and causes horizontal scroll */
          margin: 0 12px 12px 0;
          filter: drop-shadow(0 8px 18px rgba(24, 32, 40, 0.10))
                  drop-shadow(0 22px 56px rgba(24, 32, 40, 0.14));
          animation: pf-settle .7s ease both;
          transition: transform .3s ease, filter .3s ease;
        }
        .pf-hydrated .pf-photo-frame:hover {
          transform: translateY(-4px);
          filter: drop-shadow(0 10px 22px rgba(24, 32, 40, 0.12))
                  drop-shadow(0 30px 68px rgba(24, 32, 40, 0.17));
        }
        .pf-photo-frame::before {
          content: "";
          position: absolute;
          inset: 0;
          transform: translate(12px, 12px);
          background: ${C.accent};
          opacity: 0.9;
          border-radius: var(--pf-arch);
        }
        .pf-photo { width: 100%; height: auto; display: block; position: relative; border-radius: var(--pf-arch); }
        /* ── stats strip: numbers instead of paragraphs ── */
        .pf-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          margin-top: 46px;
          border-top: 1px solid ${C.line};
          animation: pf-rise .6s ease .45s both;
        }
        .pf-stat { padding: 18px 18px 0 0; }
        .pf-stat + .pf-stat { border-left: 1px solid ${C.line}; padding-left: 18px; }
        .pf-stat-n {
          font-family: ${C.mono};
          font-weight: 700;
          font-size: clamp(24px, 3.4vw, 38px);
          letter-spacing: -1px;
          color: ${C.ink};
        }
        .pf-stat-l {
          font-family: ${C.mono};
          font-size: 11px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: ${C.faint};
          margin-top: 4px;
        }
        /* ── builds: one card per headline build, screenshot beside
           the resume bullets. Alternate sides on wide screens. ── */
        .pf-builds { display: grid; gap: 22px; }
        .pf-build {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 34px;
          align-items: center;
          background: ${C.card};
          border: 1px solid ${C.line};
          border-radius: 18px;
          padding: 28px;
        }
        .pf-build:nth-child(even) .pf-build-media { order: 2; }
        .pf-build-solo { grid-template-columns: 1fr; }
        .pf-build-media img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 12px;
          border: 1px solid ${C.line};
          box-shadow: 0 10px 30px rgba(24,32,40,0.10);
        }
        .pf-build-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 6px; }
        .pf-build-name { font-size: 22px; font-weight: 800; letter-spacing: -0.4px; margin: 0; }
        .pf-build-what { font-size: 14px; font-weight: 700; color: ${C.accentText}; margin: 0 0 12px; }
        .pf-build-points { margin: 0 0 16px; padding-left: 18px; display: grid; gap: 9px; }
        .pf-build-points li { font-size: 14.5px; color: ${C.slate}; line-height: 1.6; }
        .pf-build-points li::marker { color: ${C.accent}; }
        .pf-build-solo .pf-build-points { max-width: 760px; }
        .pf-build-link {
          display: inline-block;
          font-family: ${C.mono};
          font-size: 12.5px;
          font-weight: 700;
          color: ${C.accentText};
          text-decoration: none;
          border-bottom: 1px solid rgba(232,99,28,0.45);
          margin-bottom: 14px;
        }
        .pf-build-link:hover { border-bottom-color: ${C.accent}; }
        /* ── approach: four steps in a row ── */
        .pf-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .pf-step {
          background: ${C.card};
          border: 1px solid ${C.line};
          border-radius: 14px;
          padding: 20px 20px 22px;
        }
        .pf-step-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: ${C.accentText};
          font-family: ${C.mono};
          font-size: 12px;
          letter-spacing: 1.6px;
          margin-bottom: 14px;
        }
        .pf-step-title { font-size: 16px; font-weight: 800; margin: 0 0 8px; }
        .pf-step-text { font-size: 13.5px; color: ${C.slate}; line-height: 1.65; margin: 0; }
        /* ── background: work history as a ruled list ── */
        .pf-bg { border-top: 1px solid ${C.line}; }
        .pf-bg-row {
          display: grid;
          grid-template-columns: 250px 1fr;
          gap: 28px;
          padding: 20px 0;
          border-bottom: 1px solid ${C.line};
        }
        .pf-bg-org { font-size: 16px; font-weight: 800; }
        .pf-bg-role {
          font-family: ${C.mono};
          font-size: 11.5px;
          letter-spacing: 0.4px;
          color: ${C.faint};
          line-height: 1.6;
          margin-top: 4px;
        }
        .pf-bg-text { font-size: 14.5px; color: ${C.slate}; line-height: 1.7; margin: 0; max-width: 640px; }
        @media (max-width: 860px) {
          .pf-build { grid-template-columns: 1fr; gap: 20px; padding: 20px; }
          .pf-build:nth-child(even) .pf-build-media { order: 0; }
          .pf-steps { grid-template-columns: 1fr 1fr; }
          .pf-bg-row { grid-template-columns: 1fr; gap: 8px; }
        }
        @media (max-width: 560px) {
          .pf-steps { grid-template-columns: 1fr; }
          .pf-nav-opt { display: none; }
        }
        /* ── the spotlight reel: every project on a center-stage
           carousel. Scroll-snap + a tiny scale-by-distance script;
           the centered card is the exhibit, neighbors recede. ── */
        .pf-spot {
          display: flex;
          gap: 22px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 26px calc(50% - 190px) 34px;
          scrollbar-width: none;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
        }
        .pf-spot::-webkit-scrollbar { display: none; }
        .pf-spot-card {
          flex: 0 0 380px;
          scroll-snap-align: center;
          position: relative;
          background: ${C.card};
          border: 1px solid ${C.line};
          border-radius: 16px;
          padding: 12px 12px 18px;
          box-shadow: 0 10px 26px rgba(24,32,40,0.07);
          transform: scale(var(--s, 0.88));
          opacity: var(--o, 0.55);
          transition: box-shadow .3s ease;
          will-change: transform, opacity;
        }
        .pf-spot-live { box-shadow: 0 18px 40px rgba(24,32,40,0.13); }
        .pf-gart {
          aspect-ratio: 16 / 10;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(24,32,40,0.045);
          font-family: ${C.mono};
          font-size: 10px;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: ${C.faint};
          overflow: hidden;
        }
        .pf-gart img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .pf-gbadge {
          position: absolute;
          top: -10px;
          left: 16px;
          z-index: 2;
          font-family: ${C.mono};
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          background: #FFFFFF;
          border: 1px solid;
          border-radius: 999px;
          padding: 3px 9px;
        }
        .pf-gplaque { padding: 14px 6px 0; }
        .pf-gname { font-size: 15px; font-weight: 800; }
        .pf-gwhat { font-size: 12.5px; font-weight: 700; color: ${C.accentText}; margin: 4px 0 7px; }
        .pf-gdesc {
          font-size: 12.5px;
          color: ${C.slate};
          line-height: 1.6;
          margin: 0 0 9px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 4.3em;
        }
        .pf-gmedium {
          font-family: ${C.mono};
          font-size: 10.5px;
          letter-spacing: 1.1px;
          text-transform: uppercase;
          color: ${C.faint};
        }
        @media (max-width: 560px) {
          .pf-spot { padding: 26px calc(50% - 150px) 30px; gap: 16px; }
          .pf-spot-card { flex-basis: 300px; }
        }
                /* ── the terminal: incidents as a live console ── */
        .pf-term {
          background: ${C.panel};
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 18px 44px rgba(24,32,40,0.18);
        }
        .pf-term-bar {
          display: flex;
          align-items: center;
          gap: 7px;
          background: #0D1319;
          padding: 11px 16px;
        }
        .pf-term-dot { width: 11px; height: 11px; border-radius: 999px; }
        .pf-term-title {
          font-family: ${C.mono};
          font-size: 11.5px;
          color: ${C.panelFaint};
          margin-left: 10px;
        }
        .pf-term-body {
          font-family: ${C.mono};
          font-size: 12.5px;
          line-height: 1.7;
          color: #C7D0D8;
          padding: 20px 22px 22px;
        }
        .pf-term-cmd { color: ${C.panelFaint}; margin-bottom: 14px; }
        .pf-term-entry { margin-bottom: 18px; }
        .pf-term-head { color: ${C.panelText}; font-weight: 700; }
        .pf-term-id { color: ${C.accent}; font-weight: 400; }
        .pf-term-kv {
          display: grid;
          grid-template-columns: 76px 1fr;
          gap: 10px;
          padding-left: 14px;
        }
        .pf-term-k { color: ${C.accent}; }
        .pf-term-ok { color: #3FCF8E; }
        .pf-term-saved { color: #3FCF8E; font-weight: 700; }
        .pf-cursor { display: inline-block; width: 8px; background: #C7D0D8; }
        .pf-hydrated .pf-cursor { animation: pf-blink 1.1s steps(1) infinite; }
        @keyframes pf-blink { 50% { opacity: 0; } }
        /* ── ghost labels on section edges ── */
        .pf-ghost {
          position: absolute;
          top: 20px;
          right: 4px;
          writing-mode: vertical-rl;
          font-family: ${C.mono};
          font-weight: 800;
          font-size: clamp(56px, 7vw, 92px);
          letter-spacing: 8px;
          color: transparent;
          -webkit-text-stroke: 1px rgba(24,32,40,0.10);
          user-select: none;
          pointer-events: none;
        }
        /* render perf for sections far below the fold only (.pf-cv).
           Not on the hero, the builds or the field reports terminal:
           content-visibility's paint containment would clip their
           drop shadows. */
        .pf-cv { content-visibility: auto; contain-intrinsic-size: auto 600px; }
        @media (max-width: 1200px) {
          .pf-ghost { display: none; }
        }
        @media (max-width: 760px) {
          .pf-hero { grid-template-columns: 1fr; gap: 28px; }
          .pf-hero-photo { max-width: 420px; }
          .pf-stats { grid-template-columns: 1fr 1fr; }
          .pf-stat:nth-child(3) { border-left: none; padding-left: 0; }
          .pf-stat { padding-top: 14px; }
        }
        .pf-card { transition: background .2s ease; }
        @media (prefers-reduced-motion: reduce) {
          .pf-hydrated .pf-reveal { opacity: 1; transform: none; transition: none; }
          .pf-hydrated .pf-dot { animation: none; }
          .pf-intro > *, .pf-photo-frame, .pf-stats, .pf-hydrated .pf-reveal.pf-in .pf-card { animation: none; opacity: 1; }
          .pf-hydrated .pf-reveal .pf-card { opacity: 1; }
          .pf-hydrated .pf-photo-frame:hover { transform: none; }
          .pf-nav a::after { transition: none; }
          .pf-cta { transition: none; }
          .pf-cta:hover { transform: none; }
          .pf-marquee-track { animation: none; }
          .pf-hl { animation: none; background-size: 100% 42%; }
          .pf-spot-card { transition: none; }
          .pf-hydrated .pf-cursor { animation: none; }
        }
      `}</style>

      <div className="pf-root" style={{ maxWidth: 1040, margin: "0 auto", padding: "0 22px" }}>
        {/* header */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            padding: "22px 0",
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          <div style={{ fontFamily: C.mono, fontSize: 13, fontWeight: 700, letterSpacing: 0.5 }}>
            jalexolson<span style={{ color: C.accentText }}>.com</span>
          </div>
          <nav className="pf-nav" aria-label="Sections" style={{ display: "flex", gap: 18, fontFamily: C.mono, fontSize: 12 }}>
            <a href="#builds" style={{ color: C.slate, textDecoration: "none" }}>Builds</a>
            <a href="#approach" className="pf-nav-opt" style={{ color: C.slate, textDecoration: "none" }}>Approach</a>
            <a href="#background" className="pf-nav-opt" style={{ color: C.slate, textDecoration: "none" }}>Background</a>
            <a href="#contact" style={{ color: C.accentText, textDecoration: "none" }}>Contact</a>
          </nav>
        </header>

        <main>

        {/* hero */}
        <section aria-labelledby="hero-title" style={{ padding: "64px 0 56px" }}>
          <div className="pf-hero">
            <div className="pf-intro">
              <Eyebrow>J Alex Olson · AI builder · Colorado</Eyebrow>
              <h1
                id="hero-title"
                style={{
                  fontSize: "clamp(32px, 5vw, 50px)",
                  fontWeight: 800,
                  letterSpacing: "-0.022em",
                  lineHeight: 1.08,
                  margin: "0 0 18px",
                }}
              >
                I find the work that costs a team the most hours and{" "}
                <span className="pf-hl">rebuild it with AI</span>.
              </h1>
              <p style={{ fontSize: 17, color: C.slate, lineHeight: 1.7, maxWidth: 560, margin: "0 0 26px" }}>
                Then I stay until people use it. I came up on the business side: insurance sales,
                more than a decade leading marketing at an employee benefits firm, and founding a
                web agency that ran 100+ client sites. For the past two years I have built and run production software
                with Claude Code, the Claude API and MCP, with written rules and tests so the
                output can be trusted.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 22px" }}>
                <a href="#builds" className="pf-cta">See what I've built</a>
                <a
                  href={`mailto:${EMAIL}`}
                  style={{ fontFamily: C.mono, fontSize: 13, color: C.slate, textDecoration: "none", borderBottom: `1px solid ${C.line}` }}
                >
                  {EMAIL}
                </a>
              </div>
            </div>
            <div className="pf-hero-photo">
              <div className="pf-photo-frame">
                <img
                  className="pf-photo"
                  src={PHOTO}
                  srcSet="/jack-maroon-bells-480.webp 480w, /jack-maroon-bells.webp 780w"
                  sizes="(max-width: 760px) 90vw, 400px"
                  alt="J Alex Olson standing at Maroon Lake below the Maroon Bells near Aspen, Colorado"
                  width="780"
                  height="1040"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* stats strip: the proof, as numbers */}
          <div className="pf-stats">
            {STATS.map(([n, l]) => (
              <div key={l} className="pf-stat">
                <div className="pf-stat-n">{n}</div>
                <div className="pf-stat-l">{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* marquee: decorative, so aria-hidden; content exists elsewhere */}
        <div className="pf-marquee" aria-hidden="true">
          <div className="pf-marquee-track">
            {[0, 1].map((i) => (
              <div key={i} className="pf-marquee-row">
                {MARQUEE.map((m) => (
                  <span key={m} className="pf-m-item">
                    {m} <span className="pf-m-sep"> ✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* builds: the resume's "Built with AI and in use" section */}
        <section id="builds" aria-labelledby="builds-title" className="pf-reveal" style={{ padding: "48px 0 54px" }}>
          <Eyebrow>Built with AI and in use</Eyebrow>
          <h2 id="builds-title" style={{ fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 800, letterSpacing: -0.6, margin: "0 0 26px" }}>
            Things I built that people use
          </h2>
          <div className="pf-builds">
            {BUILDS.map((b) => (
              <article key={b.name} className={"pf-build pf-card" + (b.img ? "" : " pf-build-solo")}>
                {b.img ? (
                  <div className="pf-build-media">
                    <img src={b.img} alt={b.imgAlt} width={b.imgW} height={b.imgH} loading="lazy" decoding="async" />
                  </div>
                ) : null}
                <div>
                  <div className="pf-build-head">
                    <h3 className="pf-build-name">{b.name}</h3>
                    <Chip tone={{ live: "green", wip: "accent" }[b.status] || "line"}>{b.statusLabel}</Chip>
                  </div>
                  <p className="pf-build-what">{b.what}</p>
                  {b.href ? (
                    <a className="pf-build-link" href={b.href}>{b.hrefLabel} ↗</a>
                  ) : null}
                  <ul className="pf-build-points">
                    {b.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {b.stack.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* approach */}
        <section id="approach" aria-labelledby="approach-title" className="pf-reveal" style={{ padding: "26px 0 54px" }}>
          <Eyebrow>Approach</Eyebrow>
          <h2 id="approach-title" style={{ fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 800, letterSpacing: -0.6, margin: "0 0 26px" }}>
            How I work with a team
          </h2>
          <div className="pf-steps">
            {STEPS.map((s, i) => (
              <div key={s.title} className="pf-step pf-card">
                <div className="pf-step-top">
                  <span>0{i + 1}</span>
                  <Icon name={s.icon} />
                </div>
                <h3 className="pf-step-title">{s.title}</h3>
                <p className="pf-step-text">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* incident reports */}
        <section id="incidents" aria-labelledby="incidents-title" className="pf-reveal" style={{ padding: "26px 0 54px", position: "relative" }}>
          <div className="pf-ghost" aria-hidden="true">PAGED</div>
          <Eyebrow>Field reports</Eyebrow>
          <h2 id="incidents-title" style={{ fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 800, letterSpacing: -0.6, margin: "0 0 26px" }}>
            Problems I've actually been paged for
          </h2>
          <div className="pf-term">
            <div className="pf-term-bar">
              <span className="pf-term-dot" style={{ background: C.accent }} />
              <span className="pf-term-dot" style={{ background: "#F2C744" }} />
              <span className="pf-term-dot" style={{ background: "#3FCF8E" }} />
              <span className="pf-term-title">alex@edge: ~/ops</span>
            </div>
            <div className="pf-term-body">
              <div className="pf-term-cmd">$ tail -f incidents.log</div>
              {INCIDENTS.map((ir) => (
                <div key={ir.id} className="pf-term-entry">
                  <div className="pf-term-head">
                    <span className="pf-term-id">[{ir.id}]</span> <span className="pf-term-id">[{ir.sev}]</span> {ir.title}
                  </div>
                  <div className="pf-term-kv"><span className="pf-term-k">problem</span><span>{ir.problem}</span></div>
                  <div className="pf-term-kv"><span className="pf-term-k">fix</span><span>{ir.fix}</span></div>
                  <div className="pf-term-kv">
                    <span className="pf-term-k">outcome</span>
                    <span>{ir.outcome} <span className="pf-term-ok">✓ resolved</span></span>
                  </div>
                </div>
              ))}
              <div aria-hidden="true">$ <span className="pf-cursor">&nbsp;</span></div>
            </div>
          </div>
        </section>

        {/* background: the resume's experience section */}
        <section id="background" aria-labelledby="background-title" className="pf-reveal pf-cv" style={{ padding: "26px 0 54px" }}>
          <Eyebrow>Background</Eyebrow>
          <h2 id="background-title" style={{ fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 800, letterSpacing: -0.6, margin: "0 0 10px" }}>
            Business side first, then builder
          </h2>
          <p style={{ fontSize: 15, color: C.slate, lineHeight: 1.7, maxWidth: 640, margin: "0 0 24px" }}>
            I sold insurance and ran marketing before I wrote software, so I know what the
            people I build for are trying to get done.
          </p>
          <div className="pf-bg">
            {BACKGROUND.map((e) => (
              <div key={e.org} className="pf-bg-row">
                <div>
                  <div className="pf-bg-org">{e.org}</div>
                  <div className="pf-bg-role">
                    {e.role}
                    {e.dates ? <><br />{e.dates}</> : null}
                  </div>
                </div>
                <p className="pf-bg-text">{e.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* more builds: the spotlight reel */}
        <section id="more" aria-labelledby="more-title" className="pf-reveal pf-cv" style={{ padding: "26px 0 54px" }}>
          <Eyebrow>More builds</Eyebrow>
          <h2 id="more-title" style={{ fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 800, letterSpacing: -0.6, margin: "0 0 26px" }}>
            Other things I've shipped
          </h2>
          <div className="pf-spot" ref={spotRef}>
            {MORE.map((p) => (
              <div key={p.name} className="pf-spot-card">
                <span className="pf-gbadge" style={{ color: BADGES[p.kind].color, borderColor: BADGES[p.kind].border }}>
                  {BADGES[p.kind].label}
                </span>
                <div className="pf-gart">
                  <img src={p.img} alt={p.imgAlt || p.name} loading="lazy" decoding="async" />
                </div>
                <div className="pf-gplaque">
                  <div className="pf-gname">{p.name}</div>
                  {p.what ? <div className="pf-gwhat">{p.what}</div> : null}
                  <p className="pf-gdesc">{p.detail}</p>
                  <div className="pf-gmedium">Stack · {p.stack.join(" · ")}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        </main>

        {/* contact */}
        <footer id="contact" style={{ padding: "26px 0 64px", borderTop: `1px solid ${C.line}` }}>
          <Eyebrow>Contact</Eyebrow>
          <h2 style={{ fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 800, letterSpacing: -0.6, margin: "0 0 14px" }}>
            Want to see one of these running?
          </h2>
          <p style={{ fontSize: 15, color: C.slate, lineHeight: 1.7, maxWidth: 560, margin: "0 0 24px" }}>
            I'm open to full-time AI builder roles. Email me and I'll walk you through any build
            on this page live: the pipeline, the checks, and what I would do differently.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {LINKS.map(({ label, href, primary }) => (
              <a
                key={label}
                href={href}
                style={{
                  fontFamily: C.mono,
                  fontSize: 13,
                  textDecoration: "none",
                  padding: "9px 16px",
                  borderRadius: 8,
                  border: `1px solid ${primary ? C.accent : C.line}`,
                  boxShadow: primary ? `3px 3px 0 ${C.accent}` : "none",
                  background: primary ? C.accentSoft : C.card,
                  color: primary ? C.accentText : C.slate,
                }}
              >
                {label} ↗
              </a>
            ))}
          </div>

          {/* live performance readout: the page measures itself */}
          <div
            aria-live="polite"
            style={{
              fontFamily: C.mono,
              fontSize: 11.5,
              color: C.faint,
              marginTop: 36,
              minHeight: 18,
              lineHeight: 1.9,
            }}
          >
            {perf
              ? `This page became interactive in ${perf.ms} ms and transferred about ${perf.kb} KB. Measured live in your browser, just now.`
              : "This page measures its own performance once it loads."}
          </div>
          <div style={{ fontFamily: C.mono, fontSize: 11.5, color: C.faint, lineHeight: 1.9 }}>
            System fonts only. Motion respects your reduced motion setting. Fully keyboard navigable.
          </div>
          <div style={{ fontFamily: C.mono, fontSize: 11, color: C.faint, marginTop: 20 }}>
            © {new Date().getFullYear()} J Alex Olson · Built with Astro and React.
          </div>
        </footer>
      </div>
    </div>
  );
}
