import { useState } from "react";

const links = ["Home", "About", "Pricing", "Contact"];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <header className="sticky top-0 z-50">
      <nav className="mx-auto mt-4 flex w-[94%] max-w-6xl items-center justify-between rounded-2xl border border-white/40 bg-white/70 px-5 py-3 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
        <a href="#" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-fuchsia-500 text-white shadow-md">
            ☯
          </span>
          <span className="text-lg text-slate-900">
            Avatar<span className="text-indigo-500">UI</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => setActive(link)}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active === link
                    ? "text-indigo-600"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link}
                {active === link && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-sky-500 to-fuchsia-500" />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">
            Sign in
          </button>
          <button className="rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition-transform hover:scale-[1.03] active:scale-95">
            Get Started
          </button>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white/60 text-slate-700 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 w-[94%] max-w-6xl rounded-2xl border border-white/40 bg-white/80 p-4 shadow-lg backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link}>
                <button
                  onClick={() => {
                    setActive(link);
                    setOpen(false);
                  }}
                  className={`w-full rounded-lg px-4 py-2 text-left text-sm font-medium transition-colors ${
                    active === link
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
            <li className="mt-2">
              <button className="w-full rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-md">
                Get Started
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Nav;
