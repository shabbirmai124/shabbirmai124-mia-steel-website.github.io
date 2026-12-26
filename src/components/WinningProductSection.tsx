import { useMemo, useState } from 'react';
import apexPureHeroImg from '../assets/images/apex_pure_flask_hero_1798286152450.jpg';
import apexPureBundleImg from '../assets/images/apex_pure_refill_bundle_1798286149801.jpg';
import { FINISH_META, PRODUCTS, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface WinningProductSectionProps {
  onQuickAdd: (product: Product, finish: FinishId, variantIndex: number) => void;
  onSelectItem: (product: Product, finish: FinishId) => void;
}

export function WinningProductSection({
  onQuickAdd,
  onSelectItem,
}: WinningProductSectionProps) {
  const heroProduct =
    PRODUCTS.find((p) => p.id === 'apex-pure-filtration-flask') ?? PRODUCTS[0];
  const refillProduct =
    PRODUCTS.find((p) => p.id === 'apex-pure-filter-refills') ?? PRODUCTS[1];

  const [photoView, setPhotoView] = useState<'hero' | 'kit'>('hero');
  const [selectedVariant, setSelectedVariant] = useState<number>(1);
  const [selectedFinish, setSelectedFinish] = useState<FinishId>('sage');

  // Interactive honest unit-economics planner (illustrative estimates only)
  const [retailPrice, setRetailPrice] = useState<number>(119);
  const [landedCost, setLandedCost] = useState<number>(28);
  const [monthlyUnits, setMonthlyUnits] = useState<number>(250);

  const activeVariant =
    heroProduct.variants[selectedVariant] ?? heroProduct.variants[0];

  const economics = useMemo(() => {
    const unitProfit = Math.max(0, retailPrice - landedCost);
    const marginPct = retailPrice > 0 ? (unitProfit / retailPrice) * 100 : 0;
    const monthlyGrossProfit = unitProfit * monthlyUnits;
    const monthlyRevenue = retailPrice * monthlyUnits;
    return { unitProfit, marginPct, monthlyGrossProfit, monthlyRevenue };
  }, [retailPrice, landedCost, monthlyUnits]);

  const handleSelectTier = (idx: number) => {
    setSelectedVariant(idx);
    const tierPrice = heroProduct.variants[idx]?.price ?? 89;
    setRetailPrice(tierPrice);
    setLandedCost(idx === 0 ? 19 : idx === 1 ? 28 : 46);
  };

  return (
    <section id="winner" className="winner-section fx-section fx-winner">
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">Flagship</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">
            Market-Researched Hero Product Concept
          </span>
        </div>

        <div className="winner-grid">
          {/* Media Column */}
          <div className="winner-media-col">
            <div className="winner-frame">
              <img
                src={photoView === 'hero' ? apexPureHeroImg : apexPureBundleImg}
                alt={
                  photoView === 'hero'
                    ? heroProduct.imageAlt
                    : refillProduct.imageAlt
                }
                className="winner-img"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              className="winner-view-tabs"
              role="tablist"
              aria-label="Inspect product views"
            >
              <button
                type="button"
                role="tab"
                aria-selected={photoView === 'hero'}
                className={`winner-view-btn${photoView === 'hero' ? ' is-active' : ''}`}
                onClick={() => setPhotoView('hero')}
              >
                01. Core Vessel &amp; Steel Filter
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={photoView === 'kit'}
                className={`winner-view-btn${photoView === 'kit' ? ' is-active' : ''}`}
                onClick={() => setPhotoView('kit')}
              >
                02. Starter Kit &amp; Refill Tube
              </button>
            </div>
          </div>

          {/* Purchase & Thesis Column */}
          <div className="winner-copy-col">
            <p className="section-kicker">
              Winning Product Blueprint · Recurring Ecosystem
            </p>
            <h2 className="winner-title">APEX-PURE Filtration Flask</h2>
            <p className="winner-lead">
              A durable 18/8 vacuum steel bottle engineered with a replaceable
              activated-carbon core — turning a one-time drinkware purchase into
              a high-margin starter kit plus repeat filter refills.
            </p>

            {/* Variant Tier Selector */}
            <div className="winner-tiers" role="radiogroup" aria-label="Bundle tier">
              {heroProduct.variants.map((variant, idx) => {
                const isSelected = idx === selectedVariant;
                return (
                  <button
                    key={variant.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`winner-tier-btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => handleSelectTier(idx)}
                  >
                    <div className="winner-tier-text">
                      <strong>{variant.label}</strong>
                      <span>{variant.dimensions}</span>
                    </div>
                    <span className="winner-tier-price">
                      {formatMoney(variant.price)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Finish Swatches */}
            <div className="winner-finish-row">
              <span className="winner-finish-label">
                Finish: <strong>{FINISH_META[selectedFinish].name}</strong>
              </span>
              <div className="winner-swatches">
                {heroProduct.finishes.map((fid) => (
                  <button
                    key={fid}
                    type="button"
                    className={`winner-swatch${selectedFinish === fid ? ' is-active' : ''}`}
                    aria-label={`${FINISH_META[fid].name} finish`}
                    aria-pressed={selectedFinish === fid}
                    onClick={() => setSelectedFinish(fid)}
                  >
                    <span style={{ background: FINISH_META[fid].dot }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="winner-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  onQuickAdd(heroProduct, selectedFinish, selectedVariant)
                }
              >
                Add to Bag — {formatMoney(activeVariant.price)}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onQuickAdd(refillProduct, 'basalt', 0)}
              >
                + Refill 3-Pack ({formatMoney(refillProduct.variants[0].price)})
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onSelectItem(heroProduct, selectedFinish)}
              >
                Specs
              </button>
            </div>

            {/* Honest Market Benchmarks */}
            <div className="winner-benchmark-strip" aria-label="Industry repeat-rate benchmarks">
              <div className="winner-bench">
                <span className="winner-bench-label">Standard Drinkware</span>
                <strong>12%–20%</strong>
                <span className="winner-bench-sub">Typical 12-mo repeat rate</span>
              </div>
              <div className="winner-bench">
                <span className="winner-bench-label">Consumable Refills</span>
                <strong>35%–45%+</strong>
                <span className="winner-bench-sub">Typical 12-mo repeat rate</span>
              </div>
              <div className="winner-bench">
                <span className="winner-bench-label">Core Strategy</span>
                <strong>Bundle + Refill</strong>
                <span className="winner-bench-sub">Higher AOV &amp; retention</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Unit Economics Planner */}
        <div className="winner-planner">
          <div className="winner-planner-head">
            <div>
              <p className="section-kicker">Interactive Unit-Economics Planner</p>
              <h3 className="winner-planner-title">
                Test target margins before sourcing.
              </h3>
            </div>
            <p className="winner-planner-note">
              Illustrative planning math only — excludes ad acquisition,
              payment fees, shipping subsidies, duties, and returns.
            </p>
          </div>

          <div className="winner-planner-grid">
            <div className="winner-sliders">
              <label className="winner-slider-row">
                <div className="winner-slider-top">
                  <span>Target Retail Price</span>
                  <strong>{formatMoney(retailPrice)}</strong>
                </div>
                <input
                  type="range"
                  min={49}
                  max={249}
                  step={5}
                  value={retailPrice}
                  onChange={(e) => setRetailPrice(Number(e.target.value))}
                />
              </label>

              <label className="winner-slider-row">
                <div className="winner-slider-top">
                  <span>Estimated Landed Cost / Unit</span>
                  <strong>{formatMoney(landedCost)}</strong>
                </div>
                <input
                  type="range"
                  min={8}
                  max={110}
                  step={1}
                  value={landedCost}
                  onChange={(e) => setLandedCost(Number(e.target.value))}
                />
              </label>

              <label className="winner-slider-row">
                <div className="winner-slider-top">
                  <span>Scenario Monthly Volume</span>
                  <strong>{monthlyUnits.toLocaleString()} units</strong>
                </div>
                <input
                  type="range"
                  min={50}
                  max={2500}
                  step={50}
                  value={monthlyUnits}
                  onChange={(e) => setMonthlyUnits(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="winner-outputs">
              <div className="winner-output-cell">
                <span>Gross Profit / Unit</span>
                <strong>{formatMoney(economics.unitProfit)}</strong>
              </div>
              <div className="winner-output-cell">
                <span>Gross Margin</span>
                <strong>{economics.marginPct.toFixed(1)}%</strong>
              </div>
              <div className="winner-output-cell">
                <span>Est. Monthly Revenue</span>
                <strong>{formatMoney(economics.monthlyRevenue)}</strong>
              </div>
              <div className="winner-output-cell is-accent">
                <span>Est. Monthly Gross Profit</span>
                <strong>{formatMoney(economics.monthlyGrossProfit)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
