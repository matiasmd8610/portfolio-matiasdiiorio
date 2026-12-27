import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type Phrase = {
  accent: string;
  rest: string;
};

const PHRASES: Phrase[] = [
  { accent: 'Senior', rest: ' Frontend Developer' },
  { accent: 'Web', rest: ' Designer' },
  { accent: 'Aspiring', rest: ' Fullstack Developer' },
];

const TYPING_MS = 90;
const DELETING_MS = 45;
const HOLD_MS = 2000;

const PhraseText = ({ accent, rest }: Phrase) => (
  <>
    <span className="text-text-accent">{accent}</span>
    {rest}
  </>
);

// The word joiner keeps the cursor from wrapping onto a line of its own
const Cursor = ({ blinking = false }: { blinking?: boolean }) => (
  <>
    {'\u2060'}
    <motion.span
      className="typewriter-cursor"
      animate={{ opacity: blinking ? [1, 1, 0, 0] : 1 }}
      transition={
        blinking
          ? { duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: 'linear' }
          : { duration: 0 }
      }
    />
  </>
);

const AnimatedPhrases = () => {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(PHRASES[0].accent.length + PHRASES[0].rest.length);
  const [deleting, setDeleting] = useState(false);

  const { accent, rest } = PHRASES[index];
  const full = accent + rest;
  const holding = !deleting && length === full.length;

  useEffect(() => {
    const delay = holding ? HOLD_MS : deleting ? DELETING_MS : TYPING_MS;

    const timeout = setTimeout(() => {
      if (holding) {
        setDeleting(true);
      } else if (!deleting) {
        setLength(length + 1);
      } else if (length > 0) {
        setLength(length - 1);
      } else {
        setIndex((index + 1) % PHRASES.length);
        setDeleting(false);
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [index, length, deleting, holding]);

  return (
    // Every phrase shares one grid cell, so the hidden ones reserve the tallest height
    <span className="grid" aria-hidden="true">
      {PHRASES.map((phrase) => (
        <span key={phrase.accent} className="invisible [grid-area:1/1]">
          <PhraseText {...phrase} />
          <Cursor />
        </span>
      ))}
      <span className="[grid-area:1/1]">
        <PhraseText accent={full.slice(0, Math.min(length, accent.length))} rest={full.slice(accent.length, length)} />
        <Cursor blinking={holding} />
      </span>
    </span>
  );
};

const TypewriterHeading = () => {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return <PhraseText {...PHRASES[0]} />;

  return (
    <>
      <span className="sr-only">{PHRASES[0].accent + PHRASES[0].rest}</span>
      <AnimatedPhrases />
    </>
  );
};

export default TypewriterHeading;
