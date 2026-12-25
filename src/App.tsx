import { useEffect, useRef, useState } from 'react';
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHeroCanvas } from './webgl/heroCanvas';
import { initSpecsCanvas } from './webgl/specsCanvas';
import type { SpecsDimensions } from './webgl/specsCanvas';

gsap.registerPlugin(ScrollTrigger);

type FinishId = 'sage' | 'basalt' | 'glacier';
type SizeLabel = '750 ml' | '950 ml' | '1.2 L';

interface BagItem {
  finish: FinishId;
  size: SizeLabel;
  price: number;
  qty: number;
}

const BAG_STORAGE_KEY = 'mia_steel_bag_v1';
const FREE_SHIPPING_THRESHOLD = 60;
const FLAT_SHIPPING_FEE = 6;

const FINISH_META: Record<
  FinishId,
  { name: string; dot: string; coat: string }
> = {
  sage: { name: 'Alpine Sage', dot: '#48634B', coat: 'Matte Powder Coat' },
  basalt: { name: 'Basalt Black', dot: '#222624', coat: 'Anodized Matte Coat' },
  glacier: {
    name: 'Glacier Silver',
    dot: '#B4BDB8',
    coat: 'Satin Brushed Steel',
  },
};

const SIZE_OPTIONS: {
  size: SizeLabel;
  price: number;
  scale: number;
  weight: string;
  diameterMm: number;
  heightMm: number;
}[] = [
  {
    size: '750 ml',
    price: 42,
    scale: 0.94,
    weight: '440 g',
    diameterMm: 82,
    heightMm: 254,
  },
  {
    size: '950 ml',
    price: 48,
    scale: 1.0,
    weight: '520 g',
    diameterMm: 88,
    heightMm: 278,
  },
  {
    size: '1.2 L',
    price: 54,
    scale: 1.06,
    weight: '610 g',
    diameterMm: 94,
    heightMm: 302,
  },
];

const SHOWCASE_STAGES = [
  {
    src: 'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-showcase-studio.webp',
    alt: 'MIA STEEL Flask standing on honed dark basalt slate in an architectural studio',
    title: 'Alpine Sage Matte',
    sub: 'Powder-coated 18/8 stainless steel',
  },
  {
    src: 'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-showcase-river.webp',
    alt: 'MIA STEEL Flask on a sunlit cedar picnic table beside a clear mountain river',
    title: 'Made for the Outside',
    sub: 'Zero condensation from morning trails to sunny riverbanks',
  },
  {
    src: 'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-showcase-trail.webp',
    alt: 'MIA STEEL Flask resting on a sunlit granite boulder overlooking golden alpine meadows',
    title: 'Machined Steel Collar',
    sub: 'Leakproof chug lid built to take a knock',
  },
  {
    src: 'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-showcase-lake.webp',
    alt: 'MIA STEEL Flask on a stone lakeside dock at dusk overlooking calm alpine water',
    title: 'All-Day Carry',
    sub: 'Built to go from sunny ridge hikes to quiet evening camp',
  },
];

// Dwell target times (out of 3.5s timeline) matching the ScrollTrigger wipe cadence
const STAGE_TARGET_PROGRESS = [0, 1.18 / 3.5, 2.22 / 3.5, 3.35 / 3.5];

function loadSavedBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const valid: BagItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const item = entry as Partial<BagItem>;
      if (
        typeof item.finish !== 'string' ||
        !(item.finish in FINISH_META) ||
        typeof item.size !== 'string' ||
        typeof item.qty !== 'number' ||
        !Number.isInteger(item.qty) ||
        item.qty <= 0
      ) {
        continue;
      }
      const sizeOpt = SIZE_OPTIONS.find((opt) => opt.size === item.size);
      if (!sizeOpt) continue;
      valid.push({
        finish: item.finish as FinishId,
        size: sizeOpt.size,
        price: sizeOpt.price,
        qty: Math.min(item.qty, 99),
      });
    }
    return valid;
  } catch {
    return [];
  }
}

function MiaSteelEtchMark() {
  return (
    <div className="flask-brand-etch" aria-hidden="true">
      <svg
        className="flask-brand-etch-svg"
        viewBox="0 0 28 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 16V3L9.5 12L14 5L18.5 12L26 3V16"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flask-brand-etch-text">MIA STEEL</span>
    </div>
  );
}

export default function App() {
  // Always open in light mode regardless of browser dark-mode preference
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [headerScrolled, setHeaderScrolled] = useState<boolean>(false);
  const [finish, setFinish] = useState<FinishId>('sage');
  const [size, setSize] = useState<SizeLabel>('950 ml');
  const [activeStage, setActiveStage] = useState<number>(0);
  const [captionBlur, setCaptionBlur] = useState<boolean>(false);
  const [splitPct, setSplitPct] = useState<number>(50);
  const [splitAnimate, setSplitAnimate] = useState<boolean>(false);
  const [bag, setBag] = useState<BagItem[]>(() => loadSavedBag());
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [checkedOut, setCheckedOut] = useState<boolean>(false);
  const [orderRef, setOrderRef] = useState<string>('');

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const specsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const heroFrameRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const contactShadowRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);
  const bentoGridRef = useRef<HTMLDivElement | null>(null);
  const compWrapRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const bagTriggerRef = useRef<HTMLButtonElement | null>(null);

  const dimsRef = useRef<SpecsDimensions>({ diameterMm: 88, heightMm: 278 });
  const lenisRef = useRef<InstanceType<typeof Lenis> | null>(null);
  const showcaseTriggerRef = useRef<ScrollTrigger | null>(null);
  const prefersReducedRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const stageIdxRef = useRef<number>(0);
  const stageTimerRef = useRef<number | null>(null);
  const checkoutTimerRef = useRef<number | null>(null);
  const wasDrawerOpenRef = useRef<boolean>(false);

  const activeSizeOption =
    SIZE_OPTIONS.find((opt) => opt.size === size) ?? SIZE_OPTIONS[1];
  const price = activeSizeOption.price;
  const activeScale = activeSizeOption.scale;

  useEffect(() => {
    dimsRef.current = {
      diameterMm: activeSizeOption.diameterMm,
      heightMm: activeSizeOption.heightMm,
    };
  }, [activeSizeOption.diameterMm, activeSizeOption.heightMm]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [bag]);

  useEffect(() => {
    const onScroll = () => {
      setHeaderScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    prefersReducedRef.current = prefersReduced;

    const cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);
    const cleanupSpecsGl = initSpecsCanvas(specsCanvasRef.current, dimsRef);

    let lenis: InstanceType<typeof Lenis> | null = null;
    let lenisTicker: ((time: number) => void) | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      lenisTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    let targetRotX = 0;
    let targetRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let velX = 0;
    let velY = 0;
    let tiltTicker: (() => void) | null = null;

    const heroStage = heroStageRef.current;
    const onHeroMove = (e: PointerEvent) => {
      if (!heroStage) return;
      const rect = heroStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 13;
      targetRotX = -ny * 9;
    };
    const onHeroLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    if (heroStage && tiltWrapRef.current && !prefersReduced) {
      heroStage.addEventListener('pointermove', onHeroMove);
      heroStage.addEventListener('pointerleave', onHeroLeave);
      tiltTicker = () => {
        const ax = (targetRotX - curRotX) * 0.08;
        const ay = (targetRotY - curRotY) * 0.08;
        velX = (velX + ax) * 0.82;
        velY = (velY + ay) * 0.82;
        curRotX += velX;
        curRotY += velY;
        if (tiltWrapRef.current) {
          tiltWrapRef.current.style.transform = `rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
        }
        if (heroFrameRef.current) {
          const sheenPct = 38 + curRotY * 2.1;
          heroFrameRef.current.style.setProperty(
            '--sheen-x',
            `${sheenPct.toFixed(1)}%`
          );
        }
        if (contactShadowRef.current) {
          contactShadowRef.current.style.transform = `translateX(${(-curRotY * 0.55).toFixed(1)}px) scale(${1 - Math.abs(curRotX) * 0.008})`;
        }
        if (shadowRef.current) {
          shadowRef.current.style.transform = `translateX(${(-curRotY * 1.4).toFixed(1)}px) scale(${1 - Math.abs(curRotX) * 0.01})`;
        }
      };
      gsap.ticker.add(tiltTicker);
    }

    const gsapCtx = gsap.context(() => {
      if (prefersReduced) return;

      const frames = frameRefs.current.filter(
        (el): el is HTMLElement => el !== null
      );
      if (showcaseRef.current && frames.length === 4) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: 'top top',
            end: '+=280%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self: { progress: number }) => {
              const t = self.progress * 3.5;
              let nextIdx = 0;
              if (t >= 3.07) nextIdx = 3;
              else if (t >= 2.02) nextIdx = 2;
              else if (t >= 0.97) nextIdx = 1;

              if (nextIdx !== stageIdxRef.current) {
                stageIdxRef.current = nextIdx;
                setCaptionBlur(true);
                if (stageTimerRef.current !== null) {
                  window.clearTimeout(stageTimerRef.current);
                }
                stageTimerRef.current = window.setTimeout(() => {
                  stageTimerRef.current = null;
                  setActiveStage(nextIdx);
                  setCaptionBlur(false);
                }, 100);
              }
            },
          },
        });

        showcaseTriggerRef.current = tl.scrollTrigger ?? null;

        const wipeStarts = [0.25, 1.3, 2.35];
        frames.forEach((frame, i) => {
          if (i === 0) return;
          tl.fromTo(
            frame,
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0 0 0 0%)', ease: 'none', duration: 0.8 },
            wipeStarts[i - 1]
          );
        });
        tl.set({}, {}, 3.5);
      }

      if (bentoGridRef.current) {
        gsap.from('.reveal-tile', {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: bentoGridRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
        stageTimerRef.current = null;
      }
      if (checkoutTimerRef.current !== null) {
        window.clearTimeout(checkoutTimerRef.current);
        checkoutTimerRef.current = null;
      }
      showcaseTriggerRef.current = null;
      lenisRef.current = null;
      cleanupHeroGl();
      cleanupSpecsGl();
      gsapCtx.revert();
      if (tiltTicker) gsap.ticker.remove(tiltTicker);
      if (lenisTicker) gsap.ticker.remove(lenisTicker);
      lenis?.destroy();
      heroStage?.removeEventListener('pointermove', onHeroMove);
      heroStage?.removeEventListener('pointerleave', onHeroLeave);
    };
  }, []);

  // Lock page scroll, manage inert state, and restore focus when drawer toggles
  useEffect(() => {
    const drawerEl = drawerRef.current;
    if (drawerEl) {
      if (drawerOpen) {
        drawerEl.removeAttribute('inert');
      } else {
        drawerEl.setAttribute('inert', '');
      }
    }

    if (drawerOpen) {
      document.body.classList.add('is-drawer-open');
      lenisRef.current?.stop();
      wasDrawerOpenRef.current = true;
      window.requestAnimationFrame(() => {
        drawerCloseRef.current?.focus();
      });
    } else {
      document.body.classList.remove('is-drawer-open');
      lenisRef.current?.start();
      if (wasDrawerOpenRef.current) {
        wasDrawerOpenRef.current = false;
        bagTriggerRef.current?.focus();
      }
    }

    return () => {
      document.body.classList.remove('is-drawer-open');
      lenisRef.current?.start();
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const scrollToSection = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({
        behavior: prefersReducedRef.current ? 'auto' : 'smooth',
      });
    }
  };

  const selectStage = (idx: number) => {
    const clampedIdx = Math.max(0, Math.min(SHOWCASE_STAGES.length - 1, idx));
    const st = showcaseTriggerRef.current;

    if (st && !prefersReducedRef.current) {
      const targetProgress = STAGE_TARGET_PROGRESS[clampedIdx] ?? 0;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.7 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
      return;
    }

    stageIdxRef.current = clampedIdx;
    setCaptionBlur(true);
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
    }
    stageTimerRef.current = window.setTimeout(() => {
      stageTimerRef.current = null;
      setActiveStage(clampedIdx);
      setCaptionBlur(false);
    }, 110);
    frameRefs.current.forEach((frame, i) => {
      if (!frame) return;
      frame.style.clipPath =
        i <= clampedIdx ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)';
    });
  };

  const updateSplit = (pct: number, animate: boolean) => {
    const clamped = Math.max(0, Math.min(100, pct));
    setSplitAnimate(animate);
    setSplitPct(clamped);
  };

  const handleCompPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    isDraggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handleCompPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handleCompPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Safe cleanup
      }
    }
  };

  const handleCompKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        e.preventDefault();
        updateSplit(splitPct - 8, true);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        e.preventDefault();
        updateSplit(splitPct + 8, true);
        break;
      case 'Home':
        e.preventDefault();
        updateSplit(0, true);
        break;
      case 'End':
        e.preventDefault();
        updateSplit(100, true);
        break;
      default:
        break;
    }
  };

  const cancelPendingCheckout = () => {
    if (checkoutTimerRef.current !== null) {
      window.clearTimeout(checkoutTimerRef.current);
      checkoutTimerRef.current = null;
      setCheckedOut(false);
      setOrderRef('');
    }
  };

  const addToBag = () => {
    cancelPendingCheckout();
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) => item.finish === finish && item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(next[idx].qty + 1, 99) };
        return next;
      }
      return [
        ...prev,
        {
          finish,
          size,
          price,
          qty: 1,
        },
      ];
    });
    setDrawerOpen(true);
  };

  const updateBagQty = (idx: number, delta: number) => {
    cancelPendingCheckout();
    setBag((prev) => {
      const item = prev[idx];
      if (!item) return prev;
      const next = [...prev];
      const updatedQty = item.qty + delta;
      if (updatedQty <= 0) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...item, qty: Math.min(updatedQty, 99) };
      }
      return next;
    });
  };

  const handleCheckout = () => {
    if (checkedOut || bag.length === 0) return;
    if (checkoutTimerRef.current !== null) {
      window.clearTimeout(checkoutTimerRef.current);
    }
    const refCode = `MS-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(refCode);
    setCheckedOut(true);
    checkoutTimerRef.current = window.setTimeout(() => {
      checkoutTimerRef.current = null;
      setBag([]);
      setCheckedOut(false);
      setOrderRef('');
      setDrawerOpen(false);
    }, 1800);
  };

  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingCost =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0
      ? 0
      : FLAT_SHIPPING_FEE;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const orderTotal = subtotal + shippingCost;

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <header
        className={`site-header${headerScrolled ? ' is-scrolled' : ''}`}
        id="site-header"
      >
        <div className="container header-inner">
          <a
            href="#hero"
            className="brand-lockup"
            aria-label="MIA STEEL Home"
            onClick={(e) => scrollToSection(e, 'hero')}
          >
            <svg
              className="brand-mark"
              width="22"
              height="15"
              viewBox="0 0 28 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 16V3L9.5 12L14 5L18.5 12L26 3V16"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="brand-wordmark">MIA STEEL</span>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a
              href="#showcase"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'showcase')}
            >
              Showcase
            </a>
            <a
              href="#craft"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'craft')}
            >
              Specs
            </a>
            <button
              type="button"
              className="icon-btn theme-toggle"
              id="theme-toggle"
              aria-label="Toggle color theme"
              title="Switch light or dark theme"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              <svg
                id="theme-icon-sun"
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="128" cy="128" r="56" stroke="currentColor" strokeWidth="18" />
                <line x1="128" y1="24" x2="128" y2="44" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="128" y1="212" x2="128" y2="232" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="24" y1="128" x2="44" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="212" y1="128" x2="232" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="54" x2="68" y2="68" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="188" x2="202" y2="202" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="202" x2="68" y2="188" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="68" x2="202" y2="54" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              </svg>
              <svg
                id="theme-icon-moon"
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.11 96.11 0 0 1 96 64a96.78 96.78 0 0 1 1.82-18.69A96.04 96.04 0 1 0 210.69 158.18Z"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              ref={bagTriggerRef}
              type="button"
              className="icon-btn bag-trigger"
              id="bag-trigger"
              aria-label="Open order bag"
              aria-expanded={drawerOpen}
              aria-controls="bag-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="32"
                  y="72"
                  width="192"
                  height="144"
                  rx="16"
                  stroke="currentColor"
                  strokeWidth="18"
                />
                <path
                  d="M88 72V64a40 40 0 0 1 80 0v8"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </svg>
              <span className="bag-count" id="bag-count">
                {totalQty}
              </span>
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* SECTION 1: Asymmetric Split Hero */}
        <section id="hero" className="hero">
          <canvas
            ref={heroCanvasRef}
            id="hero-gl-canvas"
            className="hero-canvas"
            aria-hidden="true"
          />

          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-dot" aria-hidden="true" />
                <span>18/8 Vacuum Steel · {size} Series</span>
              </div>

              <h1 className="hero-title">Built for altitude.</h1>
              <p className="hero-sub">
                Precision double-wall insulated bottle engineered by MIA STEEL
                for alpine ridge hikes and daily commutes—zero condensation,
                machined leakproof collar, and tactile grip.
              </p>

              <div className="hero-actions">
                <a
                  href="#order"
                  className="btn btn-primary magnetic-btn"
                  onClick={(e) => scrollToSection(e, 'order')}
                >
                  Shop Flask — ${price}
                </a>
                <a
                  href="#showcase"
                  className="btn btn-ghost"
                  onClick={(e) => scrollToSection(e, 'showcase')}
                >
                  Explore
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 256 256"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="64"
                      y1="64"
                      x2="192"
                      y2="192"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="88 192 192 192 192 88"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="hero-spec-rail" aria-label="Key specifications">
                <div className="hero-spec-item">
                  <span className="hero-spec-val">24h</span>
                  <span className="hero-spec-key">Ice cold</span>
                </div>
                <div className="hero-spec-item">
                  <span className="hero-spec-val">12h</span>
                  <span className="hero-spec-key">Piping hot</span>
                </div>
                <div className="hero-spec-item">
                  <span className="hero-spec-val">18/8</span>
                  <span className="hero-spec-key">BPA-free steel</span>
                </div>
                <div className="hero-spec-item">
                  <span className="hero-spec-val">Lifetime</span>
                  <span className="hero-spec-key">Warranty</span>
                </div>
              </div>
            </div>

            <div className="hero-stage" ref={heroStageRef} id="hero-stage">
              <div className="hero-stage-halo" aria-hidden="true" />

              <div
                className="flask-tilt-wrap"
                ref={tiltWrapRef}
                id="flask-tilt-wrap"
              >
                <div
                  ref={heroFrameRef}
                  className="flask-media-frame"
                  data-finish={finish}
                  style={{ '--sheen-x': '38%' } as CSSProperties}
                >
                  <img
                    src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-cutout.webp"
                    alt={`MIA STEEL Flask ${size} in ${FINISH_META[finish].name} powder coat with black chug lid`}
                    className="flask-hero-img"
                    id="hero-flask-img"
                    width={519}
                    height={940}
                    decoding="async"
                  />
                  <div className="flask-sheen" aria-hidden="true" />
                  <MiaSteelEtchMark />
                </div>
              </div>

              <div className="flask-shadow-group" aria-hidden="true">
                <div className="flask-contact-shadow" ref={contactShadowRef} />
                <div className="flask-shadow" ref={shadowRef} />
              </div>

              <div
                className="hero-swatches"
                role="radiogroup"
                aria-label="Select flask finish"
              >
                {(Object.keys(FINISH_META) as FinishId[]).map((key) => {
                  const meta = FINISH_META[key];
                  const isActive = finish === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      className={`swatch-btn${isActive ? ' is-active' : ''}`}
                      data-finish={key}
                      aria-checked={isActive}
                      aria-label={`${meta.name} finish`}
                      onClick={() => setFinish(key)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ background: meta.dot }}
                      />
                      <span className="swatch-label">{meta.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="hero-finish-caption">
                {FINISH_META[finish].name} · {FINISH_META[finish].coat} · {size}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: Pinned 4-Angle Environmental Showcase */}
        <section id="showcase" ref={showcaseRef} className="showcase-pin">
          <div className="showcase-viewport" id="showcase-viewport">
            <div className="showcase-frames" id="showcase-frames">
              {SHOWCASE_STAGES.map((stage, i) => (
                <figure
                  key={stage.src}
                  ref={(el: HTMLElement | null) => {
                    frameRefs.current[i] = el;
                  }}
                  className={`showcase-frame${i === 0 ? ' is-active' : ''}`}
                  data-index={i}
                >
                  <img
                    src={stage.src}
                    alt={stage.alt}
                    className="showcase-img"
                  />
                </figure>
              ))}
            </div>

            <div className="showcase-hud">
              <div
                className={`showcase-caption${captionBlur ? ' is-blurring' : ''}`}
                id="showcase-caption"
              >
                <h2 className="caption-title" id="caption-title">
                  {SHOWCASE_STAGES[activeStage].title}
                </h2>
                <p className="caption-sub" id="caption-sub">
                  {SHOWCASE_STAGES[activeStage].sub}
                </p>
              </div>

              <div
                className="showcase-dots"
                role="tablist"
                aria-label="Showcase angles"
              >
                {SHOWCASE_STAGES.map((stage, i) => (
                  <button
                    key={stage.title}
                    type="button"
                    role="tab"
                    aria-selected={activeStage === i}
                    className={`stage-dot${activeStage === i ? ' is-active' : ''}`}
                    aria-label={`Angle ${i + 1}: ${stage.title}`}
                    onClick={() => selectStage(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Interactive Thermal Comparison Slider */}
        <section id="thermal" className="thermal-section">
          <div className="container thermal-grid">
            <div
              className="comparison-wrap"
              ref={compWrapRef}
              id="comparison-wrap"
              onPointerDown={handleCompPointerDown}
              onPointerMove={handleCompPointerMove}
              onPointerUp={handleCompPointerUp}
              onPointerCancel={handleCompPointerUp}
              onLostPointerCapture={handleCompPointerUp}
            >
              <span
                className={`comparison-badge comparison-badge-left${
                  splitPct < 18 ? ' is-dimmed' : ''
                }`}
                aria-hidden="true"
              >
                24h Cold · 4°C
              </span>
              <span
                className={`comparison-badge comparison-badge-right${
                  splitPct > 82 ? ' is-dimmed' : ''
                }`}
                aria-hidden="true"
              >
                12h Hot · 85°C
              </span>

              <div className="comparison-layer comparison-hot">
                <img
                  src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-thermal-hot.webp"
                  alt="MIA STEEL Flask in warm alpine sunrise light"
                  className="comparison-img"
                />
              </div>

              <div
                className="comparison-layer comparison-cold"
                id="comparison-cold"
                style={{
                  clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                  transition: splitAnimate
                    ? 'clip-path 380ms var(--ease-out)'
                    : 'none',
                }}
              >
                <img
                  src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-thermal-cold.webp"
                  alt="MIA STEEL Flask dry on frost-covered alpine ledge in sub-zero air"
                  className="comparison-img"
                />
              </div>

              <div
                className={`comparison-handle${
                  splitPct <= 2 || splitPct >= 98 ? ' is-edge' : ''
                }`}
                id="comparison-handle"
                role="slider"
                tabIndex={0}
                aria-label="Compare cold and hot insulation"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(splitPct)}
                style={{
                  left: `clamp(22px, ${splitPct}%, calc(100% - 22px))`,
                  transition: splitAnimate
                    ? 'left 380ms var(--ease-out)'
                    : 'none',
                }}
                onKeyDown={handleCompKeyDown}
              >
                <div className="handle-line" />
                <div className="handle-knob">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 256 256"
                    fill="none"
                    aria-hidden="true"
                  >
                    <polyline
                      points="176 144 208 176 176 208"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="48"
                      y1="176"
                      x2="208"
                      y2="176"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="80 112 48 80 80 48"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="208"
                      y1="80"
                      x2="48"
                      y2="80"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="thermal-copy">
              <h2 className="section-title">Icy cold or piping hot.</h2>
              <p className="section-sub">
                Thick double-wall steel keeps water icy for 24 hours and morning
                coffee steaming for 12, while the outside stays completely dry.
              </p>

              <div
                className="segmented-control"
                role="tablist"
                aria-label="Thermal performance"
              >
                <button
                  type="button"
                  role="tab"
                  className={`seg-btn${splitPct >= 98 ? ' is-active' : ''}`}
                  aria-selected={splitPct >= 98}
                  onClick={() => updateSplit(100, true)}
                >
                  24h Cold
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`seg-btn${splitPct <= 2 ? ' is-active' : ''}`}
                  aria-selected={splitPct <= 2}
                  onClick={() => updateSplit(0, true)}
                >
                  12h Hot
                </button>
              </div>

              <div className="thermal-metrics">
                <div className="metric-item">
                  <span className="metric-value">4°C</span>
                  <span className="metric-label">Cold retention</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">85°C</span>
                  <span className="metric-label">Heat retention</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Asymmetric 3-Tile Editorial Bento */}
        <section id="craft" className="bento-section">
          <div className="container">
            <div className="section-header-stack">
              <h2 className="section-title">Engineered to endure.</h2>
            </div>

            <div className="bento-grid" ref={bentoGridRef}>
              <article className="bento-tile bento-tall reveal-tile">
                <img
                  src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-bento-lid.webp"
                  alt="Close-up of threaded black chug cap and brushed steel neck"
                  className="bento-img"
                />
                <div className="bento-footer">
                  <h3 className="bento-title">Leakproof Chug Lid</h3>
                  <p className="bento-sub">
                    Dual-threaded seal with integrated carry loop
                  </p>
                </div>
              </article>

              <article className="bento-tile bento-top reveal-tile">
                <img
                  src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-bento-sunny.webp"
                  alt="Matte olive-sage green powder coat resting on sunlit trail timber"
                  className="bento-img"
                />
                <div className="bento-footer">
                  <h3 className="bento-title">Powder Coat</h3>
                  <p className="bento-sub">
                    Tactile matte grip that never slips wet
                  </p>
                </div>
              </article>

              <article className="bento-tile bento-bottom reveal-tile">
                <canvas
                  ref={specsCanvasRef}
                  id="specs-gl-canvas"
                  className="specs-canvas"
                  aria-hidden="true"
                />
                <div className="bento-footer bento-footer-specs">
                  <div>
                    <h3 className="bento-title">{activeSizeOption.size}</h3>
                    <p className="bento-sub">
                      {activeSizeOption.weight} empty weight
                    </p>
                  </div>
                  <span className="spec-badge">18/8 Steel</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 5: Interactive Finish & Size Configurator + Order */}
        <section id="order" className="order-section">
          <div className="container order-grid">
            <div className="order-preview" id="order-preview">
              <div className="order-plinth-ring" aria-hidden="true" />
              <div className="order-plinth" aria-hidden="true" />
              <div
                className="flask-media-frame is-order"
                data-finish={finish}
                style={{ transform: `scale(${activeScale})` }}
              >
                <img
                  src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-order-cutout.webp"
                  alt={`Configured MIA STEEL Flask ${size} in ${FINISH_META[finish].name}`}
                  className="order-flask-img"
                  id="order-flask-img"
                  width={519}
                  height={940}
                  decoding="async"
                />
                <div className="flask-sheen" aria-hidden="true" />
                <MiaSteelEtchMark />
              </div>
            </div>

            <div className="order-panel">
              <h2 className="section-title">MIA STEEL Flask</h2>
              <p className="order-price" id="order-price">
                ${price}
              </p>
              <div className="order-stock-line">
                <span className="order-stock-dot" aria-hidden="true" />
                <span>In stock · Ships in 24 hrs · Free shipping over $60</span>
              </div>

              <div className="config-group">
                <span className="config-label">
                  Finish — {FINISH_META[finish].name}
                </span>
                <div className="option-row" id="order-finish-row">
                  {(Object.keys(FINISH_META) as FinishId[]).map((key) => {
                    const meta = FINISH_META[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`pill-option${
                          finish === key ? ' is-active' : ''
                        }`}
                        aria-pressed={finish === key}
                        onClick={() => setFinish(key)}
                      >
                        <span
                          className="dot"
                          style={{ background: meta.dot }}
                        />
                        {meta.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="config-group">
                <span className="config-label">Capacity</span>
                <div className="option-row" id="order-size-row">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.size}
                      type="button"
                      className={`pill-option${
                        size === opt.size ? ' is-active' : ''
                      }`}
                      aria-pressed={size === opt.size}
                      onClick={() => setSize(opt.size)}
                    >
                      {opt.size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="spec-list">
                <div className="spec-row">
                  <span className="spec-key">Dimensions</span>
                  <span className="spec-val">
                    {activeSizeOption.heightMm} × Ø{activeSizeOption.diameterMm}{' '}
                    mm
                  </span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Empty weight</span>
                  <span className="spec-val">{activeSizeOption.weight}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Insulation</span>
                  <span className="spec-val">24h cold, 12h hot</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Warranty</span>
                  <span className="spec-val">Lifetime replacement</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full magnetic-btn"
                id="add-to-bag-btn"
                onClick={addToBag}
              >
                <span className="btn-label" id="add-to-bag-label">
                  Add to Bag — ${price}
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand">MIA STEEL</span>
          <span className="footer-tag">Built for altitude.</span>
          <span className="footer-copy">© 2026 MIA STEEL</span>
        </div>
      </footer>

      {/* Slide-Over Order Bag Drawer */}
      <div
        className={`drawer-backdrop${drawerOpen ? ' is-open' : ''}`}
        id="drawer-backdrop"
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        ref={drawerRef}
        className={`bag-drawer${drawerOpen ? ' is-open' : ''}`}
        id="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header">
          <h2 id="drawer-title" className="drawer-title">
            Bag ({totalQty})
          </h2>
          <button
            ref={drawerCloseRef}
            type="button"
            className="icon-btn"
            id="drawer-close"
            aria-label="Close bag"
            onClick={() => setDrawerOpen(false)}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 256 256"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="200"
                y1="56"
                x2="56"
                y2="200"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <line
                x1="200"
                y1="200"
                x2="56"
                y2="56"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="drawer-body" id="drawer-body">
          <div className="drawer-empty" id="drawer-empty" hidden={bag.length > 0}>
            <p>Your bag is empty.</p>
            <a
              href="#order"
              className="btn btn-primary btn-sm"
              id="drawer-empty-cta"
              onClick={(e) => {
                setDrawerOpen(false);
                scrollToSection(e, 'order');
              }}
            >
              Select Flask
            </a>
          </div>

          <div className="drawer-items" id="drawer-items" hidden={bag.length === 0}>
            {bag.map((item, idx) => (
              <div key={`${item.finish}-${item.size}`} className="bag-item">
                <div className="bag-item-thumb-wrap">
                  <div
                    className="flask-media-frame is-thumb"
                    data-finish={item.finish}
                  >
                    <img
                      src="https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-order-cutout.webp"
                      alt={`MIA STEEL Flask in ${FINISH_META[item.finish].name}`}
                      className="bag-item-thumb-img"
                    />
                    <MiaSteelEtchMark />
                  </div>
                </div>
                <div className="bag-item-info">
                  <div className="bag-item-name">MIA STEEL Flask</div>
                  <div className="bag-item-meta">
                    {FINISH_META[item.finish].name} · {item.size} — $
                    {item.price}
                  </div>
                  <div className="bag-qty-row">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => updateBagQty(idx, -1)}
                    >
                      −
                    </button>
                    <span className="bag-qty">{item.qty}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => updateBagQty(idx, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="drawer-footer" id="drawer-footer" hidden={bag.length === 0}>
          <div className="drawer-shipping-bar">
            {remainingForFreeShipping > 0
              ? `Add $${remainingForFreeShipping} more for complimentary shipping`
              : 'Complimentary express shipping unlocked'}
          </div>
          <div className="drawer-summary-row">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div className="drawer-summary-row">
            <span>Shipping</span>
            <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
          </div>
          <div className="drawer-total-row">
            <span>Total</span>
            <span className="drawer-total" id="drawer-total">
              ${orderTotal}
            </span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full"
            id="checkout-btn"
            disabled={checkedOut}
            onClick={handleCheckout}
          >
            {checkedOut ? 'Order Confirmed' : 'Place Order'}
          </button>
          {checkedOut && orderRef && (
            <p className="drawer-confirm-ref">Confirmation #{orderRef}</p>
          )}
        </div>
      </aside>
    </>
  );
}
