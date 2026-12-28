"use client";
// Lab only: clicking inside an option picks that option's page transition, and switches off the
// shared names in the other two copies of the page (a name may appear only once per page).
export function Pick({ vt, children }: { vt: string; children: React.ReactNode }) {
  const pick = (e: React.SyntheticEvent<HTMLDivElement>) => {
    document.documentElement.dataset.vt = vt;
    document.querySelectorAll("[data-pick]").forEach((n) => n.toggleAttribute("data-vt-off", n !== e.currentTarget));
  };
  return <div data-pick onPointerDownCapture={pick} onFocusCapture={pick}>{children}</div>;
}
