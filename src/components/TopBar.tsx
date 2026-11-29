import { ActiveSection } from "../types/idea";

interface TopBarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  savedCount: number;
  onQuickRollAndSpark: () => void;
  isGenerating: boolean;
}

export function TopBar({
  activeSection,
  onSelectSection,
  savedCount,
  onQuickRollAndSpark,
  isGenerating,
}: TopBarProps) {
  const navItems: { id: ActiveSection; label: string }[] = [
    { id: "studio", label: "Spark Studio" },
    { id: "rescue", label: "Everyday Rescue" },
    { id: "oblique", label: "Oblique Deck" },
    {
      id: "vault",
      label: savedCount > 0 ? `Saved Vault (${savedCount})` : "Saved Vault",
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E5E0] bg-[#F8F8F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <button
          type="button"
          onClick={() => onSelectSection("studio")}
          className="font-display text-xl font-bold tracking-tight text-[#111214] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          Sparkfoundry
        </button>

        <nav
          aria-label="Primary workspace navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? "text-[#111214]"
                    : "text-[#5C5F66] hover:text-[#111214]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#2563EB]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickRollAndSpark}
            disabled={isGenerating}
            className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {isGenerating ? "Generating..." : "Roll & Spark"}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile workspace navigation"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-[#E5E5E0] px-6 py-2.5"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive ? "text-[#2563EB]" : "text-[#5C5F66]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
