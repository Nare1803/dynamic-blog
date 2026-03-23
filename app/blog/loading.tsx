export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/60 dark:bg-black/60 backdrop-blur-md transition-all duration-300">
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-4 border-slate-200 dark:border-zinc-800"></div>
        
        <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent shadow-lg"></div>
        
        <div className="absolute h-2 w-2 animate-ping rounded-full bg-blue-500"></div>
      </div>
      
      <div className="mt-6 flex flex-col items-center gap-1">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-800 dark:text-white">
        </p>
        <p className="text-[10px] font-medium text-slate-400 dark:text-zinc-500 uppercase tracking-widest">
          Please wait...
        </p>
      </div>
    </div>
  );
}