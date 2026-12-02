"use client";

import { useCallback } from "react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useSectionPadding } from "@/hooks/useBreakpoints";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { profile } from "@/lib/profile";

export default function HeroSection() {
  const { padding } = useSectionPadding();
  const shouldReduceMotion = useReducedMotion();

  const handleNavigate = useCallback((section: string) => {
    if (typeof window === "undefined") return;

    const targetSection = section.toLowerCase();
    const element =
      document.getElementById(targetSection) ||
      document.querySelector(`[data-section="${targetSection}"]`);
    if (element instanceof HTMLElement) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = targetSection;
    }
  }, []);

  const isAvailable = profile.status.isAvailable;

  return (
    <div
      className={cn(
        "relative flex w-full flex-1 flex-col items-center overflow-hidden",
        padding
      )}
    >
      <div className="relative my-auto mx-auto w-full max-w-6xl px-2 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="h-48 w-48 overflow-hidden rounded-full border-2 border-victus-blue/70 bg-mica-light shadow-xl sm:h-64 sm:w-64 lg:h-80 lg:w-80">
              <ImageWithFallback
                src="/images/profile_hd.png"
                alt="Mikhail James P. Navarro"
                width={320}
                height={320}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          <motion.div
            className="mx-auto space-y-5 text-center lg:mx-0 lg:max-w-xl lg:text-left"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" }}
          >
            {/* Status Badge */}
            <div className="flex justify-center lg:justify-start">
              {isAvailable ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3 py-1.5 text-xs font-medium text-emerald-300 sm:px-4 sm:py-2 sm:text-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  {profile.status.badgeText}
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-950/60 px-3 py-1.5 text-xs font-medium text-red-300 sm:px-4 sm:py-2 sm:text-sm">
                  <span className="h-2 w-2 rounded-full bg-red-400" aria-hidden="true" />
                  Busy / Working on a Project
                </div>
              )}
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.35em] text-victus-blue sm:text-sm">
              Hello There, I am
            </p>

            <h1 className="fluid-heading-hero font-bold tracking-tight text-text-primary">
              {profile.name}
            </h1>

            <p className="text-lg font-semibold text-victus-blue sm:text-xl md:text-2xl">
              {profile.title}
            </p>

            <p className="max-w-xl text-sm text-text-secondary sm:text-base md:text-lg">
              {profile.bio.hero}
            </p>

            <Tooltip.Provider delayDuration={200} skipDelayDuration={400}>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start lg:gap-4">
                <Tooltip.Root>
                  <Tooltip.Trigger asChild>
                    <button
                      type="button"
                      onClick={() => handleNavigate("projects")}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-victus-blue px-5 py-3 text-sm font-semibold text-mica-dark transition-colors duration-200 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-mica-dark sm:w-auto sm:px-6"
                    >
                      View My Work
                    </button>
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content
                      sideOffset={10}
                      className="rounded-lg border border-victus-blue/30 bg-mica-dark px-3 py-2 text-xs font-medium text-text-secondary shadow-lg"
                    >
                      Jump to highlighted projects
                      <Tooltip.Arrow className="fill-mica-dark" />
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>

                <Tooltip.Root>
                  <Tooltip.Trigger asChild>
                    <button
                      type="button"
                      onClick={() => handleNavigate("contact")}
                      className="glass-card-hover inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-text-secondary/30 bg-mica-light/60 px-5 py-3 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-victus-blue/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victus-blue focus-visible:ring-offset-2 focus-visible:ring-offset-mica-dark sm:w-auto sm:px-6"
                    >
                      Get In Touch
                    </button>
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content
                      sideOffset={10}
                      className="rounded-lg border border-victus-blue/30 bg-mica-dark px-3 py-2 text-xs font-medium text-text-secondary shadow-lg"
                    >
                      Opens contact section with direct links
                      <Tooltip.Arrow className="fill-mica-dark" />
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>
              </div>
            </Tooltip.Provider>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
