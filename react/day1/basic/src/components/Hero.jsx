import { useState } from "react";

const stats = [
  { value: "3", label: "Seasons" },
  { value: "61", label: "Episodes" },
  { value: "4", label: "Nations" },
  { value: "100%", label: "Iconic" },
];

const particleColors = [
  "bg-sky-400/60",
  "bg-indigo-400/60",
  "bg-fuchsia-400/60",
  "bg-amber-400/60",
  "bg-emerald-400/60",
];

const elementOrbs = [
  { emoji: "🔥", label: "Fire", className: "from-amber-400 to-red-500", style: "left: 6%; top: 30%;" },
  { emoji: "💧", label: "Water", className: "from-sky-400 to-blue-600", style: "left: 88%; top: 22%;" },
  { emoji: "🌿", label: "Earth", className: "from-emerald-400 to-green-600", style: "left: 14%; top: 78%;" },
  { emoji: "💨", label: "Air", className: "from-slate-200 to-indigo-400", style: "left: 82%; top: 72%;" },
];

export const Hero = () => {
  const [particles] = useState(() =>
    Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      size: 4 + Math.random() * 10,
      left: Math.random() * 100,
      duration: 12 + Math.random() * 14,
      delay: Math.random() * -20,
      color: particleColors[i % particleColors.length],
    }))
  );

  return (
    <section className="relative overflow-hidden">
      {/* ---------- Animated background ---------- */}
      

        {/* rising particles */}
        {particles.map((p) => (
          <span
            key={p.id}
            className={`particle ${p.color}`}
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}

        

      {/* ---------- Content ---------- */}
      <div className="mx-auto grid w-[94%] max-w-6xl items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 uppercase backdrop-blur">
            ✦ Animated Fantasy Classic
          </span>

          <h1
            className="mt-6 font-display text-5xl leading-[1.05] font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "Space Grotesk, Inter, sans-serif" }}
          >
            Master the
            <br />
            <span className="animate-gradient bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-sm">
              elements.
            </span>
            <br />
            <span className="text-slate-900">Restore the balance.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            Avatar: The Last Airbender is an acclaimed animated fantasy
            franchise created by Michael Dante DiMartino and Bryan Konietzko —
            set in an Asian-inspired world where one young hero must master all
            four elements to bring global peace and balance.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button className="group rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 animate-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-[1.03] active:scale-95">
              Say Hi!
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
            <button className="rounded-xl border border-slate-200 bg-white/70 px-7 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur transition-colors hover:border-slate-300 hover:bg-white">
              ▶ Watch Trailer
            </button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span
                    className="block font-display text-3xl font-bold text-slate-900"
                    style={{ fontFamily: "Space Grotesk, Inter, sans-serif" }}
                  >
                    {s.value}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium tracking-wide text-slate-500 uppercase">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* image card */}
        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-sky-200/60 via-indigo-200/50 to-fuchsia-200/60 blur-2xl animate-gradient" />
          <div className="overflow-hidden rounded-[1.5rem] border border-white/60 shadow-2xl shadow-indigo-900/20 ring-1 ring-black/5">
            <img
              src="https://pyxis.nymag.com/v1/imgs/51b/28a/622789406b8850203e2637d657d5a0e0c3-avatar-rerelease.rsquare.w400.jpg"
              alt="Avatar cover"
              className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-md animate-float-slow">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-100 text-lg">
              🔥
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-900">Fire Nation</p>
              <p className="text-[11px] text-slate-500">Element of power</p>
            </div>
          </div>

          <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-md animate-float-slower">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sky-100 text-lg">
              💧
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-900">Water Tribe</p>
              <p className="text-[11px] text-slate-500">Element of flow</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
