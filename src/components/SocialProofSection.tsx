import { useState } from 'react';
import type { FormEvent } from 'react';
import { CUSTOMER_REVIEWS, FAQ_ITEMS, PRODUCTS } from '../data/products';
import { sanitizeText } from '../utils/security';

interface LocalReview {
  id: string;
  author: string;
  role: string;
  location: string;
  product: string;
  rating: number;
  verifiedSerial: string;
  quote: string;
  isUserSubmitted?: boolean;
}

const USER_REVIEWS_KEY = 'mia_steel_user_reviews_v1';

function loadUserReviews(): LocalReview[] {
  try {
    const raw = window.localStorage.getItem(USER_REVIEWS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (r): r is LocalReview =>
        !!r &&
        typeof r === 'object' &&
        typeof r.author === 'string' &&
        typeof r.quote === 'string' &&
        typeof r.rating === 'number'
    );
  } catch {
    return [];
  }
}

export function SocialProofSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');
  const [userReviews, setUserReviews] = useState<LocalReview[]>(() =>
    loadUserReviews()
  );
  const [author, setAuthor] = useState<string>('');
  const [productName, setProductName] = useState<string>(
    PRODUCTS[0]?.name ?? 'Alpine Vacuum Flask'
  );
  const [rating, setRating] = useState<number>(5);
  const [quote, setQuote] = useState<string>('');
  const [formMsg, setFormMsg] = useState<string>('');

  const allReviews: LocalReview[] = [
    ...userReviews.map((r) => ({ ...r, isUserSubmitted: true })),
    ...CUSTOMER_REVIEWS.map((r) => ({ ...r, isUserSubmitted: false })),
  ];

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanAuthor = sanitizeText(author, 60);
    const cleanQuote = sanitizeText(quote, 320);

    if (cleanAuthor.length < 2) {
      setFormMsg('Please enter your name.');
      return;
    }
    if (cleanQuote.length < 12) {
      setFormMsg('Please write at least 12 characters of honest feedback.');
      return;
    }

    const entry: LocalReview = {
      id: `local-${Date.now()}`,
      author: cleanAuthor,
      role: 'Reader Review',
      location: 'Saved in this browser',
      product: productName,
      rating,
      verifiedSerial: 'Not order-verified (local preview)',
      quote: cleanQuote,
      isUserSubmitted: true,
    };

    const next = [entry, ...userReviews].slice(0, 12);
    setUserReviews(next);
    try {
      window.localStorage.setItem(USER_REVIEWS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setAuthor('');
    setQuote('');
    setRating(5);
    setFormMsg('Thank you — your review is saved locally in this browser.');
  };

  return (
    <section
      id="reviews"
      className="proof-section proof-paper-room fx-section fx-reviews"
    >
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">09</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">Reviews &amp; Answers</span>
        </div>
        <div className="proof-header">
          <div>
            <p className="section-kicker">Honest Reviews · Preview Data</p>
            <h2 className="section-title">Product feedback &amp; notes.</h2>
            <p className="section-sub">
              The four cards below are illustrative sample reviews included for
              storefront preview — not live verified customer purchases. You can
              also post your own review below (stored locally in this browser).
            </p>
          </div>
          <div className="proof-summary-stats" aria-label="Warranty & policy details">
            <div className="proof-stat">
              <span className="proof-stat-val">{PRODUCTS.length}</span>
              <span className="proof-stat-lbl">Catalog items</span>
            </div>
            <div className="proof-stat">
              <span className="proof-stat-val">30-Night</span>
              <span className="proof-stat-lbl">Blanket trial policy</span>
            </div>
            <div className="proof-stat">
              <span className="proof-stat-val">15 Years</span>
              <span className="proof-stat-lbl">Door spec warranty</span>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {allReviews.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-top-line">
                <span className="review-product">{review.product}</span>
                <span
                  className="review-stars"
                  aria-label={`${review.rating} out of 5 stars`}
                >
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
                  {review.isUserSubmitted
                    ? 'Submitted locally in this browser'
                    : `Sample Review (Demo) · Ref ${review.verifiedSerial}`}
                </span>
              </div>
            </article>
          ))}
        </div>

        <form
          className="review-submit-card"
          onSubmit={handleReviewSubmit}
          noValidate
        >
          <div className="review-submit-head">
            <h3>Leave an honest review</h3>
            <p>
              No fake star boosting — choose any rating from 1 to 5. Reviews
              submitted here stay in your browser preview until a live backend
              is connected.
            </p>
          </div>
          <div className="review-submit-fields">
            <label className="form-field">
              <span>Your Name</span>
              <input
                type="text"
                maxLength={60}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name"
                required
              />
            </label>
            <label className="form-field">
              <span>Product</span>
              <select
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="modal-select"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>Rating</span>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="modal-select"
              >
                <option value={5}>5 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={2}>2 Stars</option>
                <option value={1}>1 Star</option>
              </select>
            </label>
          </div>
          <label className="form-field">
            <span>Your Review</span>
            <textarea
              rows={2}
              maxLength={320}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Share what worked well or what could be improved..."
              required
            />
          </label>
          <div className="review-submit-foot">
            <button type="submit" className="btn btn-primary btn-sm">
              Post Review (Local)
            </button>
            {formMsg ? (
              <span className="review-form-msg" role="status">
                {formMsg}
              </span>
            ) : null}
          </div>
        </form>

        <div id="faq" className="faq-block">
          <div className="faq-left">
            <p className="section-kicker">Honest Support &amp; Details</p>
            <h2 className="section-title">Frequently asked questions.</h2>
            <p className="section-sub">
              Shipping policies, trial terms, product specifications, and what
              runs locally vs. what needs a live backend.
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
