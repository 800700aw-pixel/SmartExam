import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  inline = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!text) {
      containerRef.current.innerHTML = '';
      return;
    }

    // Replace $ ... $ inline math formulas
    const parts = text.split(/(\$[^\$]+\$)/g);

    containerRef.current.innerHTML = '';

    parts.forEach((part) => {
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        const math = part.slice(1, -1);
        const span = document.createElement('span');
        span.className = 'inline-block my-0.5 px-0.5';
        try {
          katex.render(math, span, {
            throwOnError: false,
            displayMode: false,
          });
        } catch {
          span.textContent = part;
        }
        containerRef.current?.appendChild(span);
      } else {
        const textSpan = document.createElement('span');
        textSpan.textContent = part;
        containerRef.current?.appendChild(textSpan);
      }
    });
  }, [text]);

  const Tag = inline ? 'span' : 'div';

  return <Tag ref={containerRef} className={`leading-relaxed ${className}`} />;
};
