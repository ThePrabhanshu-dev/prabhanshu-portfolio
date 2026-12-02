"use client";

import { useEffect, useState } from "react";

type TypingState = {
  index: number;
  text: string;
  deleting: boolean;
};

export function TypingText({
  words,
  className = "",
  typingSpeed = 70,
  deletingSpeed = 38,
  pauseMs = 1500,
}: {
  words: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}) {
  const [state, setState] = useState<TypingState>({
    index: 0,
    text: "",
    deleting: false,
  });

  const { index, text, deleting } = state;
  const word = words[index % words.length];

  useEffect(() => {
    // Every state transition happens inside a timer callback so the effect
    // body itself never synchronously schedules a render.
    if (!deleting && text === word) {
      const t = setTimeout(
        () => setState((s) => ({ ...s, deleting: true })),
        pauseMs
      );
      return () => clearTimeout(t);
    }

    if (deleting && text === "") {
      const t = setTimeout(
        () =>
          setState((s) => ({
            index: (s.index + 1) % words.length,
            text: "",
            deleting: false,
          })),
        0
      );
      return () => clearTimeout(t);
    }

    const t = setTimeout(
      () =>
        setState((s) => ({
          ...s,
          text: s.deleting
            ? word.slice(0, Math.max(0, s.text.length - 1))
            : word.slice(0, s.text.length + 1),
        })),
      deleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(t);
  }, [text, deleting, index, word, words.length, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={className}>
      {text}
      <span
        className="ml-0.5 inline-block w-[2px] translate-y-[2px] animate-blink bg-[var(--ink)] align-middle"
        aria-hidden="true"
      />
    </span>
  );
}

export default TypingText;