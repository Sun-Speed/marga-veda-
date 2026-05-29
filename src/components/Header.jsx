import { Link, useLocation } from "react-router-dom"

function Header() {
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/60 shadow-sm">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-4">

        {/* Premium Minimalist Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group transition-transform active:scale-98"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-white text-xl font-medium shadow-sm transition-all group-hover:bg-violet-600">
            ✦
          </div>

          <div className="space-y-0.5">
            <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-0.5">
              MargaVeda
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600 inline-block"></span>
            </h1>
            <p className="text-[9px] tracking-[0.25em] uppercase text-slate-400 font-bold">
              Intelligence Platform
            </p>
          </div>
        </Link>

        {/* Clean, Non-Crowded Navigation Items */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100/60 p-1 rounded-xl border border-slate-200/40">
          <NavItem
            to="/"
            text="Home"
            active={location.pathname === "/"}
          />
          <NavItem
            to="/streams"
            text="Streams"
            active={location.pathname.includes("/streams")}
          />
          <NavItem
            to="/competitive-exams"
            text="Exams"
            active={location.pathname.includes("/competitive-exams")}
          />
          <NavItem
            to="/programming-roadmap"
            text="Learning Task"
            active={location.pathname.includes("/programming-roadmap")}
          />
          <NavItem
            to="/career-planner"
            text="Planner"
            active={location.pathname.includes("/career-planner")}
          />
          <NavItem
            to="/internships"
            text="Internships"
            active={location.pathname.includes("/internships")}
          />
          <NavItem
            to="/saved"
            text="Saved"
            active={location.pathname.includes("/saved")}
          />
          <NavItem
            to="/ai-mentor"
            text="AI Mentor"
            active={location.pathname.includes("/ai-mentor")}
            isSpecial={true}
          />
        </div>

      </div>
    </nav>
  )
}

/* Nav Item Sub-Component */
function NavItem({ to, text, active, isSpecial }) {
  if (isSpecial) {
    return (
      <Link
        to={to}
        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
          active
            ? "bg-violet-600 text-white border-violet-600 shadow-sm"
            : "bg-violet-50 text-violet-700 border-violet-100/80 hover:bg-violet-100/80"
        }`}
      >
        {text}
      </Link>
    )
  }

  return (
    <Link
      to={to}
      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
        active
          ? "bg-white text-slate-900 shadow-sm border border-slate-200/40 font-bold"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      }`}
    >
      {text}
    </Link>
  )
}

export default Header