"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ text, loadingText, className }: { 
  text: string; 
  loadingText: string; 
  className?: string 
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className} relative flex items-center justify-center overflow-hidden transition-all active:scale-95 disabled:opacity-80`}
    >
      {pending ? (
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
          <span className="animate-pulse">{loadingText}</span>
        </div>
      ) : (
        <span>{text}</span>
      )}
    </button>
  );
}