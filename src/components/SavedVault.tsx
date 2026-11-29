import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { IdeaSpark, SavedIdea } from "../types/idea";

interface SavedVaultProps {
  savedIdeas: SavedIdea[];
  onRemove: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onMutate: (idea: IdeaSpark) => void;
  onGoToStudio: () => void;
}

export function SavedVault({
  savedIdeas,
  onRemove,
  onUpdateNotes,
  onMutate,
  onGoToStudio,
}: SavedVaultProps) {
  const [query, setQuery] = useState("");
  const [arenaFilter, setArenaFilter] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const arenaOptions = useMemo(() => {
    const unique = Array.from(new Set(savedIdeas.map((item) => item.arena)));
    return ["All", ...unique];
  }, [savedIdeas]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return savedIdeas.filter((item) => {
      const matchesArena =
        arenaFilter === "All" || item.arena === arenaFilter;
      if (!matchesArena) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.hook.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.arena.toLowerCase().includes(q)
      );
    });
  }, [savedIdeas, query, arenaFilter]);

  const handleCopyIdea = async (idea: SavedIdea) => {
    const text = [
      `# ${idea.title}`,
      `${idea.arena} · ${idea.scope}`,
      "",
      idea.hook,
      "",
      `Why it hits: ${idea.insight}`,
      `First step: ${idea.firstStep}`,
      `Wilder twist: ${idea.wilderTwist}`,
      idea.notes ? `\nNotes: ${idea.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(idea.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleExportMarkdown = () => {
    if (savedIdeas.length === 0) return;
    const md = savedIdeas
      .map((idea, idx) =>
        [
          `## ${idx + 1}. ${idea.title}`,
          `*${idea.arena} · ${idea.scope}*`,
          "",
          idea.hook,
          "",
          `- **Why it hits:** ${idea.insight}`,
          `- **First 15-minute step:** ${idea.firstStep}`,
          `- **Wilder twist:** ${idea.wilderTwist}`,
          idea.notes ? `- **My notes:** ${idea.notes}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      )
      .join("\n\n---\n\n");

    const blob = new Blob([`# Sparkfoundry Idea Vault\n\n${md}\n`], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sparkfoundry-ideas.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (savedIdeas.length === 0) {
    return (
      <section className="grid gap-8 rounded-xl border border-[#E5E5E0] bg-white p-6 md:p-10 lg:grid-cols-2 items-center">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#5C5F66]">
            Saved Vault · 0 ideas saved
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#111214]">
            Your vault is blank—for now.
          </h2>
          <p className="text-sm leading-relaxed text-[#5C5F66]">
            Whenever a spark catches your eye in the Combinator, Everyday Rescue,
            or Mutation Lab, click Save Idea. They stay stored locally in your
            browser with room for your own rough notes and Markdown export.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToStudio}
              className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              Go to Spark Studio
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#E5E5E0] bg-[#F3F3EF] aspect-[4/3]">
          {!imgFailed ? (
            <img
              src="/src/assets/images/studio_spark_cards_1795983265462.jpg"
              alt="Blank cream index cards with a cobalt ink architectural sketch and wooden pencil on an alabaster desk"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <span className="font-display text-lg font-medium text-[#111214]">
                Ready for your first index card
              </span>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="vault-heading"
      className="space-y-6 rounded-xl border border-[#E5E5E0] bg-white p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#ECECE7] pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#5C5F66]">
            Saved Vault ·{" "}
            <span className="font-mono text-[#111214]">{savedIdeas.length}</span>{" "}
            {savedIdeas.length === 1 ? "idea" : "ideas"} stored locally
          </p>
          <h2
            id="vault-heading"
            className="font-display text-2xl font-semibold tracking-tight text-[#111214]"
          >
            Your saved sparks and rough notes
          </h2>
        </div>

        <button
          type="button"
          onClick={handleExportMarkdown}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D8D8D2] bg-white px-4 py-2 text-sm font-medium text-[#111214] transition-colors hover:bg-[#F3F3EF] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 text-[#5C5F66]" aria-hidden="true" />
          <span>Export Markdown</span>
        </button>
      </div>

      {/* Search & Filter Row */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787B82]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved ideas or notes..."
            className="w-full rounded-lg border border-[#D8D8D2] bg-[#FAFAF8] py-2 pl-10 pr-4 text-sm text-[#111214] placeholder:text-[#787B82] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {arenaOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setArenaFilter(opt)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                arenaFilter === opt
                  ? "bg-[#111214] text-white"
                  : "bg-[#F3F3EF] text-[#45474D] hover:bg-[#E9E9E3]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D8D8D2] p-8 text-center text-sm text-[#5C5F66]">
          No saved ideas match your current search or filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((idea) => (
            <article
              key={idea.id}
              className="flex flex-col justify-between rounded-xl border border-[#E5E5E0] bg-[#FAFAF8] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#5C5F66]">
                  <span>
                    <strong className="font-medium text-[#111214]">
                      {idea.arena}
                    </strong>{" "}
                    · {idea.scope}
                  </span>
                  <span className="font-mono text-[#787B82]">
                    {new Date(idea.savedAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold text-[#111214]">
                  {idea.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2C2E33]">
                  {idea.hook}
                </p>

                <div className="mt-4 border-t border-[#E5E5E0] pt-3 text-xs leading-relaxed text-[#45474D]">
                  <span className="font-medium text-[#1D4ED8]">
                    First step:{" "}
                  </span>
                  {idea.firstStep}
                </div>

                <div className="mt-4">
                  <label
                    htmlFor={`notes-${idea.id}`}
                    className="block text-xs font-medium text-[#5C5F66]"
                  >
                    Your scratchpad notes
                  </label>
                  <textarea
                    id={`notes-${idea.id}`}
                    rows={2}
                    value={idea.notes}
                    onChange={(e) => onUpdateNotes(idea.id, e.target.value)}
                    placeholder="Jot down variations, links, or next steps..."
                    className="mt-1.5 w-full rounded-lg border border-[#D8D8D2] bg-white px-3 py-2 text-xs text-[#111214] placeholder:text-[#787B82] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E5E0] pt-3">
                <button
                  type="button"
                  onClick={() => onMutate(idea)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D8D2] bg-white px-3 py-1.5 text-xs font-medium text-[#111214] hover:bg-[#F3F3EF] whitespace-nowrap"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remix</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyIdea(idea)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D8D2] bg-white px-3 py-1.5 text-xs font-medium text-[#45474D] hover:text-[#111214] whitespace-nowrap"
                  >
                    {copiedId === idea.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemove(idea.id)}
                    aria-label={`Remove ${idea.title} from vault`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E0] bg-white px-3 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] whitespace-nowrap"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
