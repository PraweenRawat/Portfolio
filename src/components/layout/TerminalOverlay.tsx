import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';
import type { ProjectStudy } from '../../types/portfolio';
import { STATIONS } from '../../data/stations';

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateStation: (index: number) => void;
  onOpenStudy: (study: ProjectStudy) => void;
  onToggleFps: () => void;
  onToggleWireframe: () => void;
  activeIndex: number;
}

interface LogLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_CHIPS = ['help', 'models', 'inspect ev-charging-demand', 'about', 'wireframe', 'fps', 'clear'];

export function TerminalOverlay({
  isOpen,
  onClose,
  onNavigateStation,
  onOpenStudy,
  onToggleFps,
  onToggleWireframe,
  activeIndex,
}: TerminalOverlayProps) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<LogLine[]>([
    {
      id: 1,
      kind: 'accent',
      text: 'DS_TERMINAL v1.0 // Praween Singh Rawat — type "help" or pick a quick chip.',
    },
  ]);
  const counterRef = useRef(2);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const append = (kind: LogLine['kind'], text: string) => {
    const id = counterRef.current++;
    setLines((prev) => [...prev.slice(-26), { id, kind, text }]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    append('cmd', `> ${raw.trim()}`);

    if (cmd === 'help') {
      append(
        'out',
        'Commands: help | status | models | inspect <id> | goto <hero|works|about|contact> | wireframe | fps | clear | exit'
      );
      return;
    }

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'close') {
      onClose();
      return;
    }

    if (cmd === 'status') {
      const st = STATIONS[activeIndex] ?? STATIONS[0];
      append(
        'accent',
        `Active Station: ${st.index} (${st.label}) | ${portfolioData.profile.subRole} | Studies: ${portfolioData.projects.length}`
      );
      return;
    }

    if (cmd === 'models' || cmd === 'studies') {
      portfolioData.projects.forEach((p) => {
        append('out', `[${p.index}] ${p.id} — ${p.title} (${p.statusLabel})`);
      });
      return;
    }

    if (cmd.startsWith('inspect ')) {
      const targetId = cmd.replace('inspect ', '').trim();
      const found = portfolioData.projects.find((p) => p.id.toLowerCase() === targetId);
      if (found) {
        append('accent', `Opening case-study sheet for ${found.id}...`);
        onClose();
        onOpenStudy(found);
      } else {
        append('out', `Study "${targetId}" not found. Try "models" to list available IDs.`);
      }
      return;
    }

    if (cmd.startsWith('goto ')) {
      const target = cmd.replace('goto ', '').trim();
      const idx = STATIONS.findIndex((s) => s.id === target || s.index === target);
      if (idx >= 0) {
        append('accent', `Navigating to ${STATIONS[idx].index} // ${STATIONS[idx].label}...`);
        onClose();
        onNavigateStation(idx);
      } else {
        append('out', 'Unknown station. Valid targets: hero, works, about, contact.');
      }
      return;
    }

    if (cmd === 'fps') {
      onToggleFps();
      append('accent', 'Toggled FPS telemetry HUD.');
      return;
    }

    if (cmd === 'wireframe') {
      onToggleWireframe();
      append('accent', 'Toggled 3D Hero wireframe density.');
      return;
    }

    append('out', `Unknown command "${cmd}". Type "help" for available commands.`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="terminal-window"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Data Science CLI terminal"
          className="fixed inset-0 z-[75] flex items-end justify-center p-3 sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040508]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#5eead4]/35 bg-[#090b10] shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0e1016] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#5eead4] uppercase">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AD/DS_TERMINAL // READ-ONLY NAVIGATION CLI</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#a1a8b8] hover:border-[#ff5a36]/50 hover:text-[#ff5a36]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Quick Chips */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/8 bg-[#0b0d13] px-4 py-2.5">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => runCommand(chip)}
                  className="rounded-md border border-white/12 bg-[#151822] px-2 py-0.5 font-mono text-[10px] text-[#a1a8b8] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4]"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Output Log */}
            <div className="station-scroll h-56 space-y-1.5 overflow-y-auto px-4 py-3 font-mono text-xs">
              {lines.map((line) => (
                <p
                  key={line.id}
                  className={
                    line.kind === 'cmd'
                      ? 'text-[#f4f5f7]'
                      : line.kind === 'accent'
                        ? 'text-[#5eead4]'
                        : 'text-[#a1a8b8]'
                  }
                >
                  {line.text}
                </p>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-[#0e1016] px-4 py-3"
            >
              <span className="font-mono text-xs text-[#ff5a36]">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type command (e.g., models, about, help)..."
                aria-label="Terminal command input"
                className="w-full bg-transparent font-mono text-xs text-[#f4f5f7] placeholder:text-[#6c7486] focus:outline-none"
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
