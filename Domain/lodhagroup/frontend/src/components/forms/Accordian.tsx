"use client";

export function AccordionWrapper({ children }: { children: React.ReactNode }) {
  const onToggle = (e: any) => {
    const current = e.target as HTMLElement;
    if (!current?.hasAttribute("data-accordion")) return;
    if (!(e.target as HTMLDetailsElement).open) return;

    const all = document.querySelectorAll("details[data-accordion]");
    all.forEach((el: any) => {
      if (el !== e.target) el.removeAttribute("open");
    });
  };

  return (
    <div onToggle={onToggle}>
      {children}
    </div>
  );
}