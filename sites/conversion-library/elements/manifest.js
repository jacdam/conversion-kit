/*
  Load order for element files. One file per element, grouped by family folder.
  Agents add files here; a missing file only logs an error.
*/
window.CL_MANIFEST = [
  'reviews/rating-line.js',
  'reviews/review-card.js',
  'reviews/rating-summary.js',
  'reviews/photo-reviews.js',
  'reviews/third-party-widget.js',
  'reviews/review-wall.js',

  'people-proof/testimonial-card.js',
  'people-proof/featured-testimonial.js',
  'people-proof/video-testimonial.js',
  'people-proof/case-study.js',
  'people-proof/avatar-counter.js',
  'people-proof/before-after.js',

  'signals/logo-bar.js',
  'signals/press-bar.js',
  'signals/stat-counter.js',
  'signals/popularity-line.js',
  'signals/activity-toast.js',
  'signals/badge.js',

  'cta/primary-button.js',
  'cta/cta-cluster.js',
  'cta/inline-capture.js',
  'cta/sticky-cta.js',
  'cta/closing-cta.js',

  'urgency/countdown.js',
  'urgency/limited-offer.js',
  'urgency/announcement-bar.js',
  'urgency/stock-indicator.js',
  'urgency/limited-seats.js',
  'urgency/price-increase.js',
  'urgency/pressure-stack.js',

  'trust/guarantee.js',
  'trust/security-seals.js',
  'trust/benefit-strip.js',
  'trust/founder-block.js',
  'trust/fit-qualifier.js',
  'trust/objection-faq.js',
  'trust/comparison.js',

  'offer/pricing-tiers.js',
  'offer/price-display.js',
  'offer/value-stack.js',
  'offer/billing-toggle.js',
  'offer/order-bump.js',

  'capture/hero.js',
  'capture/lead-form.js',
  'capture/multi-step-form.js',
  'capture/popup.js',
  'capture/slide-in.js'
];
