import { useState } from "react";
import { ArrowRight, Shuffle } from "lucide-react";
import { OBLIQUE_DECK } from "../data/combinator";

interface ObliqueDeckProps {
  onUseConstraintInStudio: (constraintText: string) => void;
}

export function ObliqueDeck({ onUseConstraintInStudio }: ObliqueDeckProps) {
  const [cardIndex, setCardIndex] = useState(0);
  const card = OBLIQUE_DECK[cardIndex];

  const drawNext = () => {
    setCardIndex((prev) => (prev + 1) % OBLIQUE_DECK.length);
  };

  const drawRandom = () => {
    if (OBLIQUE_DECK.length <= 1) return;
    let next = Math.floor(Math.random() * OBLIQUE_DECK.length);
    if (next === cardIndex) {
      next = (cardIndex + 1) % OBLIQUE_DECK.length;
    }
    setCardIndex(next);
  };

  return (
    <section
      aria-labelledby="oblique-heading"
      className="rounded-xl border border-[#E5E5E0] bg-white p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#ECECE7] pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#5C5F66]">
            Oblique Deck · Mental circuit breakers
          </p>
          <h2
            id="oblique-heading"
            className="font-display text-2xl font-semibold tracking-tight text-[#111214]"
          >
            Pull one card to break out of blank-page paralysis
          </h2>
        </div>

        <button
          type="button"
          onClick={drawRandom}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D8D8D2] bg-white px-4 py-2 text-sm font-medium text-[#111214] transition-colors hover:bg-[#F3F3EF] whitespace-nowrap shrink-0"
        >
          <Shuffle className="h-4 w-4 text-[#5C5F66]" aria-hidden="true" />
          <span>Draw Random Card</span>
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] items-stretch">
        {/* Featured Index Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[#D8D8D2] bg-[#FAFAF8] p-8">
          <div className="flex items-center justify-between text-xs text-[#5C5F66]">
            <span>Strategy Card</span>
            <span className="font-mono font-medium text-[#111214]">
              {String(card.id).padStart(2, "0")} /{" "}
              {String(OBLIQUE_DECK.length).padStart(2, "0")}
            </span>
          </div>

          <div className="my-10">
            <h3
              className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#111214]"
              style={{ textWrap: "balance" }}
            >
              {card.prompt}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C5F66]">
              {card.hint}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E0] pt-5">
            <button
              type="button"
              onClick={drawNext}
              className="rounded-lg border border-[#D8D8D2] bg-white px-4 py-2 text-sm font-medium text-[#111214] transition-colors hover:bg-[#F3F3EF] whitespace-nowrap shrink-0"
            >
              Next Card
            </button>

            <button
              type="button"
              onClick={() => onUseConstraintInStudio(card.constraintText)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>Use as Constraint in Studio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Index List of All Cards */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E5E5E0] bg-white p-5">
          <div>
            <h4 className="text-xs font-medium text-[#5C5F66]">
              All 12 Prompts
            </h4>
            <ul className="mt-3 divide-y divide-[#ECECE7]">
              {OBLIQUE_DECK.map((item, idx) => {
                const selected = idx === cardIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setCardIndex(idx)}
                      className={`flex w-full items-baseline gap-3 py-2.5 text-left text-sm transition-colors ${
                        selected
                          ? "font-semibold text-[#2563EB]"
                          : "text-[#3F4248] hover:text-[#111214]"
                      }`}
                    >
                      <span className="font-mono text-xs text-[#787B82] shrink-0">
                        {String(item.id).padStart(2, "0")}
                      </span>
                      <span className="truncate">{item.prompt}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
