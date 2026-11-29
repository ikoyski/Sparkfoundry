import { useEffect, useState } from "react";
import { Bookmark, Check, Send, X } from "lucide-react";
import { IdeaSpark, MutatedResult, MutationType } from "../types/idea";

interface MutationDrawerProps {
  idea: IdeaSpark | null;
  onClose: () => void;
  onSaveMutated: (newIdea: IdeaSpark) => void;
}

const MUTATION_OPTIONS: {
  id: Exclude<MutationType, "custom">;
  label: string;
  description: string;
}[] = [
  {
    id: "smaller",
    label: "Shrink to Weekend Scope",
    description: "Cut complexity so one person can ship it in 48 hours.",
  },
  {
    id: "invert",
    label: "Flip Upside Down",
    description: "Reverse the core assumption, audience, or incentive.",
  },
  {
    id: "weirder",
    label: "Make It 10x Weirder",
    description: "Push into bold, memorable cult-favorite territory.",
  },
  {
    id: "stress_test",
    label: "Honest Stress-Test",
    description: "Find why someone might ignore it, then sharpen the hook.",
  },
  {
    id: "action_plan",
    label: "First-Hour Action Plan",
    description: "Turn it into 3 calm, concrete steps to start right now.",
  },
];

export function MutationDrawer({
  idea,
  onClose,
  onSaveMutated,
}: MutationDrawerProps) {
  const [activeMutation, setActiveMutation] = useState<MutationType | null>(null);
  const [customAngle, setCustomAngle] = useState("");
  const [result, setResult] = useState<MutatedResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setResult(null);
    setError(null);
    setActiveMutation(null);
    setCustomAngle("");
    setSavedNotice(false);
  }, [idea?.id]);

  useEffect(() => {
    if (!idea) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [idea, onClose]);

  if (!idea) return null;

  const runMutation = async (mutation: MutationType, customText?: string) => {
    setActiveMutation(mutation);
    setLoading(true);
    setError(null);
    setSavedNotice(false);

    try {
      const res = await fetch("/api/ideas/mutate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea,
          mutation,
          customAngle: customText ?? "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to remix idea.");
      }
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remix idea.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRemix = () => {
    if (!result) return;
    const mutatedSpark: IdeaSpark = {
      id: `remix_${Date.now()}`,
      title: result.title,
      arena: idea.arena,
      scope: result.mutationLabel,
      hook: result.hook,
      insight: result.insight,
      firstStep: result.firstStep,
      wilderTwist: result.critiqueOrTwist,
      lenses: [...idea.lenses, result.mutationLabel],
      createdAt: new Date().toISOString(),
    };
    onSaveMutated(mutatedSpark);
    setSavedNotice(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111214]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mutation-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#E5E5E0] bg-[#F8F8F6] p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E0] pb-5">
          <div>
            <p className="text-xs font-medium text-[#5C5F66]">
              Mutation Lab · {idea.arena} · {idea.scope}
            </p>
            <h2
              id="mutation-drawer-title"
              className="mt-1 font-display text-2xl font-semibold text-[#111214]"
            >
              {idea.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#45474D]">
              {idea.hook}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Mutation Lab"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E0] bg-white text-[#45474D] transition-colors hover:bg-[#F3F3EF] hover:text-[#111214] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mutation Buttons */}
        <div className="mt-6">
          <h3 className="text-xs font-medium text-[#5C5F66]">
            Choose how to bend or sharpen this idea
          </h3>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {MUTATION_OPTIONS.map((opt) => {
              const isSelected = activeMutation === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={loading}
                  onClick={() => runMutation(opt.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? "border-[#2563EB] bg-[#EFF6FF]"
                      : "border-[#E5E5E0] bg-white hover:border-[#C8C8C0]"
                  }`}
                >
                  <div className="text-sm font-semibold text-[#111214]">
                    {opt.label}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-[#5C5F66]">
                    {opt.description}
                  </div>
                </button>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customAngle.trim() || loading) return;
              runMutation("custom", customAngle.trim());
            }}
            className="mt-3 flex gap-2"
          >
            <label htmlFor="custom-mutation-input" className="sr-only">
              Custom remix direction
            </label>
            <input
              id="custom-mutation-input"
              type="text"
              value={customAngle}
              onChange={(e) => setCustomAngle(e.target.value)}
              placeholder="Or type a custom twist (e.g. 'make it work for two people in a café')"
              className="flex-1 rounded-lg border border-[#D8D8D2] bg-white px-3.5 py-2.5 text-sm text-[#111214] placeholder:text-[#787B82] focus:border-[#2563EB] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !customAngle.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111214] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#27292E] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Remix</span>
            </button>
          </form>
        </div>

        {/* Mutation Output Area */}
        <div className="mt-6 flex-1">
          {loading && (
            <div className="space-y-4 rounded-xl border border-[#E5E5E0] bg-white p-6">
              <div className="h-4 w-32 animate-pulse rounded bg-[#ECECE7]" />
              <div className="h-7 w-3/4 animate-pulse rounded bg-[#ECECE7]" />
              <div className="h-16 w-full animate-pulse rounded bg-[#F3F3EF]" />
              <div className="h-24 w-full animate-pulse rounded bg-[#F3F3EF]" />
            </div>
          )}

          {error && !loading && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
            >
              {error}
            </div>
          )}

          {result && !loading && (
            <div className="rounded-xl border border-[#E5E5E0] bg-white p-6">
              <div className="flex items-center justify-between gap-4 text-xs text-[#1D4ED8]">
                <span className="font-medium">{result.mutationLabel}</span>
                <button
                  type="button"
                  onClick={handleSaveRemix}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    savedNotice
                      ? "bg-[#ECFDF5] text-[#15803D]"
                      : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                  }`}
                >
                  {savedNotice ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Saved to Vault</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Save This Version</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-[#111214]">
                {result.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#2C2E33]">
                {result.hook}
              </p>

              <div className="mt-5 space-y-4 border-t border-[#ECECE7] pt-4 text-sm">
                <div>
                  <span className="block text-xs font-medium text-[#5C5F66]">
                    What changed & why
                  </span>
                  <p className="mt-1 leading-relaxed text-[#3F4248]">
                    {result.insight}
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#1D4ED8]">
                    First 15-minute move
                  </span>
                  <p className="mt-1 leading-relaxed text-[#111214]">
                    {result.firstStep}
                  </p>
                </div>

                {result.nextSteps.length > 0 && (
                  <div>
                    <span className="block text-xs font-medium text-[#5C5F66]">
                      Concrete sequence
                    </span>
                    <ol className="mt-2 space-y-2">
                      {result.nextSteps.map((step, idx) => (
                        <li key={idx} className="flex gap-3 text-[#2C2E33]">
                          <span className="font-mono text-xs font-medium text-[#787B82] pt-0.5">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div>
                  <span className="block text-xs font-medium text-[#5C5F66]">
                    Editorial note
                  </span>
                  <p className="mt-1 leading-relaxed text-[#3F4248]">
                    {result.critiqueOrTwist}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!result && !loading && !error && (
            <div className="rounded-xl border border-dashed border-[#D8D8D2] bg-white/60 p-8 text-center text-sm text-[#5C5F66]">
              Pick any mutation above to reshape, shrink, invert, or stress-test{" "}
              <span className="font-medium text-[#111214]">{idea.title}</span>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
