"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Link2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CopyLinkButtonProps {
  label?: string;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function CopyLinkButton({
  label = "Copiar link",
}: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard indisponível em contextos sem permissão
    }
  }

  return (
    <button
      type="button"
      title={copied ? "Link copiado para a área de transferência" : "Copiar endereço desta página"}
      onClick={handleCopy}
      aria-live="polite"
      className="btn-tactile inline-flex cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-fba-text-inverse-muted hover:border-fba-gold hover:text-white"
    >
      <span
        title="Ícone de compartilhamento"
        className="relative inline-flex h-3.5 w-3.5 items-center justify-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              title="Link copiado"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="inline-flex text-fba-gold"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              title="Copiar link"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="inline-flex text-fba-gold"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span title={copied ? "Link copiado" : label}>
        {copied ? "Link copiado" : label}
      </span>
    </button>
  );
}
