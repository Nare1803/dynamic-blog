import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-white dark:bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-50/50 via-transparent to-transparent dark:from-indigo-950/20 pointer-events-none" />

      <div className="relative text-center px-6 max-w-4xl">
        <span className="text-xs font-black uppercase tracking-[0.4em] text-emerald-600 dark:text-emerald-400 mb-8 block">
          Medical Insights — Evidence Based Practice
        </span>

        <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tighter italic text-slate-900 dark:text-white">
          Medical Blog<span className="text-emerald-600">.</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-500 dark:text-zinc-400 mb-12 max-w-3xl mx-auto font-medium leading-relaxed">
          A dedicated archive for{" "}
          <span className="text-slate-900 dark:text-slate-200">
            clinical research
          </span>
          , modern{" "}
          <span className="text-slate-900 dark:text-slate-200">
            healthcare trends
          </span>
          , and the pursuit of{" "}
          <span className="text-slate-900 dark:text-slate-200">
            patient-centered excellence
          </span>
          .
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/blog"
            className="group relative px-12 py-5 text-lg font-bold bg-slate-900 dark:bg-white text-white dark:text-black rounded-2xl transition-all hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] active:scale-95"
          >
            Read Articles
          </Link>

          <Link
            href="/blog/admin"
            className="px-8 py-5 text-lg font-bold text-slate-400 hover:text-emerald-600 transition-colors"
          >
            Publication Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
