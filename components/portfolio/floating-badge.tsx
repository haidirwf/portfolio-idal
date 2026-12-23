"use client";

import * as React from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface FloatingItemConfig {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
  widthStyle: string;
  spawnXRatio: number;
  initialY: number;
  targetYDesktop: number;
  targetYMobile: number;
  initialRot: number;
}

const ITEMS: FloatingItemConfig[] = [
  {
    id: "seindonesia",
    src: "/seindonesia.webp",
    alt: "Se-Indonesia",
    aspectClass: "aspect-[533/252]",
    widthStyle: "clamp(120px, 16vw, 175px)",
    spawnXRatio: 0.8,
    initialY: -180,
    targetYDesktop: 110,
    targetYMobile: 80,
    initialRot: -4,
  },
  {
    id: "dimsummentai",
    src: "/dimsummentai.webp",
    alt: "Dimsum Mentai",
    aspectClass: "aspect-[990/742]",
    widthStyle: "clamp(105px, 14vw, 150px)",
    spawnXRatio: 0.12,
    initialY: -260,
    targetYDesktop: 160,
    targetYMobile: 130,
    initialRot: 5,
  },
];

export const FloatingBadge = React.memo(function FloatingBadge() {
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  if (!isDesktop) return null;

  return (
    <div className="hidden lg:block">
      {ITEMS.map((config) => (
        <FloatingItem key={config.id} config={config} />
      ))}
    </div>
  );
});

function FloatingItem({ config }: { config: FloatingItemConfig }) {
  const badgeRef = React.useRef<HTMLDivElement | null>(null);
  const [dismissed, setDismissed] = React.useState(false);

  // Position & Physics state stored in refs for 60fps performance without React state re-renders
  const stateRef = React.useRef({
    x: 0,
    y: config.initialY,
    vx: 0,
    vy: 2.2,
    rot: config.initialRot,
    vRot: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    hasLanded: false,
    targetY: config.targetYDesktop,
    time: Math.random() * 10,
    lastPointerX: 0,
    lastPointerY: 0,
    lastPointerTime: 0,
  });

  React.useEffect(() => {
    if (dismissed) return;
    const el = badgeRef.current;
    if (!el) return;

    const state = stateRef.current;
    let badgeWidth = el.offsetWidth || 150;
    let badgeHeight = el.offsetHeight || 80;
    let screenW = window.innerWidth;
    let screenH = window.innerHeight;

    const onResize = () => {
      badgeWidth = el.offsetWidth || 150;
      badgeHeight = el.offsetHeight || 80;
      screenW = window.innerWidth;
      screenH = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Set initial position if not already landed
    if (!state.hasLanded) {
      let initialX: number;
      if (config.spawnXRatio > 0.5) {
        // Right side margin: outside central 768px content column
        const rightMarginStart = (window.innerWidth + 768) / 2 + 16;
        initialX = Math.min(
          window.innerWidth - badgeWidth - 20,
          Math.max(rightMarginStart, window.innerWidth * config.spawnXRatio)
        );
      } else {
        // Left side margin: outside central 768px content column
        const leftMarginEnd = Math.max(20, (window.innerWidth - 768) / 2 - badgeWidth - 16);
        initialX = Math.max(20, Math.min(leftMarginEnd, window.innerWidth * config.spawnXRatio));
      }

      state.x = initialX;
      state.y = config.initialY;
      state.targetY = config.targetYDesktop;

      el.style.setProperty("--bx", `${state.x}px`);
      el.style.setProperty("--by", `${state.y}px`);
      el.style.setProperty("--brot", `${state.rot}deg`);
    }

    let animId: number;
    let rippleThrottle = 0;
    let lastBx = "";
    let lastBy = "";
    let lastBrot = "";

    function loop() {
      if (document.hidden) {
        animId = requestAnimationFrame(loop);
        return;
      }

      state.time += 0.035;

      const currentW = badgeWidth;
      const currentH = badgeHeight;

      if (!state.isDragging) {
        if (!state.hasLanded) {
          // 1. Initial gravity fall
          state.vy += 0.42;
          state.y += state.vy;
          state.rot += (config.initialRot - state.rot) * 0.05;

          if (state.y >= state.targetY) {
            state.y = state.targetY;
            state.hasLanded = true;
            state.vy = -3.8; // gentle upward bounce upon water impact

            // Splash into water!
            window.dispatchEvent(
              new CustomEvent("fish:ripple", {
                detail: { x: state.x + currentW / 2, y: state.y + currentH / 2, size: 130 },
              })
            );
            window.dispatchEvent(
              new CustomEvent("fish:drop-food", {
                detail: { x: state.x + currentW / 2, y: state.y + currentH / 2, count: 3 },
              })
            );
          }
        } else {
          // 2. Water floating & throw physics
          const speed = Math.hypot(state.vx, state.vy);

          if (speed > 0.4) {
            // Tossing inertia
            state.x += state.vx;
            state.y += state.vy;
            state.vx *= 0.94; // water/air resistance
            state.vy *= 0.94;
            state.rot += state.vRot;
            state.vRot *= 0.92;

            // Emit wake ripples when moving fast
            rippleThrottle++;
            if (rippleThrottle % 8 === 0 && speed > 2.0) {
              window.dispatchEvent(
                new CustomEvent("fish:ripple", {
                  detail: { x: state.x + currentW / 2, y: state.y + currentH / 2, size: 70 },
                })
              );
            }

            // Screen edge bounces
            const pad = 12;
            if (state.x < pad) {
              state.x = pad;
              state.vx = Math.abs(state.vx) * 0.65;
            } else if (state.x + currentW > screenW - pad) {
              state.x = screenW - currentW - pad;
              state.vx = -Math.abs(state.vx) * 0.65;
            }

            if (state.y < pad) {
              state.y = pad;
              state.vy = Math.abs(state.vy) * 0.65;
            } else if (state.y + currentH > screenH - pad) {
              state.y = screenH - currentH - pad;
              state.vy = -Math.abs(state.vy) * 0.65;
            }
          } else {
            // Settle into serene water buoyancy bobbing
            state.vx = 0;
            state.vy = 0;
            const bobbingY = Math.sin(state.time * 1.8) * 5;
            const bobbingRot = Math.sin(state.time * 1.2) * 3;
            state.rot += (bobbingRot - state.rot) * 0.08;
            state.y += (state.targetY + bobbingY - state.y) * 0.08;
          }
        }
      }

      // Apply transform via CSS custom properties only when values change
      if (el) {
        const bx = `${state.x.toFixed(1)}px`;
        const by = `${state.y.toFixed(1)}px`;
        const brot = `${state.rot.toFixed(1)}deg`;
        if (bx !== lastBx) {
          el.style.setProperty("--bx", bx);
          lastBx = bx;
        }
        if (by !== lastBy) {
          el.style.setProperty("--by", by);
          lastBy = by;
        }
        if (brot !== lastBrot) {
          el.style.setProperty("--brot", brot);
          lastBrot = brot;
        }
      }

      animId = requestAnimationFrame(loop);
    }

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [config, dismissed]);

  // Pointer drag & toss handlers
  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = badgeRef.current;
    if (!el) return;

    el.setPointerCapture(e.pointerId);
    const state = stateRef.current;
    state.isDragging = true;
    state.dragStartX = e.clientX - state.x;
    state.dragStartY = e.clientY - state.y;
    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;
    state.lastPointerTime = performance.now();
    state.vx = 0;
    state.vy = 0;
    state.vRot = 0;

    // Trigger splash ripple on grab
    window.dispatchEvent(
      new CustomEvent("fish:ripple", {
        detail: { x: e.clientX, y: e.clientY, size: 75 },
      })
    );
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const state = stateRef.current;
    if (!state.isDragging) return;

    const newX = e.clientX - state.dragStartX;
    const newY = e.clientY - state.dragStartY;

    const now = performance.now();
    const dt = Math.max(now - state.lastPointerTime, 16);
    state.vx = ((e.clientX - state.lastPointerX) / dt) * 16;
    state.vy = ((e.clientY - state.lastPointerY) / dt) * 16;
    state.vRot = state.vx * 0.4;
    state.rot = state.vx * 1.8;

    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;
    state.lastPointerTime = now;

    state.x = newX;
    state.y = newY;
    state.targetY = newY; // new resting water level
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const el = badgeRef.current;
    if (!el) return;

    try {
      el.releasePointerCapture(e.pointerId);
    } catch {}

    const state = stateRef.current;
    state.isDragging = false;

    // Cap throw velocity for pleasant feel
    const maxSpeed = 22;
    state.vx = Math.max(-maxSpeed, Math.min(maxSpeed, state.vx));
    state.vy = Math.max(-maxSpeed, Math.min(maxSpeed, state.vy));

    // Release ripple and drop fish treats!
    window.dispatchEvent(
      new CustomEvent("fish:ripple", {
        detail: { x: state.x + el.offsetWidth / 2, y: state.y + el.offsetHeight / 2, size: 110 },
      })
    );
    window.dispatchEvent(
      new CustomEvent("fish:drop-food", {
        detail: { x: state.x + el.offsetWidth / 2, y: state.y + el.offsetHeight / 2, count: 2 },
      })
    );
  }

  function handleClick() {
    const el = badgeRef.current;
    if (!el) return;

    const state = stateRef.current;
    state.vy = -4.5;
    state.vRot = (Math.random() - 0.5) * 8;

    window.dispatchEvent(
      new CustomEvent("fish:drop-food", {
        detail: { x: state.x + el.offsetWidth / 2, y: state.y + el.offsetHeight / 2, count: 3 },
      })
    );
    window.dispatchEvent(
      new CustomEvent("fish:ripple", {
        detail: { x: state.x + el.offsetWidth / 2, y: state.y + el.offsetHeight / 2, size: 95 },
      })
    );
  }

  if (dismissed) return null;

  return (
    <div
      ref={badgeRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Interactive floating ${config.alt} sticker`}
      data-interactive="true"
      className="group fixed top-0 left-0 z-30 select-none cursor-grab active:cursor-grabbing will-change-transform touch-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
      style={{
        width: config.widthStyle,
        height: "auto",
        transform: `translate3d(var(--bx, 0px), var(--by, ${config.initialY}px), 0) rotate(var(--brot, 0deg))`,
      }}
    >
      <button
        type="button"
        aria-label={`Close ${config.alt}`}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          setDismissed(true);
        }}
        className="absolute -top-2 -right-2 z-40 grid place-items-center size-5 rounded-full bg-background/95 border border-border text-muted-foreground hover:text-foreground hover:bg-secondary shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
      >
        <X className="size-3" />
      </button>
      <div className={`relative w-full ${config.aspectClass}`}>
        <Image
          src={config.src}
          alt={config.alt}
          fill
          priority
          sizes="(max-width: 640px) 115px, 175px"
          className="object-contain pointer-events-none drop-shadow-sm select-none"
          draggable={false}
        />
      </div>
    </div>
  );
}
