// components/TutorialDialog.tsx :
"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, CircleHelpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TUTORIAL_SHOTS, TUTORIAL_STEPS } from "@/data/tutorial";
import { formatNumber } from "@/lib/format";

const LAST = TUTORIAL_STEPS.length - 1;

export function TutorialButton({
  variant = "outline",
  compact = false,
}: {
  variant?: "outline" | "default";
  /** Di mobile hanya ikon. */
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) setIndex(0);
  }

  const step = TUTORIAL_STEPS[index];
  const shot = TUTORIAL_SHOTS[step.id];
  const portrait = shot ? shot.height > shot.width : false;

  function go(delta: number) {
    setIndex((i) => Math.min(LAST, Math.max(0, i + delta)));
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant={variant}
          aria-label="Cara menggunakan"
          className="h-9 gap-2 font-medium tracking-wide uppercase transition-colors duration-150"
        >
          <CircleHelpIcon />
          <span className={compact ? "hidden sm:inline" : undefined}>Cara menggunakan</span>
        </Button>
      </DialogTrigger>

      <DialogContent
        className="max-h-[calc(100dvh-1.5rem)] gap-0 overflow-y-auto p-0 sm:max-w-3xl"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <DialogTitle className="sr-only">Cara menggunakan</DialogTitle>
        <DialogDescription className="sr-only">
          Panduan singkat halaman dan fitur, langkah {index + 1} dari {TUTORIAL_STEPS.length}.
        </DialogDescription>

        <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-lg border-b bg-secondary">
          {shot && (
            <div
              key={step.id}
              className="animate-in fade-in-0 relative overflow-hidden duration-200"
              style={{
                aspectRatio: `${shot.width} / ${shot.height}`,
                height: portrait ? "100%" : undefined,
                width: portrait ? undefined : "100%",
              }}
            >
              <Image
                src={`/tutorial/${step.id}.webp`}
                alt={step.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 768px) 768px, 100vw"
                className="size-full"
                priority={index === 0}
              />
              <div
                aria-hidden="true"
                className="absolute rounded-md border-2 border-brand-yellow"
                style={{
                  left: `${shot.highlight.x}%`,
                  top: `${shot.highlight.y}%`,
                  width: `${shot.highlight.w}%`,
                  height: `${shot.highlight.h}%`,
                  boxShadow: "0 0 0 9999px rgba(10, 10, 10, 0.45)",
                }}
              />
            </div>
          )}
        </div>

        <div className="space-y-4 p-4 sm:p-6">
          <div key={`${step.id}-text`} className="animate-in fade-in-0 min-h-28 space-y-2 duration-200">
            <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
              {formatNumber(index + 1)} / {formatNumber(TUTORIAL_STEPS.length)}
            </p>
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">{step.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{step.body}</p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Sebelumnya"
            >
              <ChevronLeftIcon />
            </Button>

            <div className="flex items-center gap-1.5" role="group" aria-label="Pilih langkah">
              {TUTORIAL_STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Langkah ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "step" : undefined}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    i === index ? "w-6 bg-brand-green" : "w-2 bg-border hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              type="button"
              size="icon"
              onClick={() => (index === LAST ? setOpen(false) : go(1))}
              aria-label={index === LAST ? "Selesai" : "Berikutnya"}
              className="transition-colors duration-150"
            >
              {index === LAST ? <CheckIcon /> : <ChevronRightIcon />}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
