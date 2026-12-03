"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useCopyToClipboard } from "../../hooks/use-copy-to-clipboard";

interface CopyButtonProps {
  value: string;
  targetName: string;
  copyLabel: string;
  copiedLabel: string;
}

export function CopyButton({
  value,
  targetName,
  copyLabel,
  copiedLabel,
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <>
      <button
        type="button"
        className="copy-button"
        data-copied={copied}
        onClick={() => void copy(value)}
        aria-label={`${copied ? copiedLabel : copyLabel} ${targetName}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={copied ? "copied" : "idle"}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.14 }}
            style={{ display: "inline-flex" }}
          >
            {copied ? (
              <Check size={15} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
          </m.span>
        </AnimatePresence>
        <span>{copied ? copiedLabel : copyLabel}</span>
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? `${targetName}: ${copiedLabel}` : ""}
      </span>
    </>
  );
}
