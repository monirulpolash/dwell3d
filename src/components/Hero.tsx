import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../data/site";
import type { HeroScene } from "../three/HeroScene";

interface HeroProps {
  scrollProgress: number;
}

export function Hero({ scrollProgress }: HeroProps) {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HeroScene | null>(null);
  const scrollProgressRef = useRef(scrollProgress);
  const [sceneReady, setSceneReady] = useState(false);

  scrollProgressRef.current = scrollProgress;

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    let cancelled = false;
    let heroScene: HeroScene | null = null;

    import("../three/HeroScene")
      .then(({ HeroScene: HeroSceneClass }) => {
        if (cancelled) return;
        try {
          heroScene = new HeroSceneClass({ container });
          heroScene.setScrollProgress(scrollProgressRef.current);
          sceneRef.current = heroScene;
          setSceneReady(true);
        } catch {
          // Keep static architectural fallback visible if WebGL is unavailable
        }
      })
      .catch(() => {
        // Keep static architectural fallback visible if chunk loading fails
      });

    return () => {
      cancelled = true;
      heroScene?.dispose();
      sceneRef.current = null;
      setSceneReady(false);
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  return (
    <section
      id="top"
      aria-label="Architectural Showcase"
      className="relative h-[130vh] w-full border-b border-rule bg-canvas"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Tasteful static architectural fallback while Three.js chunk loads */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-canvas transition-opacity duration-500 motion-reduce:transition-none ${
            sceneReady ? "opacity-0" : "opacity-100"
          }`}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 68% 52%, rgba(217, 208, 193, 0.55) 0%, rgba(239, 234, 224, 0.45) 38%, rgba(247, 245, 240, 0) 72%)",
            }}
          />
          <div className="mx-auto flex h-full max-w-7xl items-center justify-end px-6 md:px-10">
            <div className="relative hidden h-[48vh] w-[42vw] max-w-xl border border-rule/70 bg-canvas-elevated/50 md:block">
              <div
                className="absolute inset-x-8 bottom-10 h-28 border border-rule/80"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(235, 229, 217, 0.78) 0%, rgba(212, 202, 183, 0.52) 100%)",
                }}
              />
              <div
                className="absolute right-14 bottom-24 h-24 w-48 border border-rule/80"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(244, 239, 229, 0.9) 0%, rgba(226, 219, 208, 0.65) 100%)",
                }}
              />
              <div className="absolute top-6 left-6 h-0.5 w-14 bg-accent/60" />
            </div>
          </div>
        </div>

        {/* Three.js Canvas Layer */}
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 motion-reduce:transition-none ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Editorial Overlay */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-24 pb-8 md:px-10 md:pt-28 md:pb-12">
          {/* Top-left editorial thesis */}
          <div className="max-w-xl">
            <p className="eyebrow text-accent">{siteConfig.hero.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.06] font-light tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl">
              {siteConfig.hero.headline}
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted md:text-base">
              {siteConfig.hero.subcopy}
            </p>
            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="border border-ink bg-ink px-6 py-3 text-[0.72rem] font-medium tracking-[0.18em] text-canvas uppercase transition-colors hover:bg-accent hover:border-accent"
              >
                {siteConfig.hero.primaryCta.label}
              </a>
              <a
                href={siteConfig.hero.secondaryCta.href}
                className="border border-ink/30 bg-canvas px-6 py-3 text-[0.72rem] font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:border-ink"
              >
                {siteConfig.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Bottom bar: model study caption & scroll progress cue */}
          <div className="flex flex-col gap-4 border-t border-rule/80 pt-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-[0.7rem] tracking-[0.16em] text-ink-muted uppercase">
              {siteConfig.hero.modelCaption}
            </p>

            <div className="flex items-center gap-4">
              <span className="text-[0.7rem] tracking-[0.18em] text-ink uppercase">
                {siteConfig.hero.scrollCue}
              </span>
              <div
                aria-hidden="true"
                className="relative h-px w-20 overflow-hidden bg-rule"
              >
                <span
                  className="absolute inset-y-0 left-0 bg-accent transition-transform duration-150 motion-reduce:transition-none"
                  style={{
                    width: "100%",
                    transform: `translateX(${(scrollProgress - 1) * 100}%)`,
                  }}
                />
              </div>
              <span className="w-8 text-right font-mono text-[0.7rem] text-ink-muted">
                {String(Math.round(scrollProgress * 100)).padStart(2, "0")}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
