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
import {
  FINISH_META,
  FLASK_CUTOUT_IMG,
  PRODUCTS,
  getSafePromo,
  syncActivePromos,
} from './data/products';
import type {
  BagItem,
  CategoryId,
  FinishId,
  Product,
  SavedOrder,
} from './data/products';
import {
  buildActivePromoRecord,
  loadMarketingConfig,
  saveMarketingConfig,
} from './data/marketing';
import type { MarketingConfig } from './data/marketing';
import { CatalogSection } from './components/CatalogSection';
import { WinningProductSection } from './components/WinningProductSection';
import { ActivewearShowcase } from './components/ActivewearShowcase';
import { BlanketsShowcase } from './components/BlanketsShowcase';
import { DoorsShowcase } from './components/DoorsShowcase';
import { DeskTechShowcase } from './components/DeskTechShowcase';
import { EnterpriseSection } from './components/EnterpriseSection';
import type { EnterpriseTab } from './components/EnterpriseSection';
import { SectionNavigator } from './components/SectionNavigator';
import { EditorialCursor } from './components/EditorialCursor';
import { SocialProofSection } from './components/SocialProofSection';
import { AboutSection } from './components/AboutSection';
import { AuthenticitySection } from './components/AuthenticitySection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { QuoteModal } from './components/QuoteModal';
import { CounterfeitModal } from './components/CounterfeitModal';
import { TrustCenterModal } from './components/TrustCenterModal';
import type { TrustTab } from './components/TrustCenterModal';
import { AccountModal } from './components/AccountModal';
import { AdminMarketingModal } from './components/AdminMarketingModal';
import { SiteFooter } from './components/SiteFooter';
import {
  computeCartDigest,
  sanitizeBagAgainstCatalog,
  timingSafeEqual,
} from './utils/security';
import flaskShowcaseStudioImg from './assets/images/flask-showcase-studio.webp';
import flaskShowcaseRiverImg from './assets/images/flask-showcase-river.webp';
import flaskShowcaseTrailImg from './assets/images/flask-showcase-trail.webp';
import flaskShowcaseLakeImg from './assets/images/flask-showcase-lake.webp';
import flaskCutoutImg from './assets/images/flask-cutout.webp';
import flaskThermalHotImg from './assets/images/flask-thermal-hot.webp';
import flaskThermalColdImg from './assets/images/flask-thermal-cold.webp';
import flaskBentoLidImg from './assets/images/flask-bento-lid.webp';
import flaskBentoSunnyImg from './assets/images/flask-bento-sunny.webp';

gsap.registerPlugin(ScrollTrigger);

type SizeLabel = '750 ml' | '950 ml' | '1.2 L';

const BAG_STORAGE_KEY = 'mia_steel_bag_v2';
const BAG_SEAL_KEY = 'mia_steel_bag_sha256_v2';
const ORDERS_STORAGE_KEY = 'mia_steel_orders_v1';
const SESSION_USER_KEY = 'mia_steel_session_v1';
const WISHLIST_STORAGE_KEY = 'mia_steel_wishlist_v1';
const SESSION_IDLE_TIMEOUT_MS = 30 * 60 * 1000;

const MARQUEE_ITEMS = [
  'MIA STEEL Learning Demo',
  `${PRODUCTS.length} Catalog Pieces Across 10 Lines`,
  '18/8 & 316L Target Material Specs',
  '30-Night Blanket Trial Policy',
  'Demo Visa & Mastercard Sandbox',
  'Admin-Only Discount Controls',
  'PBKDF2 Local Account Protection',
  'Educational Project · Not a Real Store',
];

const FLAGSHIP_FLASK =
  PRODUCTS.find((p) => p.id === 'alpine-vacuum-flask') ?? PRODUCTS[0];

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
    src: flaskShowcaseStudioImg,
    alt: 'MIA STEEL Flask standing on honed dark basalt slate in an architectural studio',
    title: 'Alpine Sage Matte',
    sub: 'Powder-coated 18/8 stainless steel',
  },
  {
    src: flaskShowcaseRiverImg,
    alt: 'MIA STEEL Flask on a sunlit cedar picnic table beside a clear mountain river',
    title: 'Made for the Outside',
    sub: 'Zero condensation from morning trails to sunny riverbanks',
  },
  {
    src: flaskShowcaseTrailImg,
    alt: 'MIA STEEL Flask resting on a sunlit granite boulder overlooking golden alpine meadows',
    title: 'Machined Steel Collar',
    sub: 'Leakproof chug lid built to take a knock',
  },
  {
    src: flaskShowcaseLakeImg,
    alt: 'MIA STEEL Flask on a stone lakeside dock at dusk overlooking calm alpine water',
    title: 'All-Day Carry',
    sub: 'Built to go from sunny ridge hikes to quiet evening camp',
  },
];

const STAGE_TARGET_PROGRESS = [0, 1.18 / 3.5, 2.22 / 3.5, 3.35 / 3.5];

function loadSavedBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sanitizeBagAgainstCatalog(parsed as BagItem[]);
  } catch {
    return [];
  }
}

function loadSavedOrders(): SavedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .slice(0, 25)
      .filter(
        (entry): entry is SavedOrder =>
          !!entry &&
          typeof entry === 'object' &&
          typeof entry.orderRef === 'string' &&
          /^MS-\d{4,6}$/.test(entry.orderRef) &&
          typeof entry.total === 'number' &&
          Number.isFinite(entry.total) &&
          entry.total >= 0 &&
          Array.isArray(entry.items)
      );
  } catch {
    return [];
  }
}

function loadSessionUser(): { name: string; email: string; joinedAt: string } | null {
  try {
    const raw = window.localStorage.getItem(SESSION_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<{
      name: string;
      email: string;
      joinedAt: string;
      lastActiveAt: number;
    }>;
    if (
      typeof parsed?.lastActiveAt === 'number' &&
      Date.now() - parsed.lastActiveAt > SESSION_IDLE_TIMEOUT_MS
    ) {
      window.localStorage.removeItem(SESSION_USER_KEY);
      return null;
    }
    if (
      typeof parsed?.name === 'string' &&
      typeof parsed?.email === 'string' &&
      typeof parsed?.joinedAt === 'string'
    ) {
      return {
        name: parsed.name,
        email: parsed.email,
        joinedAt: parsed.joinedAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function loadSavedWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string =>
        typeof id === 'string' && PRODUCTS.some((p) => p.id === id)
    );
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
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [showBanner, setShowBanner] = useState<boolean>(true);
  const [headerScrolled, setHeaderScrolled] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [finish, setFinish] = useState<FinishId>('sage');
  const [size, setSize] = useState<SizeLabel>('950 ml');
  const [activeStage, setActiveStage] = useState<number>(0);
  const [captionBlur, setCaptionBlur] = useState<boolean>(false);
  const [splitPct, setSplitPct] = useState<number>(50);
  const [splitAnimate, setSplitAnimate] = useState<boolean>(false);

  const [bag, setBag] = useState<BagItem[]>(() => loadSavedBag());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadSavedWishlist()
  );
  const [orders, setOrders] = useState<SavedOrder[]>(() => loadSavedOrders());
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    joinedAt: string;
  } | null>(() => loadSessionUser());
  const [marketingConfig, setMarketingConfig] = useState<MarketingConfig>(() => {
    const loaded = loadMarketingConfig();
    syncActivePromos(buildActivePromoRecord(loaded));
    return loaded;
  });
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [wishlistOpen, setWishlistOpen] = useState<boolean>(false);
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [trustOpen, setTrustOpen] = useState<boolean>(false);
  const [trustTab, setTrustTab] = useState<TrustTab>('security');
  const [accountOpen, setAccountOpen] = useState<boolean>(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewFinish, setQuickViewFinish] = useState<FinishId>('sage');
  const [quoteProduct, setQuoteProduct] = useState<Product | null>(null);
  const [enterpriseTab, setEnterpriseTab] = useState<EnterpriseTab>('vault');
  const [counterfeitOpen, setCounterfeitOpen] = useState<boolean>(false);
  const [counterfeitSerial, setCounterfeitSerial] = useState<string>('');
  const [undoRemovedItem, setUndoRemovedItem] = useState<BagItem | null>(null);
  const [heroProductCount, setHeroProductCount] = useState<number>(PRODUCTS.length);
  const [heroReviewCount, setHeroReviewCount] = useState<number>(10);
  const [toastMsg, setToastMsg] = useState<string>('');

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
  const toastTimerRef = useRef<number | null>(null);
  const wasDrawerOpenRef = useRef<boolean>(false);

  const activeSizeOption =
    SIZE_OPTIONS.find((opt) => opt.size === size) ?? SIZE_OPTIONS[1];
  const price = activeSizeOption.price;
  const activeScale = activeSizeOption.scale;

  const notify = (msg: string, withUndoItem: BagItem | null = null) => {
    setToastMsg(msg);
    setUndoRemovedItem(withUndoItem);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setToastMsg('');
      setUndoRemovedItem(null);
    }, withUndoItem ? 5000 : 3000);
  };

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
    let cancelled = false;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
    void computeCartDigest(bag).then((hash) => {
      if (cancelled || !hash) return;
      try {
        window.localStorage.setItem(BAG_SEAL_KEY, hash);
      } catch {
        // ignore storage errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, [bag]);

  useEffect(() => {
    let cancelled = false;
    try {
      const savedSeal = window.localStorage.getItem(BAG_SEAL_KEY);
      if (!savedSeal || bag.length === 0) return;
      void computeCartDigest(bag).then((currentHash) => {
        if (cancelled || !currentHash) return;
        if (!timingSafeEqual(currentHash, savedSeal)) {
          notify('Cart integrity verified — prices synchronized with official catalog.');
        }
      });
    } catch {
      // ignore storage errors
    }
    return () => {
      cancelled = true;
    };
    // Run once on initial boot to verify persisted cart seal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(
          SESSION_USER_KEY,
          JSON.stringify({ ...currentUser, lastActiveAt: Date.now() })
        );
      } else {
        window.localStorage.removeItem(SESSION_USER_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 900;
    const targetProducts = PRODUCTS.length;
    const targetCategories = 10;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setHeroProductCount(Math.max(1, Math.round(eased * targetProducts)));
      setHeroReviewCount(Math.max(1, Math.round(eased * targetCategories)));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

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

    const fxObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view');
            fxObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.fx-section').forEach((el) => {
      if (prefersReduced) {
        el.classList.add('is-in-view');
      } else {
        fxObserver.observe(el);
      }
    });

    return () => {
      fxObserver.disconnect();
      window.removeEventListener('load', handleLoad);
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
        stageTimerRef.current = null;
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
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

  const anyOverlayOpen =
    drawerOpen ||
    wishlistOpen ||
    checkoutOpen ||
    trustOpen ||
    accountOpen ||
    adminOpen ||
    counterfeitOpen ||
    quoteProduct !== null ||
    quickViewProduct !== null;

  useEffect(() => {
    const drawerEl = drawerRef.current;
    if (drawerEl) {
      if (drawerOpen) {
        drawerEl.removeAttribute('inert');
      } else {
        drawerEl.setAttribute('inert', '');
      }
    }

    if (anyOverlayOpen) {
      document.body.classList.add('is-drawer-open');
      lenisRef.current?.stop();
    } else {
      document.body.classList.remove('is-drawer-open');
      lenisRef.current?.start();
    }

    if (drawerOpen) {
      wasDrawerOpenRef.current = true;
      window.requestAnimationFrame(() => {
        drawerCloseRef.current?.focus();
      });
    } else if (wasDrawerOpenRef.current && !checkoutOpen) {
      wasDrawerOpenRef.current = false;
      bagTriggerRef.current?.focus();
    }

    return () => {
      document.body.classList.remove('is-drawer-open');
      lenisRef.current?.start();
    };
  }, [drawerOpen, checkoutOpen, anyOverlayOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' &&
        drawerOpen &&
        !wishlistOpen &&
        !checkoutOpen &&
        !trustOpen &&
        !accountOpen &&
        !adminOpen &&
        !counterfeitOpen &&
        quoteProduct === null &&
        quickViewProduct === null
      ) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [
    drawerOpen,
    wishlistOpen,
    checkoutOpen,
    trustOpen,
    accountOpen,
    adminOpen,
    counterfeitOpen,
    quoteProduct,
    quickViewProduct,
  ]);

  const scrollToId = (sectionId: string) => {
    let resolvedId = sectionId;
    if (sectionId === 'wholesale') {
      setEnterpriseTab('b2b');
      resolvedId = 'vault';
    } else if (sectionId === 'vip') {
      setEnterpriseTab('vip');
      resolvedId = 'vault';
    } else if (sectionId === 'vault') {
      setEnterpriseTab('vault');
    }
    const target = document.getElementById(resolvedId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({
        behavior: prefersReducedRef.current ? 'auto' : 'smooth',
      });
    }
  };

  const scrollToSection = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const resolvedId =
      sectionId === 'wholesale' || sectionId === 'vip' ? 'vault' : sectionId;
    const target = document.getElementById(resolvedId);
    if (!target) return;
    e.preventDefault();
    scrollToId(sectionId);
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
      // ignore synthetic events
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
        // safe cleanup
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

  const addProductToBag = (
    product: Product,
    selectedFinish: FinishId,
    variantIndex: number,
    qtyToAdd = 1,
    openDrawerAfter = true
  ) => {
    const variant = product.variants[variantIndex] ?? product.variants[0];
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.finish === selectedFinish &&
          item.size === variant.label
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          qty: Math.min(next[idx].qty + qtyToAdd, 99),
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          categoryLabel: product.categoryLabel,
          image: product.isFlaskCutout ? FLASK_CUTOUT_IMG : product.image,
          finish: selectedFinish,
          size: variant.label,
          price: variant.price,
          qty: qtyToAdd,
          isFlaskCutout: product.isFlaskCutout,
          isFreight: product.isFreight,
        },
      ];
    });
    notify(`Added ${product.name} (${variant.label}) to bag`);
    if (openDrawerAfter) {
      setDrawerOpen(true);
    }
  };

  const addConfiguredFlaskToBag = () => {
    const variantIndex = Math.max(
      0,
      FLAGSHIP_FLASK.variants.findIndex((v) => v.label === size)
    );
    addProductToBag(FLAGSHIP_FLASK, finish, variantIndex, 1, true);
  };

  const updateBagQty = (idx: number, delta: number) => {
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

  const removeBagItem = (idx: number) => {
    setBag((prev) => {
      const removed = prev[idx];
      if (removed) {
        notify(`Removed ${removed.name} from bag`, removed);
      }
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleUndoRemove = () => {
    if (!undoRemovedItem) return;
    const itemToRestore = undoRemovedItem;
    setBag((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === itemToRestore.productId &&
          i.finish === itemToRestore.finish &&
          i.size === itemToRestore.size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          qty: Math.min(next[idx].qty + itemToRestore.qty, 99),
        };
        return next;
      }
      return [itemToRestore, ...prev];
    });
    setUndoRemovedItem(null);
    setToastMsg('Item restored to bag.');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev];
      notify(exists ? 'Removed from saved list.' : 'Saved to your shortlist.');
      return next;
    });
  };

  const handleSaveMarketingConfig = (next: MarketingConfig) => {
    setMarketingConfig(next);
    saveMarketingConfig(next);
    syncActivePromos(buildActivePromoRecord(next));
    setShowBanner(next.bannerEnabled);
    if (appliedPromo && !buildActivePromoRecord(next)[appliedPromo]) {
      setAppliedPromo(null);
    }
  };

  const handleApplyPromo = (code: string | null) => {
    if (!code) {
      setAppliedPromo(null);
      return { ok: true, message: 'Promo code cleared.' };
    }
    const cleaned = code.trim().toUpperCase().slice(0, 16);
    const def = getSafePromo(cleaned);
    if (!def) {
      const sampleCodes = marketingConfig.promos
        .filter((p) => p.active)
        .slice(0, 3)
        .map((p) => p.code)
        .join(', ');
      return {
        ok: false,
        message: sampleCodes
          ? `Invalid or paused code. Active codes include ${sampleCodes}.`
          : 'No active promo codes right now.',
      };
    }
    setAppliedPromo(cleaned);
    notify(`Applied ${cleaned} — ${def.label}`);
    return { ok: true, message: `${cleaned} applied: ${def.label}.` };
  };

  const handleOpenQuickView = (product: Product, selectedFinish: FinishId) => {
    setQuickViewProduct(product);
    setQuickViewFinish(selectedFinish);
  };

  const handleOpenCounterfeit = (serial = '') => {
    setCounterfeitSerial(serial);
    setCounterfeitOpen(true);
  };

  const handleCompleteOrder = (order: SavedOrder) => {
    setOrders((prev) => [order, ...prev].slice(0, 25));
    setBag([]);
    setAppliedPromo(null);
    notify(`Preview order ${order.orderRef} saved locally.`);
  };

  const handleViewCategory = (category: CategoryId) => {
    setActiveCategory(category);
    scrollToId('catalog');
  };

  const handleOpenTrustCenter = (tab: TrustTab) => {
    setTrustTab(tab);
    setTrustOpen(true);
  };

  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <SectionNavigator onJump={scrollToId} />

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
              href="#catalog"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'catalog')}
            >
              Catalog
            </a>
            <a
              href="#activewear"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'activewear')}
            >
              Apparel
            </a>
            <a
              href="#desktech"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'desktech')}
            >
              Desk Tech
            </a>
            <a
              href="#authenticity"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'authenticity')}
            >
              Verify
            </a>
            <a
              href="#about"
              className="nav-link"
              onClick={(e) => scrollToSection(e, 'about')}
            >
              About
            </a>
            <button
              type="button"
              className="icon-btn bag-trigger"
              aria-label="Open saved wishlist"
              title="Saved wishlist"
              onClick={() => setWishlistOpen(true)}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M128 216S28 160 28 92a52 52 0 0 1 100-20 52 52 0 0 1 100 20c0 68-100 124-100 124Z"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinejoin="round"
                />
              </svg>
              {wishlistIds.length > 0 ? (
                <span className="bag-count">{wishlistIds.length}</span>
              ) : null}
            </button>
            <button
              type="button"
              className={`icon-btn${currentUser ? ' is-signed-in' : ''}`}
              aria-label={currentUser ? `Account: ${currentUser.name}` : 'Sign in or create account'}
              title={currentUser ? `Signed in as ${currentUser.name}` : 'Sign in'}
              onClick={() => setAccountOpen(true)}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="128" cy="92" r="40" stroke="currentColor" strokeWidth="18" />
                <path
                  d="M48 212c12-40 42-60 80-60s68 20 80 60"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </svg>
            </button>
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
              aria-label="Open shopping bag"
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
        {showBanner && marketingConfig.bannerEnabled ? (
          <div className="promo-banner" role="region" aria-label="Store notice">
            <span>
              {marketingConfig.bannerText}
              {marketingConfig.bannerCode ? (
                <>
                  {' '}
                  <span className="promo-banner-code">
                    {marketingConfig.bannerCode}
                  </span>
                </>
              ) : null}
              {marketingConfig.bannerSecondaryCode ? (
                <>
                  {' '}
                  or{' '}
                  <span className="promo-banner-code">
                    {marketingConfig.bannerSecondaryCode}
                  </span>
                </>
              ) : null}
            </span>
            <button
              type="button"
              className="promo-banner-close"
              aria-label="Dismiss announcement"
              onClick={() => setShowBanner(false)}
            >
              ×
            </button>
          </div>
        ) : null}
        {/* SECTION 1: Asymmetric Split Hero */}
        <section
          id="hero"
          className={`hero${
            showBanner && marketingConfig.bannerEnabled ? ' hero-has-banner' : ''
          }`}
        >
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
                <span>MIA STEEL · Apparel, Blankets &amp; Steel Goods</span>
              </div>

              <h1 className="hero-title">Engineered for life.</h1>
              <p className="hero-sub">
                Performance activewear, Australian-inspired wearable &amp;
                merino blankets, 18/8 vacuum drinkware, aluminum carry-on
                luggage, recovery tools, cookware, and architectural steel doors.
              </p>

              <div className="hero-actions">
                <a
                  href="#catalog"
                  className="btn btn-primary magnetic-btn"
                  onClick={(e) => scrollToSection(e, 'catalog')}
                >
                  Shop Collection
                </a>
                <a
                  href="#blankets"
                  className="btn btn-ghost"
                  onClick={(e) => scrollToSection(e, 'blankets')}
                >
                  Luxury Blankets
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

              <div className="hero-spec-rail" aria-label="Store highlights">
                <div className="hero-spec-item">
                  <span className="hero-spec-val">{heroProductCount}</span>
                  <span className="hero-spec-key">Catalog pieces</span>
                </div>
                <div className="hero-spec-item">
                  <span className="hero-spec-val">{heroReviewCount}</span>
                  <span className="hero-spec-key">Product divisions</span>
                </div>
                <div className="hero-spec-item">
                  <span className="hero-spec-val">30-Night</span>
                  <span className="hero-spec-key">Trial policy</span>
                </div>
                <div className="hero-spec-item">
                  <span className="hero-spec-val">100% Honest</span>
                  <span className="hero-spec-key">Buyer Shield</span>
                </div>
              </div>
            </div>

            <div className="hero-stage" ref={heroStageRef} id="hero-stage">
              <div className="hero-stage-halo" aria-hidden="true" />
              <div className="hero-callout hero-callout-top" aria-hidden="true">
                <strong>24h Cold · 12h Hot</strong>
                <span>Vacuum Double-Wall</span>
              </div>
              <div className="hero-callout hero-callout-bottom" aria-hidden="true">
                <strong>18/8 Steel</strong>
                <span>Serialized Authentic</span>
              </div>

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
                    src={flaskCutoutImg}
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

        {/* Scrolling Trust Marquee */}
        <div className="trust-marquee" aria-label="Store guarantees">
          <div className="trust-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="trust-marquee-item">
                {item}
                <span className="trust-marquee-sep" aria-hidden="true">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* FLAGSHIP MARKET-LED PRODUCT: APEX-PURE Filtration Flask */}
        <WinningProductSection
          onQuickAdd={(product, fid, varIdx) =>
            addProductToBag(product, fid, varIdx, 1, true)
          }
          onSelectItem={handleOpenQuickView}
        />

        {/* SECTION 2: Full E-Commerce Storefront Catalog (Unique Winning Products) */}
        <CatalogSection
          activeCategory={activeCategory}
          wishlistIds={wishlistIds}
          onCategoryChange={setActiveCategory}
          onQuickView={handleOpenQuickView}
          onQuickAdd={(product, fid, varIdx) =>
            addProductToBag(product, fid, varIdx, 1, true)
          }
          onRequestQuote={(product) => setQuoteProduct(product)}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* SECTION 3: Performance Activewear Studio (Full 12-Piece Training Line) */}
        <ActivewearShowcase
          wishlistIds={wishlistIds}
          onSelectItem={handleOpenQuickView}
          onQuickAdd={(product, fid, varIdx) =>
            addProductToBag(product, fid, varIdx, 1, true)
          }
          onToggleWishlist={handleToggleWishlist}
          onViewAllActivewear={() => handleViewCategory('apparel')}
        />

        {/* SECTION 4: Australian Comfort & Luxury Blankets Spotlight */}
        <BlanketsShowcase
          onSelectBlanket={handleOpenQuickView}
          onViewAllBlankets={() => handleViewCategory('hoodies')}
        />

        {/* SECTION 4: Architectural Steel Doors Spotlight */}
        <DoorsShowcase
          onSelectDoor={handleOpenQuickView}
          onViewAllDoors={() => handleViewCategory('doors')}
        />

        {/* SECTION 4B: Studio Desk Lab (Computer & Desk Accessories) */}
        <DeskTechShowcase
          wishlistIds={wishlistIds}
          onSelectItem={handleOpenQuickView}
          onQuickAdd={(product, fid, varIdx) =>
            addProductToBag(product, fid, varIdx, 1, true)
          }
          onAddBundle={(items) => {
            items.forEach(({ product, finish, variantIndex }, idx) => {
              addProductToBag(
                product,
                finish,
                variantIndex,
                1,
                idx === items.length - 1
              );
            });
            notify(`Added ${items.length} desk hardware items to your bag.`);
          }}
          onToggleWishlist={handleToggleWishlist}
          onViewAllTech={() => handleViewCategory('tech')}
        />

        {/* SECTION 5: Pinned 4-Angle Flagship Flask Showcase */}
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

        {/* SECTION 6: Interactive Thermal Comparison Slider */}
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
                  src={flaskThermalHotImg}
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
                  src={flaskThermalColdImg}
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

        {/* SECTION 7: Asymmetric 3-Tile Editorial Bento */}
        <section id="craft" className="bento-section">
          <div className="container">
            <div className="section-header-stack">
              <h2 className="section-title">Engineered to endure.</h2>
            </div>

            <div className="bento-grid" ref={bentoGridRef}>
              <article className="bento-tile bento-tall reveal-tile">
                <img
                  src={flaskBentoLidImg}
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
                  src={flaskBentoSunnyImg}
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

        {/* SECTION 8: Interactive Flagship Flask Configurator */}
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
                  src={FLASK_CUTOUT_IMG}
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
                <span>In stock · Ships in 24 hrs · Free shipping over $75</span>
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
                onClick={addConfiguredFlaskToBag}
              >
                <span className="btn-label" id="add-to-bag-label">
                  Add to Bag — ${price}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 9: Vault Drops, B2B Wholesale, VIP Club & Creator Program */}
        <EnterpriseSection
          activeTab={enterpriseTab}
          onTabChange={setEnterpriseTab}
          onQuickView={handleOpenQuickView}
          onQuickAdd={(product, fid, varIdx) =>
            addProductToBag(product, fid, varIdx, 1, true)
          }
          onRequestQuote={(product) => setQuoteProduct(product)}
          onNotify={notify}
        />

        {/* SECTION 10: Authenticity Checker & Guarantee */}
        <AuthenticitySection
          onOpenProduct={handleOpenQuickView}
          onOpenTrustCenter={handleOpenTrustCenter}
          onReportCounterfeit={handleOpenCounterfeit}
        />

        {/* SECTION 11: Honest Reviews & FAQ Accordion */}
        <SocialProofSection />

        {/* SECTION 12: Brand Story & About Us */}
        <AboutSection
          onViewCategory={handleViewCategory}
          onOpenTrust={() => handleOpenTrustCenter('privacy')}
          onJumpToSection={scrollToId}
        />
      </main>

      <EditorialCursor />
      <SiteFooter
        onSelectCategory={setActiveCategory}
        onScrollTo={scrollToSection}
        onOpenTrustCenter={handleOpenTrustCenter}
        onOpenAdmin={() => setAdminOpen(true)}
        onReportCounterfeit={() => handleOpenCounterfeit('')}
        onNotify={notify}
      />

      {/* Full Multi-Product Cart Drawer + Order History */}
      <CartDrawer
        drawerRef={drawerRef}
        closeBtnRef={drawerCloseRef}
        open={drawerOpen}
        bag={bag}
        orders={orders}
        appliedPromo={appliedPromo}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={updateBagQty}
        onRemoveItem={removeBagItem}
        onQuickAdd={(product, fid, varIdx) =>
          addProductToBag(product, fid, varIdx, 1, false)
        }
        onApplyPromo={handleApplyPromo}
        onProceedCheckout={() => {
          if (bag.length === 0) {
            notify('Add at least one item before checking out.');
            return;
          }
          setDrawerOpen(false);
          setCheckoutOpen(true);
        }}
        onBrowseCatalog={() => scrollToId('catalog')}
      />

      {/* Saved Wishlist Slide-Out Drawer */}
      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(product, fid, varIdx) =>
          addProductToBag(product, fid, varIdx, 1, true)
        }
        onRequestQuote={(product) => setQuoteProduct(product)}
        onInspect={handleOpenQuickView}
        onBrowseCatalog={() => scrollToId('catalog')}
      />

      {/* Product Detail Quick-View Modal */}
      <ProductModal
        product={quickViewProduct}
        initialFinish={quickViewFinish}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onSelectRelated={handleOpenQuickView}
        onToggleWishlist={handleToggleWishlist}
        onRequestQuote={(product) => setQuoteProduct(product)}
        onAddToBag={(product, fid, varIdx, qty) =>
          addProductToBag(product, fid, varIdx, qty, true)
        }
      />

      {/* High-Ticket Architectural Quote Modal */}
      <QuoteModal
        product={quoteProduct}
        onClose={() => setQuoteProduct(null)}
        onNotify={notify}
      />

      {/* Report a Counterfeit Modal */}
      <CounterfeitModal
        open={counterfeitOpen}
        initialSerial={counterfeitSerial}
        onClose={() => setCounterfeitOpen(false)}
        onNotify={notify}
      />

      {/* 2-Step Secure Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen && bag.length > 0}
        bag={bag}
        appliedPromo={appliedPromo}
        demoCardsEnabled={marketingConfig.demoCardsEnabled}
        demoCardVisaEnabled={marketingConfig.demoCardVisaEnabled}
        demoCardMastercardEnabled={marketingConfig.demoCardMastercardEnabled}
        onClose={() => setCheckoutOpen(false)}
        onCompleteOrder={handleCompleteOrder}
      />

      {/* Trust Center Policies Modal */}
      <TrustCenterModal
        open={trustOpen}
        activeTab={trustTab}
        onTabChange={setTrustTab}
        onClose={() => setTrustOpen(false)}
      />

      {/* Hardened Local Member Account Modal */}
      <AccountModal
        open={accountOpen}
        currentUser={currentUser}
        onClose={() => setAccountOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          notify(`Welcome back, ${user.name}.`);
        }}
        onLogout={() => {
          setCurrentUser(null);
          notify('Signed out safely.');
        }}
      />

      {/* Owner-Only Admin Marketing & Discount Controls */}
      <AdminMarketingModal
        open={adminOpen}
        config={marketingConfig}
        onClose={() => setAdminOpen(false)}
        onSaveConfig={handleSaveMarketingConfig}
        onNotify={notify}
      />

      {toastMsg ? (
        <div className="store-toast" role="status" aria-live="polite">
          <span>{toastMsg}</span>
          {undoRemovedItem ? (
            <button
              type="button"
              className="toast-undo-btn"
              onClick={handleUndoRemove}
            >
              Undo
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
