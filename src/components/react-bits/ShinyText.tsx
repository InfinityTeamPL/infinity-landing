'use client';

import { cn } from '@/lib/utils';

interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export default function ShinyText({ text, className = '', speed = 5 }: ShinyTextProps) {
  return (
    <span
      className={cn(
        'relative inline-block bg-clip-text text-transparent',
        className
      )}
      style={{
        backgroundImage: 'linear-gradient(to right, #F37E1C, var(--accent-text), #F37E1C)',
        backgroundSize: '200% auto',
        animation: `shiny ${speed}s linear infinite`,
      }}
    >
      {text}
      <style jsx>{`
        @keyframes shiny {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </span>
  );
}
