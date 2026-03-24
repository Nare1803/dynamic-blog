import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

export const dynamic = "force-dynamic";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Blog | Digital Space",
  description: "Modern blog built with Next.js, Prisma & Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} antialiased bg-white dark:bg-[#050505] text-slate-900 dark:text-slate-100`}
      >
        <header className="fixed top-0 left-0 right-0 z-[60] px-6 py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border border-white/20 dark:border-zinc-800 shadow-sm rounded-3xl px-8 py-4">
            <Link
              href="/"
              className="text-xl font-black tracking-tighter hover:opacity-70 transition"
            >
              Medical Blog<span className="text-indigo-600">.</span>
            </Link>

            <nav className="flex items-center gap-8">
              <Link
                href="/blog"
                className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition"
              >
                Medical Blog
              </Link>
              <Link
                href="/blog/admin"
                className="text-xs font-black uppercase tracking-widest text-amber-600 hover:text-amber-700 transition"
              >
                Drafts
              </Link>
              <Link
                href="/blog/new"
                className="hidden md:block bg-slate-900 dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-80 transition"
              >
                Write
              </Link>
            </nav>
          </div>
        </header>

        <main className="pt-24 min-h-screen">{children}</main>

        <footer className="py-10 border-t border-slate-100 border-zinc-900/50">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-center items-center gap-8">
            <p className="text-sm font-medium text-slate-400 tracking-tight">
              © {new Date().getFullYear()} Designed with intent.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
