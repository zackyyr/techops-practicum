// components/CopyButton.tsx :
"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon, Loader2Icon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/clipboard";

type Status = "idle" | "pending" | "copied";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function handleCopy() {
    if (status === "pending") return;
    setStatus("pending");
    const ok = await copyToClipboard(value);
    if (ok) {
      setStatus("copied");
      toast.success("Tersalin", { description: label });
      timer.current = setTimeout(() => setStatus("idle"), 1500);
    } else {
      setStatus("idle");
      toast.error("Gagal menyalin", { description: "Salin manual dari teks di samping." });
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={handleCopy}
      disabled={status === "pending"}
      aria-label={`Salin ${label}`}
      className="shrink-0 text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground"
    >
      {status === "pending" ? (
        <Loader2Icon className="animate-spin" />
      ) : status === "copied" ? (
        <CheckIcon />
      ) : (
        <CopyIcon />
      )}
    </Button>
  );
}
