import { useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { ARENAS, OBSERVATION_PROMPTS, SCOPES } from "../data/combinator";
import { ArenaId, ScopeId } from "../types/idea";

interface EverydayRescueProps {
  arena: ArenaId;
  onChangeArena: (arena: ArenaId) => void;
  scope: ScopeId;
  onChangeScope: (scope: ScopeId) => void;
  onGenerateFromObservation: (promptText: string, answer: string) => void;
  isGenerating: boolean;
}

export function EverydayRescue({
  arena,
  onChangeArena,
  scope,
  onChangeScope,
  onGenerateFromObservation,
  isGenerating,
}: EverydayRescueProps) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [answer, setAnswer] = useState("");

  const currentPrompt = OBSERVATION_PROMPTS[promptIdx];

  const cyclePrompt = () => {
    setPromptIdx((prev) => (prev + 1) % OBSERVATION_PROMPTS.length);
    setAnswer("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || isGenerating) return;
    onGenerateFromObservation(currentPrompt.question, answer.trim());
  };

  return (
    <section
      aria-labelledby="rescue-heading"
      className="rounded-xl border border-[#E5E5E0] bg-white p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-[#ECECE7] pb-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-medium text-[#5C5F66]">
            Everyday Rescue · Start from ordinary reality
          </p>
          <h2
            id="rescue-heading"
            className="font-display text-2xl font-semibold tracking-tight text-[#111214]"
            style={{ textWrap: "balance" }}
          >
            You don’t need an idea. Just notice one small real thing.
          </h2>
          <p className="text-sm leading-relaxed text-[#5C5F66]">
            Great projects rarely start as grand concepts. Answer one tiny
            observation question—or tap an everyday starter below—and turn
            ordinary friction into three concrete ideas.
          </p>
        </div>

        <button
          type="button"
          onClick={cyclePrompt}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D8D8D2] bg-white px-4 py-2 text-sm font-medium text-[#111214] transition-colors hover:bg-[#F3F3EF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <RefreshCw className="h-4 w-4 text-[#5C5F66]" aria-hidden="true" />
          <span>Different Question</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="rounded-xl border border-[#E5E5E0] bg-[#FAFAF8] p-6">
          <div className="flex items-center justify-between gap-4 text-xs text-[#5C5F66]">
            <span>
              Question{" "}
              <span className="font-mono font-medium text-[#111214]">
                {String(promptIdx + 1).padStart(2, "0")}
              </span>{" "}
              / {String(OBSERVATION_PROMPTS.length).padStart(2, "0")}
            </span>
          </div>

          <label
            htmlFor="observation-answer-input"
            className="mt-3 block font-display text-xl font-semibold text-[#111214]"
          >
            {currentPrompt.question}
          </label>

          <input
            id="observation-answer-input"
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={currentPrompt.placeholder}
            className="mt-4 w-full rounded-lg border border-[#D8D8D2] bg-white px-4 py-3 text-base text-[#111214] placeholder:text-[#787B82] focus:border-[#2563EB] focus:outline-none"
          />

          <div className="mt-4">
            <span className="mr-2 text-xs text-[#5C5F66]">
              Or tap a quick observation:
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {currentPrompt.quickStarters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => setAnswer(starter)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    answer === starter
                      ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                      : "border-[#E5E5E0] bg-white text-[#45474D] hover:border-[#C8C8C0] hover:text-[#111214]"
                  }`}
                >
                  {starter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr] items-end">
          <div className="space-y-4">
            <div>
              <span className="mb-2 block text-xs font-medium text-[#5C5F66]">
                Shape it toward
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ARENAS.map((item) => {
                  const active = arena === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeArena(item.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-[#111214] text-white"
                          : "bg-[#F3F3EF] text-[#45474D] hover:bg-[#E9E9E3]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2 block text-xs font-medium text-[#5C5F66]">
                Scope
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SCOPES.map((item) => {
                  const active = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeScope(item.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#2563EB]/30"
                          : "bg-[#F3F3EF] text-[#45474D] hover:bg-[#E9E9E3]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex lg:justify-end">
            <button
              type="submit"
              disabled={!answer.trim() || isGenerating}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                {isGenerating ? "Turning into ideas..." : "Turn Into 3 Ideas"}
              </span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
