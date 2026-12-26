import { useState } from 'react';
import aboutStudioImg from '../assets/images/about_studio_story_1798285849046.jpg';
import { PRODUCTS } from '../data/products';
import type { CategoryId } from '../data/products';

type CraftTabId = 'comfort' | 'activewear' | 'steel' | 'honesty';

interface CraftPillar {
  id: CraftTabId;
  kicker: string;
  title: string;
  body: string;
  specs: { label: string; value: string }[];
  ctaLabel: string;
  category?: CategoryId;
  openTrust?: boolean;
}

const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'comfort',
    kicker: 'Pillar 01 · Wearable Comfort',
    title: 'Australian-inspired warmth, refined.',
    body: 'Inspired by the modern oversized blanket-hoodie movement that proved comfort belongs everywhere — from quiet winter mornings to late-night travel — our lounge line pairs double-layer plush sherpa and brushed fleece targets with calm mineral colorways instead of loud novelty prints.',
    specs: [
      { label: 'Lining Target', value: 'High-pile vegan sherpa fleece' },
      { label: 'Outer Layer', value: 'Brushed flannel / modal blends' },
      { label: 'Textile Goal', value: 'OEKO-TEX® Standard 100 suppliers' },
      { label: 'Trial Concept', value: '30-night home comfort policy' },
    ],
    ctaLabel: 'Explore Blanket Hoodies',
    category: 'hoodies',
  },
  {
    id: 'activewear',
    kicker: 'Pillar 02 · Athletic Engineering',
    title: 'Seamless movement, zero clutter.',
    body: 'Our performance activewear division draws from the discipline of modern gym-floor icons: squat-proof ribbed compression knits, 500 GSM warm-up hoodies, sculpted zip layers, and solid 304 stainless lifting hardware designed to transition cleanly between heavy training and daily wear.',
    specs: [
      { label: 'Knit Structure', value: '4-way seamless recovery stretch' },
      { label: 'Opacity Goal', value: 'Dense zero-sheer matte weave' },
      { label: 'Fleece Weight', value: '500 GSM loopback cotton' },
      { label: 'Gym Hardware', value: 'CNC 304 steel buckles & D-rings' },
    ],
    ctaLabel: 'Explore Activewear',
    category: 'apparel',
  },
  {
    id: 'steel',
    kicker: 'Pillar 03 · Architectural Metallurgy',
    title: 'One material standard across every room.',
    body: 'Every vessel, espresso station, kitchen knife, vault safe, and pivot entry door in the catalog shares the same quiet design grammar: food-grade 18/8 and marine-ready 316L steel target specs, matte powder-coated mineral tones, and replaceable wear parts instead of disposable plastic.',
    specs: [
      { label: 'Drinkware Spec', value: '18/8 double-wall vacuum steel' },
      { label: 'Coastal Grade', value: '316L target for wet/exterior lines' },
      { label: 'Thermal Goal', value: '24h cold / 12h hot retention' },
      { label: 'Finish Palette', value: 'Sage, Basalt, Glacier, Sand, Slate' },
    ],
    ctaLabel: 'Explore Bottles & Steel',
    category: 'bottles',
  },
  {
    id: 'honesty',
    kicker: 'Pillar 04 · Privacy & Honesty',
    title: 'Real engineering. Zero dark patterns.',
    body: 'Instead of flashing fake countdown timers, invented review counts, or disguised payment forms, this storefront clearly discloses every boundary. Accounts hash passwords locally with salted PBKDF2-SHA256, zero raw card data is ever collected, and all sample figures are marked openly.',
    specs: [
      { label: 'Card Data', value: 'Never collected in this preview' },
      { label: 'Local Auth', value: 'PBKDF2-SHA256 (150k rounds)' },
      { label: 'Reviews', value: 'Demo entries clearly labeled' },
      { label: 'Urgency Tactics', value: 'No fake timers or scarcity' },
    ],
    ctaLabel: 'Open Trust Center',
    openTrust: true,
  },
];

const ROADMAP_STAGES = [
  {
    step: '01',
    phase: 'Concept',
    title: 'Unifying comfort & steel',
    summary:
      'Started with a single question: why do great wearable blanket hoodies, seamless gymwear, and serious architectural steel live in completely disconnected stores?',
  },
  {
    step: '02',
    phase: 'Design System',
    title: 'Quiet mineral aesthetic',
    summary:
      'Built a cohesive dual-theme visual language across alpine sage, basalt obsidian, warm sand, and brushed stainless steel — eliminating visual noise and template clutter.',
  },
  {
    step: '03',
    phase: 'Preview Flagship',
    title: `${PRODUCTS.length}-piece interactive catalog`,
    summary:
      'Completed the full front-end blueprint: live search, category interleaving, wishlist, size selectors, custom door quotes, PBKDF2 local accounts, and honest serial verification.',
  },
  {
    step: '04',
    phase: 'Next Milestone',
    title: 'Verified production rollout',
    summary:
      'Connect real warehouse inventory, certified supplier test reports, audited Stripe payment processing, server-side user accounts, and verified customer review pipelines.',
  },
];

interface AboutSectionProps {
  onViewCategory: (category: CategoryId) => void;
  onOpenTrust: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function AboutSection({
  onViewCategory,
  onOpenTrust,
  onJumpToSection,
}: AboutSectionProps) {
  const [activePillar, setActivePillar] = useState<CraftTabId>('comfort');
  const [activeStage, setActiveStage] = useState<number>(2);

  const currentPillar =
    CRAFT_PILLARS.find((p) => p.id === activePillar) ?? CRAFT_PILLARS[0];

  return (
    <section id="about" className="about-room fx-section fx-about">
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">10</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">About MIA STEEL · Our Story</span>
        </div>

        {/* Hero Story Split */}
        <div className="about-hero-grid">
          <div className="about-hero-copy">
            <p className="section-kicker">Brand Story &amp; Ethos</p>
            <h2 className="about-hero-title">
              Warmth that stays. Steel that lasts.
            </h2>
            <p className="about-hero-lead">
              MIA STEEL brings two worlds under one calm roof: the everyday joy
              of oversized wearable comfort and performance activewear, paired
              with the permanence of brushed stainless drinkware, kitchenware,
              and architectural steel.
            </p>
            <p className="about-hero-body">
              Where fast-fashion brands shout for attention with loud graphics
              and fake countdown timers, we build a quieter, more honest
              flagship. Every specification, sample rating, and preview workflow
              on this page is labeled plainly — so what you see is always what
              is actually built.
            </p>
            <div className="about-hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onViewCategory('all')}
              >
                Shop All {PRODUCTS.length} Pieces
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onOpenTrust}
              >
                Read Transparency Note
              </button>
            </div>
          </div>

          <figure className="about-hero-figure">
            <img
              src={aboutStudioImg}
              alt="MIA STEEL concept atelier featuring folded alpine sage and warm sand sherpa blankets, brushed stainless steel flasks, charcoal activewear swatches, and raw steel samples on a travertine table"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <figcaption>
              <span>Concept Atelier Visualization</span>
              <span>Comfort Textiles × Architectural Steel</span>
            </figcaption>
          </figure>
        </div>

        {/* Honest Snapshot Counters (Real Computed Figures Only) */}
        <div className="about-metrics-strip" aria-label="Storefront blueprint facts">
          <div className="about-metric">
            <strong>{PRODUCTS.length}</strong>
            <span>Catalog Pieces Blueprinted</span>
          </div>
          <div className="about-metric">
            <strong>11</strong>
            <span>Distinct Product Lines</span>
          </div>
          <div className="about-metric">
            <strong>18/8 · 316L</strong>
            <span>Target Stainless Grades</span>
          </div>
          <div className="about-metric">
            <strong>Zero</strong>
            <span>Fake Timers or Raw Cards</span>
          </div>
        </div>

        {/* Interactive Material & Craftsmanship Pillars */}
        <div className="about-pillars-wrap">
          <div className="about-section-head">
            <p className="section-kicker">Design &amp; Material Pillars</p>
            <h3 className="about-sub-title">
              How every division fits together.
            </h3>
          </div>

          <div
            className="about-pillar-tabs"
            role="tablist"
            aria-label="Material and brand pillars"
          >
            {CRAFT_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`about-pillar-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setActivePillar(pillar.id)}
                >
                  {pillar.kicker.split('·')[1]?.trim() ?? pillar.kicker}
                </button>
              );
            })}
          </div>

          <div className="about-pillar-panel" role="tabpanel">
            <div className="about-pillar-copy">
              <span className="about-pillar-kicker">{currentPillar.kicker}</span>
              <h4>{currentPillar.title}</h4>
              <p>{currentPillar.body}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (currentPillar.openTrust) {
                    onOpenTrust();
                  } else if (currentPillar.category) {
                    onViewCategory(currentPillar.category);
                  }
                }}
              >
                {currentPillar.ctaLabel}
              </button>
            </div>

            <div className="about-pillar-specs">
              {currentPillar.specs.map((spec) => (
                <div key={spec.label} className="about-spec-row">
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Concept Roadmap Timeline */}
        <div className="about-roadmap-wrap">
          <div className="about-section-head">
            <p className="section-kicker">Concept &amp; Build Roadmap</p>
            <h3 className="about-sub-title">
              From single sketch to multi-division flagship.
            </h3>
          </div>

          <div className="about-timeline-grid">
            {ROADMAP_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  className={`about-stage-card${isSelected ? ' is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveStage(idx)}
                >
                  <div className="about-stage-top">
                    <span className="about-stage-num">{stage.step}</span>
                    <span className="about-stage-phase">{stage.phase}</span>
                  </div>
                  <h4>{stage.title}</h4>
                  <p>{stage.summary}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Honest Transparency Split */}
        <div className="about-honesty-grid">
          <div className="about-honesty-card">
            <span className="about-honesty-badge is-live">Built Now</span>
            <h4>Interactive Preview Experience</h4>
            <ul>
              <li>Full {PRODUCTS.length}-item searchable catalog with finish &amp; size selection</li>
              <li>Working bag, wishlist, bundle upsells, undo-remove, and custom door quotes</li>
              <li>Salted PBKDF2-SHA256 local account security with lockout protection</li>
              <li>Sample serial checker, counterfeit report flow, and dual light/dark themes</li>
            </ul>
          </div>

          <div className="about-honesty-card">
            <span className="about-honesty-badge is-planned">Before Live Sales</span>
            <h4>Required Production Infrastructure</h4>
            <ul>
              <li>Server-side authentication &amp; database syncing across devices</li>
              <li>Audited live payment gateway (e.g., Stripe Checkout) — zero raw card fields</li>
              <li>Live warehouse stock counts, shipping API rates, and supplier lab certificates</li>
              <li>Independent verified-buyer review platform replacing demo sample reviews</li>
            </ul>
          </div>
        </div>

        {/* Closing Band */}
        <div className="about-closing-band">
          <div>
            <h3>Ready to explore the collection?</h3>
            <p>
              Jump straight into the Athletic Studio, browse oversized blanket
              hoodies, or review how every local preview feature works.
            </p>
          </div>
          <div className="about-closing-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onJumpToSection('activewear')}
            >
              Athletic Studio
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onJumpToSection('blankets')}
            >
              Comfort Lounge
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onJumpToSection('catalog')}
            >
              Master Catalog
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
