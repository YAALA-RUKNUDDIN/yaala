'use client';

import { useState } from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
  /** If true, staggers each character individually (Pacôme Pertant letter roll) */
  stagger?: boolean;
  /** Explicit hover state from parent component */
  isHovered?: boolean;
  /** If true, listens to parent .group hover via Tailwind group-hover */
  triggerOnParentGroup?: boolean;
  /** Direction of roll: 'up' (default) or 'down' */
  direction?: 'up' | 'down';
}

export default function RollingText({
  text,
  className = '',
  stagger = true,
  isHovered: controlledHover,
  triggerOnParentGroup = false,
  direction = 'up',
}: RollingTextProps) {
  const [internalHover, setInternalHover] = useState(false);

  const isHover = controlledHover !== undefined ? controlledHover : internalHover;
  const isUp = direction === 'up';

  const letters = text.split('');

  // When using triggerOnParentGroup, we can leverage CSS group-hover classes
  if (triggerOnParentGroup) {
    return (
      <span className={`relative inline-flex overflow-hidden select-none ${className}`}>
        {/* Visible Primary Line */}
        <span className="inline-flex">
          {stagger ? (
            letters.map((char, i) => (
              <span
                key={i}
                style={{
                  transitionDelay: `${i * 18}ms`,
                  transitionTimingFunction: 'var(--ease-spring)',
                }}
                className={`inline-block transition-transform duration-500 ${
                  isUp ? 'group-hover:-translate-y-[120%]' : 'group-hover:translate-y-[120%]'
                } ${char === ' ' ? 'whitespace-pre' : ''}`}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))
          ) : (
            <span
              style={{ transitionTimingFunction: 'var(--ease-spring)' }}
              className={`inline-block transition-transform duration-500 ${
                isUp ? 'group-hover:-translate-y-[120%]' : 'group-hover:translate-y-[120%]'
              }`}
            >
              {text}
            </span>
          )}
        </span>

        {/* Duplicate Rolling Line (Slides in on hover) */}
        <span className="absolute top-0 left-0 inline-flex pointer-events-none" aria-hidden="true">
          {stagger ? (
            letters.map((char, i) => (
              <span
                key={i}
                style={{
                  transitionDelay: `${i * 18}ms`,
                  transitionTimingFunction: 'var(--ease-spring)',
                }}
                className={`inline-block transition-transform duration-500 ${
                  isUp ? 'translate-y-[120%] group-hover:translate-y-0' : '-translate-y-[120%] group-hover:translate-y-0'
                } ${char === ' ' ? 'whitespace-pre' : ''}`}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))
          ) : (
            <span
              style={{ transitionTimingFunction: 'var(--ease-spring)' }}
              className={`inline-block transition-transform duration-500 ${
                isUp ? 'translate-y-[120%] group-hover:translate-y-0' : '-translate-y-[120%] group-hover:translate-y-0'
              }`}
            >
              {text}
            </span>
          )}
        </span>
      </span>
    );
  }

  // Controlled or Self-Hover Mode
  return (
    <span
      onMouseEnter={() => setInternalHover(true)}
      onMouseLeave={() => setInternalHover(false)}
      className={`relative inline-flex overflow-hidden select-none cursor-pointer ${className}`}
    >
      {/* Primary Line */}
      <span className="inline-flex">
        {stagger ? (
          letters.map((char, i) => (
            <span
              key={i}
              style={{
                transitionDelay: `${i * 18}ms`,
                transitionTimingFunction: 'var(--ease-spring)',
                transform: isHover
                  ? isUp
                    ? 'translateY(-120%)'
                    : 'translateY(120%)'
                  : 'translateY(0%)',
              }}
              className={`inline-block transition-transform duration-500 ${
                char === ' ' ? 'whitespace-pre' : ''
              }`}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))
        ) : (
          <span
            style={{
              transitionTimingFunction: 'var(--ease-spring)',
              transform: isHover
                ? isUp
                  ? 'translateY(-120%)'
                  : 'translateY(120%)'
                : 'translateY(0%)',
            }}
            className="inline-block transition-transform duration-500"
          >
            {text}
          </span>
        )}
      </span>

      {/* Duplicate Line */}
      <span className="absolute top-0 left-0 inline-flex pointer-events-none" aria-hidden="true">
        {stagger ? (
          letters.map((char, i) => (
            <span
              key={i}
              style={{
                transitionDelay: `${i * 18}ms`,
                transitionTimingFunction: 'var(--ease-spring)',
                transform: isHover
                  ? 'translateY(0%)'
                  : isUp
                  ? 'translateY(120%)'
                  : 'translateY(-120%)',
              }}
              className={`inline-block transition-transform duration-500 ${
                char === ' ' ? 'whitespace-pre' : ''
              }`}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))
        ) : (
          <span
            style={{
              transitionTimingFunction: 'var(--ease-spring)',
              transform: isHover
                ? 'translateY(0%)'
                : isUp
                ? 'translateY(120%)'
                : 'translateY(-120%)',
            }}
            className="inline-block transition-transform duration-500"
          >
            {text}
          </span>
        )}
      </span>
    </span>
  );
}
