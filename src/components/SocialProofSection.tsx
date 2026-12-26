import { useState } from 'react';
import { CUSTOMER_REVIEWS, FAQ_ITEMS } from '../data/products';

export function SocialProofSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <section id="reviews" className="proof-section">
      <div className="container">
        <div className="proof-header">
          <div>
            <p className="section-kicker">Verified Owners</p>
            <h2 className="section-title">Trusted across homes &amp; studios.</h2>
            <p className="section-sub">
              4.9 average rating across 3,100+ verified orders spanning
              drinkware, wearable blankets, cookware, and architectural doors.
            </p>
          </div>
          <div className="proof-summary-stats" aria-label="Store benchmarks">
            <div className="proof-stat">
              <span className="proof-stat-val">4.9 / 5</span>
              <span className="proof-stat-lbl">Verified rating</span>
            </div>
            <div className="proof-stat">
              <span className="proof-stat-val">30-Night</span>
              <span className="proof-stat-lbl">Blanket trial</span>
            </div>
            <div className="proof-stat">
              <span className="proof-stat-val">15 Years</span>
              <span className="proof-stat-lbl">Door warranty</span>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {CUSTOMER_REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-top-line">
                <span className="review-product">{review.product}</span>
                <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {review.rating.toFixed(1)} ★
                </span>
              </div>
              <p className="review-quote">&ldquo;{review.quote}&rdquo;</p>
              <div className="review-author-line">
                <span className="review-author">{review.author}</span>
                <span className="review-role">
                  {review.role} · {review.location}
                </span>
                <span className="review-verified-serial">
                  Verified Purchase · {review.verifiedSerial}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div id="faq" className="faq-block">
          <div className="faq-left">
            <p className="section-kicker">Support &amp; Details</p>
            <h2 className="section-title">Frequently asked questions.</h2>
            <p className="section-sub">
              Shipping times, blanket trial policies, wool care, architectural
              freight, and trade pricing at a glance.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                  >
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="faq-answer">{item.answer}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
