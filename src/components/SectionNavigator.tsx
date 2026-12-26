import { useEffect, useState } from 'react';

interface ChapterItem {
  id: string;
  num: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'hero', num: '00', label: 'Hero' },
  { id: 'winner', num: '★', label: 'APEX-PURE' },
  { id: 'catalog', num: '01', label: 'Catalog' },
  { id: 'activewear', num: '02', label: 'Activewear' },
  { id: 'blankets', num: '03', label: 'Blankets' },
  { id: 'doors', num: '04', label: 'Doors' },
  { id: 'desktech', num: '05', label: 'Desk Tech' },
  { id: 'showcase', num: '06', label: 'Showcase' },
  { id: 'vault', num: '07', label: 'Vault & B2B' },
  { id: 'authenticity', num: '08', label: 'Verify' },
  { id: 'reviews', num: '09', label: 'Reviews' },
  { id: 'about', num: '10', label: 'About' },
];

interface SectionNavigatorProps {
  onJump: (sectionId: string) => void;
}

export function SectionNavigator({ onJump }: SectionNavigatorProps) {
  const [activeId, setActiveId] = useState<string>('hero');
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ width: `${progress.toFixed(1)}%` }}
        />
      </div>

      <nav className="chapter-rail" aria-label="Jump to section">
        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              className={`chapter-dot${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Jump to ${ch.label}`}
              onClick={() => onJump(ch.id)}
            >
              <span className="chapter-dot-tooltip">
                {ch.num} · {ch.label}
              </span>
              <span className="chapter-dot-pip" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
