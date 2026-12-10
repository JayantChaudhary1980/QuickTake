import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import {
  Bot,
  ExternalLink,
  Mail,
  Phone,
  FileText,
  ListChecks,
  Mic,
  PlayCircle,
  Share2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/logo";

const PORTFOLIO = "https://personal-portfolio-nine-nu-61.vercel.app/";

// title, text, icon, accent colour, width on desktop
const features = [
  [
    "Transcripts you can search",
    "Drop in audio or video and get the words back.",
    Mic,
    "#a78bfa",
    "md:col-span-4",
  ],
  [
    "Summaries",
    "Two hours of talk, read in two minutes.",
    FileText,
    "#38bdf8",
    "md:col-span-2",
  ],
  [
    "Action items",
    "Tasks and decisions, pulled out for you.",
    ListChecks,
    "#34d399",
    "md:col-span-2",
  ],
  [
    "Ask your meeting",
    "\u201cWhat did we decide about deployment?\u201d Just ask.",
    Bot,
    "#fbbf24",
    "md:col-span-4",
  ],
  [
    "YouTube",
    "Paste a link, get the same notes.",
    PlayCircle,
    "#fb7185",
    "md:col-span-3",
  ],
  [
    "Share links",
    "Send your team one link.",
    Share2,
    "#818cf8",
    "md:col-span-3",
  ],
];

const css = `
.qt{background:#0a0a0a;color:#ededf2}
.qt-grad{background:linear-gradient(90deg,#a78bfa,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent}
@property --a{syntax:"<angle>";initial-value:0deg;inherits:false}
.qt-btn{border:2px solid transparent;background:linear-gradient(#111,#111) padding-box,conic-gradient(from var(--a),#f43f5e,#fb923c,#facc15,#4ade80,#22d3ee,#6366f1,#a855f7,#f43f5e) border-box;animation:qt-spin 3s linear infinite}
.qt-card{transition:transform .4s cubic-bezier(.34,1.8,.64,1),border-color .3s}
.qt-card:hover{transform:translateY(-6px);border-color:var(--c)}
@keyframes qt-spin{to{--a:360deg}}
@media (prefers-reduced-motion:reduce){.qt-btn{animation:none}.qt-card{transition:none}}
`;

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

export default function LandingPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = readUser();
  const photo = user?.avatar || user?.picture || user?.profilePicture;
  const [note, setNote] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const fail = () => setNote("Sign-in didn't work. Please try again.");
  const signIn = async ({ credential }) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/google`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential }),
        },
      );
      const data = await res.json();
      if (!res.ok || !data.token) return fail();
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/dashboard";
    } catch {
      fail();
    }
  };
  const start = () =>
    token
      ? navigate("/dashboard")
      : setNote("Sign in with Google, top right, to start.");

  const cta = (label) => (
    <button
      onClick={start}
      className="qt-btn w-fit cursor-pointer rounded-xl px-8 py-3.5 font-semibold text-white"
    >
      {label}
    </button>
  );

  return (
    <div className="qt dark min-h-screen">
      <style>{css}</style>

      {/* glass header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/60 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
          <Logo
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
          <div className="hidden gap-8 text-sm text-white/60 md:flex">
            {[
              ["Features", "#features"],
              ["Pricing", "#cta"],
              ["Contact", "#contact"],
            ].map(([n, h]) => (
              <a key={n} href={h} className="hover:text-white">
                {n}
              </a>
            ))}
          </div>
          {token ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 text-sm">
                {photo ? (
                  <img
                    src={photo}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="size-8 rounded-full"
                  />
                ) : (
                  <span className="flex size-8 items-center justify-center rounded-full bg-muted">
                    {user?.name?.[0] || "U"}
                  </span>
                )}
                <span className="hidden sm:inline">{user?.name || "User"}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-auto min-w-0 p-1"
              >
                <DropdownMenuItem
                  onSelect={logout}
                  className="cursor-pointer font-medium text-red-400 data-[highlighted]:bg-red-500/10 data-[highlighted]:text-red-400"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <GoogleLogin
              theme="filled_black"
              shape="pill"
              text="signin"
              onSuccess={signIn}
              onError={fail}
            />
          )}
        </nav>
      </header>

      {/* hero */}
      <section className="relative flex h-svh min-h-[640px] items-center overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover object-right opacity-30 md:opacity-100"
          src="/hero.mp4?v=2"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_30%,#7c3aed33,transparent),linear-gradient(0deg,#0a0a0a,transparent_25%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-16 md:px-10">
          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
            Skip the hour.
            <span className="block pb-2 text-[#b7a6f6]">Keep the point.</span>
          </h1>
          <p className="mb-10 mt-5 max-w-md text-lg text-white/60">
            QuickTake turns meetings, lectures and YouTube videos into notes you
            can question.
          </p>
          {cta("Start for free")}
          <p role="status" className="mt-5 h-5 text-sm text-violet-300">
            {note}
          </p>
        </div>
      </section>

      {/* features: uneven grid, one colour each */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24"
      >
        <h2 className="mb-12 text-4xl font-semibold tracking-tight md:text-5xl">
          One recording in.{" "}
          <span className="text-[#b7a6f6]">Everything out.</span>
        </h2>
        <div className="grid gap-4 md:grid-cols-6">
          {features.map(([title, text, Icon, c, span]) => (
            <article
              key={title}
              style={{
                "--c": c,
                background: `radial-gradient(120% 100% at 100% 0%, ${c}26, #141414 60%)`,
              }}
              className={`qt-card relative min-h-56 overflow-hidden rounded-3xl border border-white/10 p-8 ${span}`}
            >
              <Icon
                className="absolute -right-6 -top-6 size-40 opacity-15"
                style={{ color: c }}
              />
              <Icon className="mb-12 size-7" style={{ color: c }} />
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-white/60">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="cta"
        className="scroll-mt-16 bg-[radial-gradient(50%_70%_at_50%_100%,#7c3aed40,transparent)] px-6 py-32 text-center"
      >
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
          Free. No card.
        </h2>
        <p className="mb-10 mt-4 text-white/60">
          Your next meeting can be the short one.
        </p>
        <div className="flex justify-center">
          {cta("Start analysing meetings")}
        </div>
        <p className="mt-5 h-5 text-sm text-violet-300">{note}</p>
      </section>

      <footer id="contact" className="overflow-hidden border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 pt-16 text-sm text-white/55 md:px-10">
          <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <p className="text-xl font-semibold text-white">QuickTake</p>
              <p className="mt-3 max-w-xs">Recordings in, answers out.</p>
            </div>

            <div className="flex flex-col items-start gap-3">
              <p className="font-semibold text-white">Product</p>
              <a href="#features" className="hover:text-white">
                Features
              </a>
              <Link to="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
            </div>

            <div className="flex flex-col items-start gap-3">
              <p className="font-semibold text-white">Contact</p>

              <ul className="mt-0 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="size-4" />
                  <a
                    href="https://personal-portfolio-nine-nu-61.vercel.app/#contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    Click here
                  </a>
                </li>

                <li className="flex items-center gap-2">
                  <Mail className="size-4" />
                  <a
                    href="mailto:jayant.chaudhary1980@gmail.com"
                    className="hover:text-foreground"
                  >
                    jayant.chaudhary1980@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 md:flex-row">
            <p>
              © {new Date().getFullYear()} Built by{" "}
              <span className="font-bold text-violet-400">
                Jayant Chaudhary
              </span>
              , VIT Bhopal University.
            </p>
            <div className="flex items-center gap-5">
              <a
                href={PORTFOLIO}
                target="_blank"
                rel="noreferrer"
                className="qt-card flex items-center gap-3 rounded-xl border border-violet-500/30 bg-violet-600/15 px-4 py-3"
                style={{ "--c": "#a78bfa" }}
              >
                <span className="rounded-md bg-violet-500/20 p-2 text-violet-400">
                  <ExternalLink className="size-4" />
                </span>
                <span>
                  <span className="block font-medium text-white">
                    Visit my Portfolio
                  </span>
                  <span className="block text-xs">Share your feedback</span>
                </span>
              </a>
              <a
                href="https://github.com/JayantChaudhary1980"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M12 .5C5.65.5.5 5.65.5 12A11.5 11.5 0 0 0 8.35 22.95c.6.1.82-.26.82-.58v-2.2c-3.18.69-3.85-1.35-3.85-1.35-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.22-1.27-5.22-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.17a10.98 10.98 0 0 1 5.8 0c2.21-1.48 3.18-1.17 3.18-1.17.62 1.59.23 2.77.11 3.06.73.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.07.78 2.16v3.2c0 .32.21.69.83.58A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/jayantchaudhary2004/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-sky-400 hover:text-sky-300"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.48 1s2.5 1.12 2.5 2.5zM.5 8h4v16h-4zm7 0h3.84v2.18h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.86 2.7 4.86 6.21V24h-4v-7.69c0-1.84-.03-4.21-2.57-4.21-2.58 0-2.97 2.01-2.97 4.08V24h-4z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        {/* oversized wordmark, cut off by the page edge */}
        <p
          aria-hidden="true"
          className="qt-grad -mb-[4vw] select-none text-center text-[19vw] font-bold leading-none tracking-tighter opacity-40"
        >
          QuickTake
        </p>
      </footer>
    </div>
  );
}
