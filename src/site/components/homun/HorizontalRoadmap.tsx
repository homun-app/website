import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HorizontalRoadmap({ children, label }: { children: ReactNode; label: string }) {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const element = rail.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <div className="mt-8 min-w-0">
      <div className="mb-4 flex justify-end gap-2">
        <Button aria-label={`Previous ${label} milestones`} title="Previous milestones" onClick={() => move(-1)} size="icon" variant="surface"><ArrowLeft /></Button>
        <Button aria-label={`Next ${label} milestones`} title="Next milestones" onClick={() => move(1)} size="icon" variant="surface"><ArrowRight /></Button>
      </div>
      <div aria-label={`${label} timeline`} className="roadmap-rail" ref={rail} role="region" tabIndex={0}>{children}</div>
    </div>
  );
}
