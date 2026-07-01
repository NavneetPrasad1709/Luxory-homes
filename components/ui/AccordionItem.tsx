'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export function AccordionItem({
  index,
  question,
  answer,
  isOpen,
  onToggle,
}: {
  index: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-line">
      <button
        type="button"
        id={`faq-trigger-${index}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        className="flex w-full items-center gap-4 py-5 text-left sm:py-6"
      >
        <span className="text-sm font-semibold text-pine">{index}</span>
        <span className={cn('flex-1 font-display text-lg font-extrabold uppercase tracking-tighter2 transition-colors duration-300 sm:text-2xl', isOpen ? 'text-ink' : 'text-ink/55')}>
          {question}
        </span>
        <span className={cn('shrink-0 transition-transform duration-300', isOpen && 'rotate-45')}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="text-pine">
            <path d="M10 1v18M1 10h18" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${index}`}
            role="region"
            aria-labelledby={`faq-trigger-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-prose2 pb-7 pl-8 text-[15px] leading-relaxed text-ink-soft">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
