import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[132px] w-full resize-none rounded-xl border border-white/12 bg-[#080808]/90 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-all duration-200 focus:border-[#00E5FF]/70 focus:bg-[#0c0c0c] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/25 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
