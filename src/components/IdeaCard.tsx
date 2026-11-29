import { useState } from "react";
import { Bookmark, Check, Copy, SlidersHorizontal } from "lucide-react";
import { IdeaSpark } from "../types/idea";

interface IdeaCardProps {
  idea: IdeaSpark;
  index: number;
  isSaved: boolean;
  onSave: (idea: IdeaSpark) => void;
  onMutate: (idea: IdeaSpark) => void;
}

export function IdeaCard({
  idea,
  index,
  isSaved,
  onSave,
  onMutate,
}: IdeaCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = [
      `${idea.title} (${idea.arena} · ${idea.scope})`,
      "",
      idea.hook,
      "",
      `Why it hits: ${idea.insight}`,
      `First 15-minute step: ${idea.firstStep}`,
      `Wilder twist: ${idea.wilderTwist}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#E5E5E0] bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5">
      <div>
        {/* Clean unboxed metadata header */}
        <div className="flex items-center justify-between gap-4 text-xs text-[#5C5F66]">
          <div className="flex items-center gap-2 truncate">
            <span className="font-medium text-[#111214]">{idea.arena}</span>
            <span aria-hidden="true">·</span>
            <span>{idea.scope}</span>
          </div>
          <span className="font-mono font-medium text-[#787B82] shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3
          className="mt-3 font-display text-xl font-semibold leading-snug text-[#111214]"
          style={{ textWrap: "balance" }}
        >
          {idea.title}
        </h3>

        <p className="mt-2.5 text-[15px] leading-relaxed text-[#2C2E33]">
          {idea.hook}
        </p>

        <div className="mt-5 space-y-4 border-t border-[#ECECE7] pt-4 text-sm">
          <div>
            <span className="block text-xs font-medium text-[#5C5F66]">
              Why it hits
            </span>
            <p className="mt-1 leading-relaxed text-[#3F4248]">{idea.insight}</p>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#1D4ED8]">
              First 15-minute step
            </span>
            <p className="mt-1 leading-relaxed text-[#111214]">
              {idea.firstStep}
            </p>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#5C5F66]">
              If you push it 10x further
            </span>
            <p className="mt-1 leading-relaxed text-[#3F4248]">
              {idea.wilderTwist}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECECE7] pt-4">
        <button
          type="button"
          onClick={() => onMutate(idea)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F3EF] px-3.5 py-2 text-xs font-medium text-[#111214] transition-colors duration-150 hover:bg-[#E7E7E0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Remix & Mutate</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy idea to clipboard"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-white px-3 py-2 text-xs font-medium text-[#45474D] transition-colors duration-150 hover:bg-[#F8F8F6] hover:text-[#111214] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSave(idea)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              isSaved
                ? "bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#2563EB]/30"
                : "bg-[#111214] text-white hover:bg-[#27292E]"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`}
              aria-hidden="true"
            />
            <span>{isSaved ? "Saved" : "Save Idea"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
