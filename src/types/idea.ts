export type ArenaId =
  | "all"
  | "apps"
  | "stories"
  | "content"
  | "experiments"
  | "business";

export type ScopeId =
  | "1-Hour Sketch"
  | "Weekend Build"
  | "Deep Rabbit Hole"
  | "Playful & Weird";

export type ActiveSection = "studio" | "rescue" | "oblique" | "vault";

export interface LensDeckItem {
  id: string;
  label: string;
  detail: string;
}

export interface IdeaSpark {
  id: string;
  title: string;
  arena: string;
  scope: string;
  hook: string;
  insight: string;
  firstStep: string;
  wilderTwist: string;
  lenses: string[];
  createdAt: string;
}

export interface SavedIdea extends IdeaSpark {
  savedAt: string;
  notes: string;
}

export type MutationType =
  | "smaller"
  | "invert"
  | "weirder"
  | "stress_test"
  | "action_plan"
  | "custom";

export interface MutatedResult {
  mutationLabel: string;
  title: string;
  hook: string;
  insight: string;
  firstStep: string;
  nextSteps: string[];
  critiqueOrTwist: string;
}

export interface ObliquePrompt {
  id: number;
  prompt: string;
  hint: string;
  constraintText: string;
}

export interface ObservationPrompt {
  id: string;
  question: string;
  placeholder: string;
  quickStarters: string[];
}
