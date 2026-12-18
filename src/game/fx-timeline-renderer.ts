import type { GameEvent } from "./events";
import type { FxExecutionPlan } from "./fx-plan";

export interface FxTimelineHandle { cancel(): void; }

const noopHandle = (): FxTimelineHandle => ({ cancel() {} });

/**
 * Presentation-only timeline using the Web Animations API.
 * Uses a disposable overlay so it never competes with Motion/CardView transforms
 * and never owns authoritative game state.
 */
export async function playFxTimeline(
  target: HTMLElement | null,
  event: GameEvent,
  plan: FxExecutionPlan,
): Promise<FxTimelineHandle> {
  if (!target || typeof document === "undefined" || plan.renderer !== "timeline" || !target.isConnected) return noopHandle();

  let overlay: HTMLElement | undefined;
  try {

    const rect = target.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return noopHandle();

    overlay = document.createElement("i");
    if (typeof overlay.animate !== "function") return noopHandle();
    overlay.setAttribute("aria-hidden", "true");
    overlay.dataset.forgedFxTimeline = event.type;
    Object.assign(overlay.style, {
      position: "fixed",
      pointerEvents: "none",
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      borderRadius: "18px",
      border: "1px solid rgba(255,255,255,.42)",
      boxShadow: "0 0 0 1px rgba(103,232,249,.15), 0 0 28px rgba(103,232,249,.25)",
      background: "radial-gradient(circle at 50% 45%, rgba(255,255,255,.22), rgba(103,232,249,.08) 42%, transparent 72%)",
      mixBlendMode: "screen",
      zIndex: "92",
      transformOrigin: "50% 50%",
    });
    document.body.appendChild(overlay);

    const node = overlay;
    const unitDied = event.type === "UNIT_DIED";
    const duration = Math.max(180, Math.min(1_000, plan.durationMs + plan.comboDepth * 35));
    const peak = 1 + 0.025 * plan.comboScale;
    const fin = unitDied ? Math.max(0.78, 0.86 - plan.comboDepth * 0.015) : 1.07 + plan.comboDepth * 0.012;
    const animation = node.animate([
      { offset: 0, opacity: 0, transform: `scale(0.9) rotate(${unitDied ? -2 : 0}deg)`, filter: "blur(0px) grayscale(0)", easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" },
      { offset: 0.34, opacity: Math.min(1, 0.9 + plan.comboDepth * 0.025), transform: `scale(${peak}) rotate(0deg)`, filter: "blur(0px) grayscale(0)", easing: "ease-in-out" },
      { offset: 1, opacity: 0, transform: `scale(${fin}) rotate(0deg)`, filter: unitDied ? "blur(6px) grayscale(1)" : "blur(2px) grayscale(0)" },
    ], { duration, fill: "both" });
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      node.remove();
    };
    void animation.finished.then(cleanup, cleanup);

    let cancelled = false;
    return {
      cancel() {
        if (cancelled) return;
        cancelled = true;
        animation.cancel();
        cleanup();
      },
    };
  } catch {
    overlay?.remove();
    return noopHandle();
  }
}
