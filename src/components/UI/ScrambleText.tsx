import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

type ScrambleTextProps = {
  accent: string;
  rest: string;
};

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!<>-_/[]{}=+*?#';
const TICK_MS = 45;

const randomGlyphs = (length: number) =>
  Array.from({ length }, () => CHARSET[Math.floor(Math.random() * CHARSET.length)]);

const ScrambleText = ({ accent, rest }: ScrambleTextProps) => {
  const full = accent + rest;
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(0);
  const [glyphs, setGlyphs] = useState(() => randomGlyphs(full.length));
  const running = !reducedMotion && revealed < full.length;

  useEffect(() => {
    if (!running) return;

    const timeout = setTimeout(() => {
      setRevealed(revealed + 1);
      setGlyphs(randomGlyphs(full.length));
    }, TICK_MS);

    return () => clearTimeout(timeout);
  }, [revealed, running, full.length]);

  const replay = () => {
    if (!running) setRevealed(0);
  };

  return (
    <span onPointerEnter={replay}>
      {running ? (
        <>
          <span className="sr-only">{full}</span>
          <span aria-hidden="true">
            {Array.from(full.matchAll(/\S+|\s+/g), ({ 0: word, index: start }) =>
              word.trim() ? (
                // Lines may only break between words, never between the letters
                <span key={start} className="whitespace-nowrap">
                  {Array.from(word, (char, offset) => {
                    const i = start + offset;
                    const pending = i >= revealed;

                    return (
                      <span key={i} className={`relative inline-block ${i < accent.length ? 'text-text-accent' : ''}`}>
                        {/* The real character keeps the width, so nothing shifts while scrambling */}
                        <span className={pending ? 'invisible' : ''}>{char}</span>
                        {pending && <span className="absolute left-1/2 top-0 -translate-x-1/2">{glyphs[i]}</span>}
                      </span>
                    );
                  })}
                </span>
              ) : (
                word
              ),
            )}
          </span>
        </>
      ) : (
        <>
          <span className="text-text-accent">{accent}</span>
          {rest}
        </>
      )}
    </span>
  );
};

export default ScrambleText;
