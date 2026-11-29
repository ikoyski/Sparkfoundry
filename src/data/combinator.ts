import {
  ArenaId,
  IdeaSpark,
  LensDeckItem,
  ObliquePrompt,
  ObservationPrompt,
  ScopeId,
} from "../types/idea";

export const ARENAS: { id: ArenaId; label: string }[] = [
  { id: "all", label: "Surprise Me" },
  { id: "apps", label: "Apps & Tools" },
  { id: "stories", label: "Stories & Worlds" },
  { id: "content", label: "Video & Writing" },
  { id: "business", label: "Tiny Businesses" },
  { id: "experiments", label: "Weird Experiments" },
];

export const SCOPES: { id: ScopeId; label: string }[] = [
  { id: "1-Hour Sketch", label: "1-Hour Sketch" },
  { id: "Weekend Build", label: "Weekend Build" },
  { id: "Deep Rabbit Hole", label: "Deep Rabbit Hole" },
  { id: "Playful & Weird", label: "Playful & Weird" },
];

export const MEDIUM_LENSES: LensDeckItem[] = [
  {
    id: "m1",
    label: "Single-purpose browser tab",
    detail: "Lives quietly in one tab and does one thing extraordinarily well.",
  },
  {
    id: "m2",
    label: "3-minute audio dispatch",
    detail: "Short voice note or micro-podcast built around one sharp question.",
  },
  {
    id: "m3",
    label: "Interactive printable zine",
    detail: "A single folded sheet of paper or digital PDF meant to be marked up.",
  },
  {
    id: "m4",
    label: "Tiny daily ritual app",
    detail: "Used for 90 seconds a day with zero feeds, streaks, or notifications.",
  },
  {
    id: "m5",
    label: "Bottle-episode short story",
    detail: "Two characters, one room, one quiet secret slowly surfacing.",
  },
  {
    id: "m6",
    label: "Neighborhood micro-service",
    detail: "A small physical or local service you can test with 5 neighbors.",
  },
  {
    id: "m7",
    label: "Playable essay or toy",
    detail: "An interactive explanation where dragging sliders teaches the point.",
  },
  {
    id: "m8",
    label: "Annotated field guide",
    detail: "Cataloging overlooked details of an ordinary place or subculture.",
  },
  {
    id: "m9",
    label: "Anti-algorithm newsletter",
    detail: "Curated by hand around a hyper-specific curiosity once a fortnight.",
  },
  {
    id: "m10",
    label: "2-player tabletop micro-game",
    detail: "Played in 10 minutes using only a deck of cards, coins, or a napkin.",
  },
  {
    id: "m11",
    label: "Weekend pop-up utility",
    detail: "A tool built for a specific 48-hour event, season, or life transition.",
  },
  {
    id: "m12",
    label: "Visual before-and-after essay",
    detail: "A 60-second video or slide sequence showing how something secretly works.",
  },
];

export const TENSION_LENSES: LensDeckItem[] = [
  {
    id: "t1",
    label: "People who abandon hobbies on Day 4",
    detail: "Designing for the messy dip right after initial excitement fades.",
  },
  {
    id: "t2",
    label: "Quiet 2 a.m. overthinkers",
    detail: "Turning racing late-night thoughts into something calm and tangible.",
  },
  {
    id: "t3",
    label: "Friends who never know what to do",
    detail: "Eliminating the endless 'idk, what do you want to do?' loop.",
  },
  {
    id: "t4",
    label: "Turning waiting time into curiosity",
    detail: "The 7 minutes spent waiting for coffee, trains, or downloads.",
  },
  {
    id: "t5",
    label: "People drowning in saved bookmarks",
    detail: "We hoard links and screenshots we never revisit—what if they expired?",
  },
  {
    id: "t6",
    label: "Newcomers intimidated by jargon",
    detail: "Making a gatekept craft feel welcoming in the first five minutes.",
  },
  {
    id: "t7",
    label: "Nostalgia for hyper-local places",
    detail: "Capturing the small, vanishing textures of a street, café, or era.",
  },
  {
    id: "t8",
    label: "Small wins that never get celebrated",
    detail: "Honoring the unglamorous maintenance work of everyday life.",
  },
  {
    id: "t9",
    label: "Curiosity without the doomscroll",
    detail: "Learning one surprising rabbit hole without falling into an endless feed.",
  },
  {
    id: "t10",
    label: "Giving a thoughtful gift with $0",
    detail: "Artifacts made of attention, memory, or time instead of money.",
  },
  {
    id: "t11",
    label: "Two strangers sharing a brief ritual",
    detail: "Lighthearted connection with zero awkward small talk required.",
  },
  {
    id: "t12",
    label: "Outgrowing an old version of yourself",
    detail: "The weird gap between who you were two years ago and who you are now.",
  },
];

export const CONSTRAINT_LENSES: LensDeckItem[] = [
  {
    id: "c1",
    label: "No numbers, scores, or streaks allowed",
    detail: "Replace metrics and leaderboards with qualitative words or visuals.",
  },
  {
    id: "c2",
    label: "Everything disappears after 24 hours",
    detail: "Ephemeral by design—zero archive pressure, pure present tense.",
  },
  {
    id: "c3",
    label: "Costs literally $0 to run forever",
    detail: "Static files, local storage, paper, or pure human conversation.",
  },
  {
    id: "c4",
    label: "Must work completely offline",
    detail: "Built for airplanes, cabins, subways, and disconnected focus.",
  },
  {
    id: "c5",
    label: "Only uses three colors or three rules",
    detail: "Radical simplicity forces the core mechanic to carry the weight.",
  },
  {
    id: "c6",
    label: "Starts from an intentional mistake",
    detail: "What happens when an error, typo, or detour becomes the main feature?",
  },
  {
    id: "c7",
    label: "Designed for one specific person first",
    detail: "Built to delight a single real friend rather than 'everyone'.",
  },
  {
    id: "c8",
    label: "Requires leaving your desk once",
    detail: "Bridges screen and sidewalk—needs one real-world observation.",
  },
  {
    id: "c9",
    label: "Uses zero words—only sound or shape",
    detail: "Communicates mood, progress, or story without written prose.",
  },
  {
    id: "c10",
    label: "Takes less than 60 seconds to finish",
    detail: "Respects attention with an immediate, satisfying closing beat.",
  },
  {
    id: "c11",
    label: "Reverse the normal order of steps",
    detail: "Start with the ending, the receipt, or the aftermath—work backward.",
  },
  {
    id: "c12",
    label: "Has an honest 'Done for Today' button",
    detail: "Explicitly refuses infinite engagement and tells you when to stop.",
  },
];

export const STARTER_SPARKS: IdeaSpark[] = [
  {
    id: "starter_1",
    title: "The 48-Hour Bookmark Graveyard",
    arena: "Apps & Tools",
    scope: "Weekend Build",
    hook: "A browser extension where every saved link auto-deletes in 48 hours unless you write one sentence about why it mattered.",
    insight:
      "Most people don't have a discovery problem—they hoard hundreds of unread tabs out of guilt. Forced expiration turns passive hoarding into conscious curiosity.",
    firstStep:
      "Write down the last 5 links you saved or left open in your browser and force yourself to summarize each in 8 words or close it.",
    wilderTwist:
      "Every Sunday, compile the links you actually rescued into a tiny one-page personal newspaper you can print or send to two friends.",
    lenses: [
      "Single-purpose browser tab",
      "People drowning in saved bookmarks",
      "Everything disappears after 24 hours",
    ],
    createdAt: "2026-11-29T12:00:00Z",
  },
  {
    id: "starter_2",
    title: "Bench Notes: Overheard on Route 14",
    arena: "Stories & Worlds",
    scope: "1-Hour Sketch",
    hook: "An illustrated micro-fiction series told entirely through lost grocery lists, transit receipts, and two-line fragments found in public places.",
    insight:
      "Readers love assembling a human life from tiny clues—leaving 70% of the story unsaid makes a 150-word piece feel like a full novel.",
    firstStep:
      "Open your notes app on your next walk and write down three exact physical details or overheard half-sentences without explaining them.",
    wilderTwist:
      "Turn it into a QR-coded zine left on actual park benches where each neighborhood bench unlocks a different chapter.",
    lenses: [
      "Annotated field guide",
      "Nostalgia for hyper-local places",
      "Reverse the normal order of steps",
    ],
    createdAt: "2026-11-29T12:00:00Z",
  },
  {
    id: "starter_3",
    title: "The Day-Four Hobby Rescue Kit",
    arena: "Weird Experiments",
    scope: "Playful & Weird",
    hook: "A tiny interactive audio & card ritual designed strictly for the awkward fourth day of learning anything—when novelty dies and you feel bad at it.",
    insight:
      "Every tutorial celebrates Day 1 excitement or Day 100 mastery, leaving the bleak middle completely unserved.",
    firstStep:
      "Think of the last skill you quit within a week, and list the exact moment it stopped feeling fun.",
    wilderTwist:
      "Pair two strangers who are both on Day 4 of completely different hobbies to swap 60-second voice notes of their ugly early attempts.",
    lenses: [
      "3-minute audio dispatch",
      "People who abandon hobbies on Day 4",
      "No numbers, scores, or streaks allowed",
    ],
    createdAt: "2026-11-29T12:00:00Z",
  },
];

export const OBLIQUE_DECK: ObliquePrompt[] = [
  {
    id: 1,
    prompt: "Stop trying to find a 'big' idea. Shrink the target by 90%.",
    hint: "Tiny, hyper-specific things travel further than grand vague concepts.",
    constraintText: "Built for a tiny, hyper-specific moment lasting under 3 minutes",
  },
  {
    id: 2,
    prompt: "What do you secretly complain about twice a week?",
    hint: "Mild everyday irritation is cleaner fuel than forced inspiration.",
    constraintText: "Solves a minor recurring annoyance with zero setup",
  },
  {
    id: 3,
    prompt: "Remove the single most obvious feature or element.",
    hint: "A restaurant with one dish, a game with one button, a story with no dialogue.",
    constraintText: "Stripped of the most obvious feature in its category",
  },
  {
    id: 4,
    prompt: "Make something meant strictly for one real person you know.",
    hint: "Specificity for one person mysteriously resonates with thousands.",
    constraintText: "Designed explicitly as a gift for one real friend",
  },
  {
    id: 5,
    prompt: "Steal the structure of a completely unrelated industry.",
    hint: "What if a newsletter worked like a library book? Or a workout worked like a mystery novel?",
    constraintText: "Borrows the mechanics of an unrelated physical ritual",
  },
  {
    id: 6,
    prompt: "Start from an ugly mistake, delay, or dead end.",
    hint: "Don't hide the friction—make the friction the toy.",
    constraintText: "Turns a common mistake or waiting period into the centerpiece",
  },
  {
    id: 7,
    prompt: "What would you build if nobody could see it for a year?",
    hint: "Strip away social clout and focus purely on what feels genuinely fun to poke at.",
    constraintText: "Zero social sharing, purely private curiosity",
  },
  {
    id: 8,
    prompt: "Tell the story from the perspective of the bystander or object.",
    hint: "The waiter, the house key, the rejected draft, the waiting room plant.",
    constraintText: "Told entirely from an overlooked bystander's point of view",
  },
  {
    id: 9,
    prompt: "Replace all text instructions with curiosity you can touch.",
    hint: "Let people discover what happens by clicking or dragging first.",
    constraintText: "Teach everything through interaction with under 20 words",
  },
  {
    id: 10,
    prompt: "What happens if it only works once, or self-destructs on Sunday?",
    hint: "Scarcity in time creates instant focus and drama.",
    constraintText: "Exists only for a limited window and resets cleanly",
  },
  {
    id: 11,
    prompt: "Take a boring maintenance chore and give it cinema-level dignity.",
    hint: "Washing dishes, organizing cables, watering plants, saying thank you.",
    constraintText: "Elevates an ordinary, unglamorous daily chore",
  },
  {
    id: 12,
    prompt: "Combine your oldest childhood obsession with what you did this morning.",
    hint: "Strange collisions produce ideas no algorithm would predict.",
    constraintText: "Blends a childhood fascination with an adult routine",
  },
];

export const OBSERVATION_PROMPTS: ObservationPrompt[] = [
  {
    id: "obs_annoy",
    question: "What tiny thing mildly annoyed or slowed you down in the last 24 hours?",
    placeholder: "e.g., forgetting what I opened the fridge for, tangled earphones, vague text replies...",
    quickStarters: [
      "Cold coffee on my desk",
      "47 open browser tabs",
      "Picking a movie for 30 minutes",
      "Awkward elevator silence",
    ],
  },
  {
    id: "obs_object",
    question: "Look around right now. Name one ordinary object within arm's reach.",
    placeholder: "e.g., a chipped mug, receipt from Tuesday, half-dead succulent, sticky note...",
    quickStarters: [
      "A half-used notebook",
      "House keys",
      "A crumpled receipt",
      "Headphones",
    ],
  },
  {
    id: "obs_rule",
    question: "What everyday social rule or habit feels slightly absurd when you think about it?",
    placeholder: "e.g., saying 'let's catch up soon' and never texting, clapping when planes land...",
    quickStarters: [
      "Saying 'you too' to the waiter",
      "Leaving voice notes nobody finishes",
      "Over-apologizing in emails",
      "Fake 'busy' small talk",
    ],
  },
  {
    id: "obs_wait",
    question: "When was the last time you felt bored for five minutes, and where were you?",
    placeholder: "e.g., waiting at the pharmacy, stuck in rain, loading screen, bus stop...",
    quickStarters: [
      "Waiting for laundry to dry",
      "Standing in a slow grocery line",
      "Sitting at a rainy bus stop",
      "Waiting for a friend who's late",
    ],
  },
];
