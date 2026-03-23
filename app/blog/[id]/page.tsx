import { deletePost, togglePublishStatus, updatePost } from "@/actions/post";
import { SubmitButton } from "@/components/SubmitButton";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  const isDraft = !post.published;
  const smartDelete = deletePost.bind(null, post.id, isDraft);
  const smartUpdate = updatePost.bind(null, post.id, isDraft);

  return (
    <article className="min-h-screen bg-slate-50 dark:bg-[#050505] pb-20">
      <nav className=" t max-w-4xl mx-auto px-4 mb-10  pt-10">
        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 shadow-xl rounded-2xl p-3 flex items-center justify-between">
          <Link
            href={post.published ? "/blog" : "/blog/admin"}
            className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition"
          >
            ← Back
          </Link>

          <div className="flex gap-3">
            <form action={smartDelete}>
              <SubmitButton
                text="Delete"
                loadingText="..."
                className="px-4 py-2 bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-rose-600 hover:text-white transition"
              />
            </form>
            <form
              action={togglePublishStatus.bind(null, post.id, post.published)}
            >
              <SubmitButton
                text={post.published ? "Move to Drafts" : "Publish Now"}
                loadingText="..."
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition shadow-sm ${
                  post.published
                    ? "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400"
                    : "bg-emerald-500 text-white shadow-emerald-500/20"
                }`}
              />
            </form>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        <form
          action={smartUpdate}
          className="space-y-8 bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm"
        >
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 ml-1">
              Post Title
            </label>
            <input
              name="title"
              defaultValue={post.title}
              className="w-full text-4xl font-bold tracking-tight bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 ml-1">
              Content Body
            </label>
            <textarea
              name="content"
              defaultValue={post.content}
              rows={10}
              className="w-full text-lg leading-relaxed bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl px-6 py-6 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-serif"
            />
          </div>

          <div className="pt-4 flex justify-center">
            <SubmitButton
              text="Save All Changes"
              loadingText="Updating Post..."
              className="w-full md:w-auto px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 transition-all active:scale-95"
            />
          </div>
        </form>
      </div>
    </article>
  );
}
