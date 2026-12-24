import { useEffect, useRef, useState } from "react";

export type ProfileTab = { id: string; label: string; count?: number };

/**
 * Anchor navigation under the header. Every section stays in the page (and in the HTML search
 * engines read); the bar only scrolls to it and marks the section being read.
 */
export function ArtistTabs({ tabs, label }: { tabs: ProfileTab[]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);
  const ids = tabs.map((t) => t.id).join(" ");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (listRef.current?.getBoundingClientRect().bottom ?? 0) + 48;
      const passed = ids
        .split(" ")
        .filter(
          (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line,
        );
      setActive(passed[passed.length - 1] ?? ids.split(" ")[0]);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  // Keep the active tab visible when the bar itself scrolls sideways (mobile).
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && tab)
      list.scrollTo({
        left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
        behavior: "smooth",
      });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className="sticky top-14 sm:top-[68px] z-30 border-y border-border bg-card/95 backdrop-blur"
    >
      <div
        ref={listRef}
        className="relative mx-auto flex max-w-6xl overflow-x-auto px-2 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            aria-current={active === tab.id ? "true" : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 px-3.5 py-3 text-[15px] font-medium transition ${
              active === tab.id
                ? "border-gold text-gold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {!!tab.count && <span className="opacity-60"> ({tab.count})</span>}
          </a>
        ))}
      </div>
    </nav>
  );
}
