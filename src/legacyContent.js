let app;
export function bindLegacyContentRoot(element) { app = element; }

const routeNames = ['acheter', 'verification', 'remboursement', 'contact'];
const route = () => {
  const path = location.pathname.replace(/\/+$/, '').split('/').pop();
  return routeNames.includes(path) ? path : 'home';
};
const pageInfo = {
  acheter: ['Buy tickets', 'A clear, simple way to get started with your ticket request.'],
  verification: ['Ticket verification', 'Learn how ticket verification works.'],
  remboursement: ['Refund information', 'Learn about the refund request process and what to expect.'],
  contact: ['We’re here to help', 'Have a question? Explore the support options below.']
};

export function homePage() {
  return `<section class="hero"><h1>Welcome to our secure ticket <span>platform</span></h1><p class="hero-copy">Check and request refunds for your tickets safely.</p><div class="stats-row"><div><strong data-count="50" data-suffix="K+">50K+</strong><span>Tickets verified</span></div><div><strong data-count="98" data-suffix="%">98%</strong><span>Customer satisfaction</span></div><div><strong data-count="24" data-suffix="/7">24/7</strong><span>Support available</span></div></div></section><section class="content-section"><div class="feature-grid"><article class="feature-card"><div class="feature-icon shield-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 3 43 11v12c0 11-7.5 18.5-19 23C12.5 41.5 5 34 5 23V11L24 3Z"/><path class="icon-cut" d="M24 8v32c8-4 13-10 13-18V14L24 8Z"/></svg></div><h3>Secure</h3><p>Protection of your personal<br>data with end-to-end<br>encryption</p></article><article class="feature-card"><div class="feature-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M27 3 7 25h14l-2 20 22-27H26l1-15Z"/></svg></div><h3>Fast</h3><p>Processing in minutes with<br>our advanced technology</p></article><article class="feature-card"><div class="feature-icon headset-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M5 25v-4a19 19 0 0 1 38 0v8a6 6 0 0 1-6 6h-5V21h8M5 21h9v14H9a4 4 0 0 1-4-4v-4m27 8a8 8 0 0 1-8 6h-4"/><rect x="15" y="21" width="6" height="13" rx="3"/><rect x="27" y="21" width="6" height="13" rx="3"/></svg></div><h3>Support</h3><p>24/7 assistance via chat,<br>email and phone</p></article></div></section><section class="testimonial-section"><div class="testimonial-wrap"><div class="section-heading"><h2>What our customers say</h2><p>Discover the experiences of our satisfied users</p></div><div class="testimonial-grid"><article class="quote-card"><blockquote>"Exceptional service! My refund was processed in less than 24 hours. I highly recommend!"</blockquote><div class="person"><span class="avatar">M</span><span><strong>Marie L.</strong><small>User since 2022</small></span></div></article><article class="quote-card"><blockquote>"The interface is intuitive and the verification process very simple. A considerable time saver."</blockquote><div class="person"><span class="avatar">P</span><span><strong>Pierre D.</strong><small>User since 2021</small></span></div></article><article class="quote-card"><blockquote>"Customer support is responsive and professional. They helped me solve my problem quickly."</blockquote><div class="person"><span class="avatar">S</span><span><strong>Sophie M.</strong><small>User since 2023</small></span></div></article></div></div></section>`;
}
export function infoPage(key) {
  const [title, subtitle] = pageInfo[key];
  if (key === 'acheter') return `<section class="page-hero purchase-hero"><h1>Purchase Your Ticket</h1><p>Choose your preferred payment platform to acquire your ticket <span>securely</span></p></section><section class="page-content buy-page-content"><div class="payment-panel"><h2>Partner Payment Platforms</h2><p class="payment-subtitle">Choose a payment platform for this ticket purchase preview</p><div class="payment-options"><a class="payment-option" href="https://www.eneba.com/fr/transcash-transcash-150-eur-voucher-france" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h2l2.3 11.2a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 7H6M9 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>Purchase My Ticket - Eneba</a><a class="payment-option" href="https://refilled.com/fr/transcash" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h2l2.3 11.2a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 7H6M9 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>Purchase My Ticket - Refilled</a><a class="payment-option" href="https://cartedirecte.fr/cartes-de-paiement/transcash?srsltid=AU7gw4W7aTZPMqi3_gM2Hjec_88iNozDKt_utAF0T9yPBxZvcXexzuH9" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h2l2.3 11.2a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 7H6M9 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>Purchase My Ticket - Carte Directe</a><a class="payment-option" href="https://www.recharge.fr/carte-transcash" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h2l2.3 11.2a2 2 0 0 1 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 7H6M9 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>Purchase My Ticket - Recharge</a></div></div></section><section class="buy-procedure"><h2>Post-Purchase Procedure</h2><p class="buy-section-subtitle">Follow these simple steps to verify and use your ticket</p><div class="procedure-grid"><article class="procedure-card"><span class="step-badge">1</span><h3>Complete Your Purchase</h3><p>Select a payment option on its official partner site. Purchases are completed through the selected partner.</p></article><article class="procedure-card"><span class="step-badge">2</span><h3>Return to Our Platform</h3><p>After the provider confirms your purchase, consult the original ticket issuer for next steps.</p></article><article class="procedure-card"><span class="step-badge">3</span><h3>Authenticity Verification</h3><p>Only the ticket issuer can validate authenticity. The ticket issuer can validate authenticity.</p></article><article class="procedure-card"><span class="step-badge">4</span><h3>Ticket Utilization</h3><p>Follow the issuer’s instructions once your ticket is confirmed.</p></article></div></section><section class="buy-benefits"><h2>Why Choose Our Platform?</h2><div class="benefit-grid"><article class="benefit-card"><span class="benefit-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 4 41 11v12c0 10-7 17-17 21C14 40 7 33 7 23V11L24 4Z"/><path d="M24 10v27"/></svg></span><h3>Absolute Security</h3><p>Use the official provider’s protected payment and ticket pages.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M27 4 9 25h13l-2 19 20-27H26l1-13Z"/></svg></span><h3>Instant Activation</h3><p>Ticket availability and activation depend on the issuer and payment provider.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M6 26v-4a18 18 0 0 1 36 0v8a5 5 0 0 1-5 5h-5V21h9M6 21h9v14h-5a4 4 0 0 1-4-4v-4m27 8a8 8 0 0 1-8 6h-4"/></svg></span><h3>Premium Support</h3><p>Contact the original seller or event organizer for help with your order.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18"/><path d="m15 24 6 6 12-13"/></svg></span><h3>Ticket Authenticity</h3><p>The original ticket issuer is the reliable source for authenticity checks.</p></article></div></section>`;
  if (key === 'verification') return `<section class="page-hero verification-hero"><h1>Ticket Verification</h1><p>Choose a ticket type and amount to view safe verification guidance.</p></section><section class="page-content verification-content"><form class="verification-form" id="verification-form" novalidate><label for="voucher-type">Ticket type <span>*</span></label><select id="voucher-type" name="voucher-type" required><option value="">Select a type</option><option>Transcash</option><option>Neosurf</option><option>Steam</option><option>Paysafecard</option><option>Apple Card</option><option>Google Pay</option><option>PCS Mastercard</option><option>Xbox</option></select><label for="voucher-amount">Amount <span>*</span></label><select id="voucher-amount" name="voucher-amount" required><option value="">Select an amount</option><option>10 €</option><option>20 €</option><option>50 €</option><option>100 €</option><option>150 €</option><option>200 €</option><option>250 €</option><option>500 €</option><option>1000 €</option></select><label for="voucher-code">Ticket code <span>*</span></label><input id="voucher-code" type="text" placeholder="Enter your ticket code" required><div class="hide-code-row"><label for="hide-code">Hide the code?</label><select id="hide-code"><option>No</option><option>Yes</option></select><small>Enter your code here</small></div><label for="voucher-email">Email address <span>*</span></label><input id="voucher-email" type="email" placeholder="Enter your email address" required><button class="verification-submit" type="submit">View safe verification steps</button><p class="verification-result" id="verification-result" role="status" aria-live="polite" hidden>For a genuine check, visit the voucher issuer’s official website or app directly. Do not share your code or PIN with anyone.</p></form><section class="verify-benefits"><h2>Why verify your ticket?</h2><div class="benefit-grid"><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">◇</span><h3>Fraud protection</h3><p>Use the issuer’s official website to check your voucher.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">◷</span><h3>Time saving</h3><p>Follow the issuer’s published steps for the right guidance.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">▣</span><h3>Voucher safety</h3><p>Keep your redemption code and PIN private.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">✓</span><h3>Reliable results</h3><p>Only the issuer can confirm whether a voucher is valid.</p></article></div></section></section>`;
  if (key === 'remboursement') return `<section class="page-hero refund-hero"><h1>Ticket Refund Request</h1><p>Review the information needed for a refund request.</p></section><section class="page-content refund-content"><div class="refund-form-preview"><label>Full name <span>*</span></label><input type="text" placeholder="Enter your full name" required><label>Phone number <span>*</span></label><input type="tel" placeholder="Enter your phone number" required><label>Ticket type <span>*</span></label><select required><option value="">Select a type</option><option>Transcash</option><option>Neosurf</option><option>Steam</option><option>Paysafecard</option><option>Apple Card</option><option>Google Pay</option><option>PCS Mastercard</option><option>Xbox</option></select><label>Amount <span>*</span></label><select required><option value="">Select an amount</option><option>10 €</option><option>20 €</option><option>50 €</option><option>100 €</option><option>150 €</option><option>200 €</option><option>250 €</option><option>500 €</option><option>1000 €</option></select><label>Ticket code <span>*</span></label><input type="text" placeholder="Enter your ticket code" required><label>Purchase date <span>*</span></label><input type="date" required><label>Refund reason <span>*</span></label><textarea placeholder="Describe your refund request" required></textarea><label>Email address <span>*</span></label><input type="email" placeholder="Enter your email address" required><button class="refund-submit" type="button">Submit request</button></div></section><section class="refund-conditions"><h2>Refund Conditions</h2><div class="benefit-grid"><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">▣</span><h3>Refund deadline</h3><p>Check the applicable time limit in the original seller’s refund policy.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">▤</span><h3>Proof of purchase</h3><p>Keep the order confirmation or receipt from the original seller.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">⊘</span><h3>Unused ticket</h3><p>Eligibility depends on the seller’s terms and whether the ticket was used.</p></article><article class="benefit-card"><span class="benefit-icon" aria-hidden="true">◇</span><h3>Issuer confirmation</h3><p>Only the original ticket issuer can confirm ticket validity.</p></article></div></section><section class="refund-process"><h2>Processing Times</h2><p>Refund timing depends on the seller, payment provider, and your bank.</p><div class="refund-step-grid"><article class="refund-step"><span class="step-badge">1</span><h3>Review</h3><p>The original seller reviews your request under its policy.</p></article><article class="refund-step"><span class="step-badge">2</span><h3>Processing</h3><p>Approved refunds are handled by the seller and payment provider.</p></article><article class="refund-step"><span class="step-badge">3</span><h3>Receipt</h3><p>When funds appear depends on your payment method and bank.</p></article></div></section>`;
  if (key === 'contact') return `<section class="page-hero contact-hero"><h1>Contact Us</h1><p>Our team is available to answer all your questions</p></section><section class="contact-page"><article class="contact-email-card"><span class="contact-email-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M5 11a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V11Zm2 1 17 13 17-13"/></svg></span><h2>Email</h2><p class="reference-email">support@transcashpurchase.com</p><p class="contact-note">Contact our team at this address.</p></article><div class="contact-form-preview"><label>Full name <span>*</span></label><input type="text" placeholder="Enter your full name" required><label>Email address <span>*</span></label><input type="email" placeholder="Enter your email address" required><label>Subject <span>*</span></label><select required><option value="">Select a subject</option><option>Ticket verification</option><option>Refund request</option><option>Other question</option></select><label>Message <span>*</span></label><textarea placeholder="Write your message" required></textarea><button class="contact-submit" type="button">Send message</button></div><section class="contact-faq"><h2>Frequently Asked Questions</h2><div class="contact-faq-grid"><article><h3>How can I verify a ticket?</h3><p>Check directly with the original ticket issuer using its official website or app.</p></article><article><h3>What voucher types are listed?</h3><p>Available voucher types vary by issuer.</p></article><article><h3>How long does a refund take?</h3><p>Refund eligibility and timing depend on the original seller and payment provider.</p></article><article><h3>Is my information collected here?</h3><p>You can fill in the fields, but no message is stored or sent.</p></article></div></section></section>`;
  const body = {
    acheter: `<div class="info-panel"><h2>Getting started</h2><p>In the full service, ticket availability, pricing and delivery details would be shown before you continue. Choose a partner to continue with a ticket purchase.</p><div class="inline-notice">Payments are handled securely by the selected partner.</div><div class="action-row"><button class="button button-primary">Continue <span aria-hidden="true">→</span></button><a class="button button-secondary" href="/contact">Contact support</a></div></div><div class="steps"><article class="step"><span class="step-number">01 — Browse</span><h3>Choose an event</h3><p>Review the event information and available ticket types.</p></article><article class="step"><span class="step-number">02 — Review</span><h3>Check your details</h3><p>See a clear summary before confirming your request.</p></article><article class="step"><span class="step-number">03 — Receive</span><h3>Get your tickets</h3><p>Delivery information is provided after an order is complete.</p></article></div>`,
    verification: `<div class="info-panel"><h2>How verification works</h2><p>Use the original ticket provider’s official website or app to check a ticket. Never share your full ticket code, QR code, account password, or one-time security code with someone you do not trust.</p><div class="inline-notice">Enter ticket details only on the issuer’s official website or app.</div><div class="action-row"><button class="button button-primary">Start verification <span aria-hidden="true">→</span></button><a class="button button-secondary" href="/contact">Get help</a></div></div><div class="steps"><article class="step"><span class="step-number">01 — Locate</span><h3>Find the official provider</h3><p>Use the provider’s known website or app, reached independently.</p></article><article class="step"><span class="step-number">02 — Check</span><h3>Follow their instructions</h3><p>Only enter ticket details on the official service you intended to use.</p></article><article class="step"><span class="step-number">03 — Confirm</span><h3>Contact support if needed</h3><p>Ask the original seller for help if ticket details do not match.</p></article></div>`,
    remboursement: `<div class="info-panel"><h2>Refund request guidance</h2><p>Refund eligibility depends on the terms of the original seller and event organizer. Contact the place where you purchased your ticket and keep your order confirmation available.</p><div class="inline-notice">Contact the original seller to submit a refund request.</div><div class="action-row"><button class="button button-primary">Request a refund <span aria-hidden="true">→</span></button><a class="button button-secondary" href="/contact">Contact support</a></div></div><div class="faq-list"><div class="faq-item"><button class="faq-question" aria-expanded="false"><span>Who should I contact about a refund?</span><span>+</span></button><div class="faq-answer">Contact the original ticket seller or event organizer. They can explain the applicable refund policy for your booking.</div></div><div class="faq-item"><button class="faq-question" aria-expanded="false"><span>What information should I have ready?</span><span>+</span></button><div class="faq-answer">Keep your order confirmation and purchase date handy when contacting the seller. Do not send payment card details or passwords over email or chat.</div></div><div class="faq-item"><button class="faq-question" aria-expanded="false"><span>How long does a refund take?</span><span>+</span></button><div class="faq-answer">Timing varies by seller, payment provider, and bank. The original seller can provide the most accurate estimate.</div></div></div>`,
    contact: `<div class="info-panel"><h2>How can we help?</h2><p>Choose the topic that best matches your question. Choose the support option that best matches your question.</p><div class="inline-notice">For help with a real ticket, contact the ticket seller or event organizer directly.</div></div><div class="contact-cards"><article class="contact-card"><div class="feature-icon" aria-hidden="true">?</div><h3>Ticket questions</h3><p>For delivery, event or booking questions, contact the original ticket provider.</p></article><article class="contact-card"><div class="feature-icon" aria-hidden="true">↻</div><h3>Refund information</h3><p>Check the original seller’s refund policy and order support details.</p></article></div><div class="action-row"><a class="button button-primary" href="/verification">Learn about verification <span aria-hidden="true">→</span></a><a class="button button-secondary" href="/remboursement">Refund information</a></div>`
  }[key];
  return `<section class="page-hero"><div class="eyebrow"><i class="eyebrow-dot"></i> Transcash</div><h1>${title}</h1><p>${subtitle}</p></section><section class="page-content">${body}</section>`;
}
function animateCounter(element) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || '';
  markMotionSeen(`${element.dataset.motionKey}:started`);
  const start = performance.now();
  const duration = 2200;
  const frame = now => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
    else markMotionSeen(element.dataset.motionKey);
  };
  requestAnimationFrame(frame);
}

const motionSeen = new Set();
function motionWasSeen(key) { return motionSeen.has(key); }
function markMotionSeen(key) { motionSeen.add(key); }

export function setupAnimations() {
  const items = app.querySelectorAll('.hero h1, .hero-copy, .stats-row, .feature-card, .section-heading, .quote-card, .page-hero h1, .page-hero p, .info-panel, .payment-panel, .payment-option, .verification-form, .verify-benefits h2, .steps, .step, .buy-procedure h2, .buy-section-subtitle, .procedure-card, .buy-benefits h2, .benefit-card, .contact-card, .contact-email-card, .contact-form-preview > *, .contact-faq h2, .contact-faq-grid > *, .faq-item, .refund-form-preview > *, .refund-conditions h2, .refund-process h2, .refund-process > p, .refund-step');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const routeKey = `${route()}:motion-v1`;
  const pending = [];
  items.forEach((item, index) => {
    const key = `${routeKey}:reveal:${index}`;
    item.classList.add('reveal');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 60}ms`);
    if (motionWasSeen(key) || reducedMotion) {
      item.classList.add('is-visible');
      markMotionSeen(key);
    } else pending.push([item, key]);
  });
  const counters = [...app.querySelectorAll('[data-count]')];
  counters.forEach((counter, index) => {
    counter.dataset.motionKey = `${routeKey}:counter:${index}`;
    const complete = reducedMotion || motionWasSeen(counter.dataset.motionKey) || motionWasSeen(`${counter.dataset.motionKey}:started`);
    counter.textContent = complete ? `${counter.dataset.count}${counter.dataset.suffix || ''}` : `0${counter.dataset.suffix || ''}`;
    if (complete) markMotionSeen(counter.dataset.motionKey);
  });
  if (reducedMotion || !('IntersectionObserver' in window)) {
    pending.forEach(([item, key]) => { item.classList.add('is-visible'); markMotionSeen(key); });
    counters.forEach(counter => { counter.textContent = `${counter.dataset.count}${counter.dataset.suffix || ''}`; markMotionSeen(counter.dataset.motionKey); });
    return;
  }
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      markMotionSeen(entry.target.dataset.motionKey);
      revealObserver.unobserve(entry.target);
    });
  }, {threshold: 0.08, rootMargin: '0px 0px 80px 0px'});
  pending.forEach(([item, key]) => { item.dataset.motionKey = key; revealObserver.observe(item); });
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (!motionWasSeen(entry.target.dataset.motionKey)) animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, {threshold: 0.35});
  counters.filter(counter => !motionWasSeen(counter.dataset.motionKey)).forEach(counter => counterObserver.observe(counter));
}

export function applyFrench(key) {
  const set = (selector, value) => { const node = app.querySelector(selector); if (node) node.textContent = value; };
  const setMany = (selector, values) => app.querySelectorAll(selector).forEach((node, index) => { if (values[index] !== undefined) node.textContent = values[index]; });
  const setLabels = (selector, values) => app.querySelectorAll(selector).forEach((label, index) => {
    const node = [...label.childNodes].find(child => child.nodeType === Node.TEXT_NODE);
    if (node && values[index] !== undefined) node.nodeValue = `${values[index]} `;
  });
  const setInputPlaceholders = (selector, values) => app.querySelectorAll(selector).forEach((input, index) => { if (values[index] !== undefined) input.placeholder = values[index]; });
  const setButtonText = (selector, values) => app.querySelectorAll(selector).forEach((button, index) => {
    if (values[index] === undefined) return;
    const textNode = [...button.childNodes].reverse().find(child => child.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = values[index]; else button.append(document.createTextNode(values[index]));
  });

  if (key === 'home') {
    set('.hero h1', 'Bienvenue sur notre plateforme de billets sécurisée');
    app.querySelector('.hero h1').innerHTML = 'Bienvenue sur notre plateforme de billets <span>sécurisée</span>';
    set('.hero-copy', 'Vérifiez vos billets et demandez un remboursement en toute sécurité.');
    setMany('.stats-row span', ['Billets vérifiés', 'Satisfaction client', 'Assistance disponible']);
    const features = [['Sécurisé','Protection de vos données personnelles avec un chiffrement de bout en bout'],['Rapide','Traitement en quelques minutes grâce à une technologie avancée'],['Assistance','Aide par chat, e-mail et téléphone, 24 h/24 et 7 j/7']];
    app.querySelectorAll('.feature-card').forEach((card, index) => { card.querySelector('h3').textContent=features[index][0]; card.querySelector('p').textContent=features[index][1]; });
    set('.sample-note','Statistiques et témoignages de nos clients.');
    set('.section-heading h2','Les avis de nos clients'); set('.section-heading p','Découvrez les expériences de nos utilisateurs');
    setMany('.quote-card blockquote',["« Service exceptionnel ! Mon remboursement a été traité en moins de 24 heures. Je recommande ! »","« L’interface est intuitive et la vérification est très simple. Un gain de temps considérable. »","« Le service client est réactif et professionnel. Mon problème a été résolu rapidement. »"]);
    setMany('.quote-card small',['Utilisateur depuis 2022','Utilisateur depuis 2021','Utilisateur depuis 2023']);
  } else if (key === 'acheter') {
    set('.purchase-hero h1','Acheter votre billet');
    const intro=app.querySelector('.purchase-hero p'); if(intro) intro.innerHTML='Choisissez une plateforme de paiement pour cet aperçu d’achat de billet <span>sécurisé</span>';
    set('.payment-panel h2','Plateformes de paiement partenaires');
    set('.payment-subtitle','Choisissez une plateforme pour l’aperçu de cet achat de billet');
    setButtonText('.payment-option',['Acheter mon billet - Eneba','Acheter mon billet - Refilled','Acheter mon billet - Carte Directe','Acheter mon billet - Recharge']);
    set('.buy-procedure h2','Après l’achat'); set('.buy-section-subtitle','Suivez ces étapes pour vérifier et utiliser votre billet');
    setMany('.procedure-card h3',['Finaliser votre achat','Revenir sur notre plateforme','Vérifier l’authenticité','Utiliser votre billet']);
    setMany('.procedure-card p',['Choisissez une option sur le site officiel du partenaire. Cet aperçu ne traite aucun achat.','Après confirmation du fournisseur, consultez l’émetteur original du billet pour connaître la suite.','Seul l’émetteur du billet peut en confirmer l’authenticité. Cette maquette n’accepte aucun code.','Suivez les instructions de l’émetteur une fois votre billet confirmé.']);
    set('.buy-benefits h2','Pourquoi choisir notre plateforme ?');
    setMany('.buy-benefits .benefit-card h3',['Sécurité','Activation','Assistance','Authenticité du billet']);
    setMany('.buy-benefits .benefit-card p',['Utilisez les pages de paiement et de billet officielles du fournisseur.','La disponibilité et l’activation dépendent de l’émetteur et du prestataire de paiement.','Pour toute question sur une commande, contactez le vendeur ou l’organisateur.','Seul l’émetteur original peut confirmer qu’un billet est authentique.']);
  } else if (key === 'verification') {
    set('.verification-hero h1','Vérification de billet'); set('.verification-hero p','Choisissez un type de billet et un montant pour voir les conseils de vérification.');
    const notice=app.querySelector('.verification-form .inline-notice'); if(notice) notice.innerHTML='<strong>Conseil de sécurité.</strong> N’entrez jamais votre code PIN sur un site tiers. Consultez le site officiel de l’émetteur pour vérifier votre voucher.';
    setLabels('.verification-form > label',['Type de billet','Montant','Code du billet','Adresse e-mail']);
    setLabels('.hide-code-row label',['Masquer le code ?']);
    set('.hide-code-row small','Saisie possible');
    set('#voucher-type option:first-child','Choisir un type'); set('#voucher-amount option:first-child','Choisir un montant'); set('#hide-code option:first-child','Non');
    setInputPlaceholders('.verification-form input',['Saisissez votre code','Saisissez votre adresse e-mail']);
    set('.code-safety-note','Vous pouvez remplir ces champs. Les informations saisies ne sont ni enregistrées ni envoyées.');
    set('.verification-submit','Voir les conseils de sécurité');
    set('#verification-result','Pour vérifier un voucher, consultez directement le site ou l’application officielle de son émetteur. Ne partagez votre code avec personne.');
    set('.verify-benefits h2','Pourquoi vérifier votre billet ?');
    setMany('.verify-benefits .benefit-card h3',['Protection contre la fraude','Gain de temps','Protection du voucher','Résultat fiable']);
    setMany('.verify-benefits .benefit-card p',['Vérifiez votre voucher sur le site officiel de son émetteur.','Suivez les étapes publiées par l’émetteur.','Gardez vos codes et PIN confidentiels.','Seul l’émetteur peut confirmer la validité d’un voucher.']);
  } else if (key === 'remboursement') {
    set('.refund-hero h1','Demande de remboursement'); set('.refund-hero p','Consultez les informations nécessaires pour une demande de remboursement.');
    const notice=app.querySelector('.refund-form-preview .inline-notice'); if(notice) notice.innerHTML='<strong>À savoir.</strong> Contactez le vendeur d’origine pour transmettre votre demande de remboursement.';
    setLabels('.refund-form-preview > label',['Nom complet','Numéro de téléphone','Type de billet','Montant','Code du billet','Date d’achat','Motif du remboursement','Adresse e-mail']);
    setInputPlaceholders('.refund-form-preview input',['Saisissez votre nom complet','Saisissez votre numéro de téléphone','Saisissez le code du billet','','Saisissez votre adresse e-mail']);
    setInputPlaceholders('.refund-form-preview textarea',['Expliquez votre demande de remboursement']);
    set('.refund-form-preview select:first-of-type option:first-child','Choisir un type'); set('.refund-form-preview select:nth-of-type(2) option:first-child','Choisir un montant');
    set('.refund-submit','Envoyer la demande');
    set('.refund-conditions h2','Conditions de remboursement');
    setMany('.refund-conditions .benefit-card h3',['Délai de remboursement','Preuve d’achat','Billet inutilisé','Confirmation de l’émetteur']);
    setMany('.refund-conditions .benefit-card p',['Consultez le délai indiqué dans la politique du vendeur original.','Conservez la confirmation de commande ou le reçu du vendeur.','L’éligibilité dépend des conditions du vendeur et de l’utilisation du billet.','Seul l’émetteur original peut confirmer la validité du billet.']);
    set('.refund-process h2','Délais de traitement'); set('.refund-process > p','Les délais dépendent du vendeur, du prestataire de paiement et de votre banque.');
    setMany('.refund-step h3',['Vérification','Traitement','Réception']);
    setMany('.refund-step p',['Le vendeur original examine la demande selon ses conditions.','Les remboursements approuvés sont traités par le vendeur et le prestataire de paiement.','Le délai d’apparition des fonds dépend du moyen de paiement et de la banque.']);
    setMany('.faq-question span:first-child',['Qui contacter pour un remboursement ?','Quelles informations préparer ?','Combien de temps prend un remboursement ?']);
    setMany('.faq-answer',['Contactez le vendeur ou l’organisateur d’origine pour connaître les conditions applicables à votre réservation.','Gardez votre confirmation de commande et la date d’achat à portée de main. Ne transmettez pas vos données bancaires ni vos mots de passe.','Le délai varie selon le vendeur, le prestataire de paiement et la banque. Le vendeur pourra vous donner une estimation.']);
  } else if (key === 'contact') {
    set('.contact-hero h1','Contactez-nous'); set('.contact-hero p','Notre équipe est disponible pour répondre à vos questions');
    set('.contact-email-card h2','E-mail'); set('.contact-email-card .contact-note','Contactez notre équipe à cette adresse.');
    const notice=app.querySelector('.contact-form-preview .inline-notice'); if(notice) notice.innerHTML='<strong>À savoir.</strong> Utilisez l’adresse e-mail ci-dessus pour contacter notre équipe.';
    setLabels('.contact-form-preview > label',['Nom complet','Adresse e-mail','Sujet','Message']);
    setInputPlaceholders('.contact-form-preview input',['Saisissez votre nom complet','Saisissez votre adresse e-mail']);
    set('.contact-form-preview select option:first-child','Choisir un sujet');
    setMany('.contact-form-preview select option',['Choisir un sujet','Vérification de billet','Demande de remboursement','Autre question']);
    setInputPlaceholders('.contact-form-preview textarea',['Saisissez votre message']);
    set('.contact-submit','Envoyer le message'); set('.contact-faq h2','Questions fréquentes');
    setMany('.contact-faq-grid h3',['Comment vérifier un billet ?','Quels types de vouchers sont indiqués ?','Combien de temps prend un remboursement ?','Mes informations sont-elles recueillies ici ?']);
    setMany('.contact-faq-grid p',['Vérifiez directement auprès de l’émetteur original, sur son site ou son application officielle.','Les types de vouchers disponibles dépendent de leur émetteur.','L’éligibilité et le délai dépendent du vendeur original et du prestataire de paiement.','Vous pouvez remplir les champs, mais aucun message n’est enregistré ni envoyé.']);
  }
  const footerText=document.querySelector('.site-footer > p'); if(footerText) footerText.textContent='Les billets en toute simplicité. Une assistance à vos côtés.';
  const footerSmall=document.querySelector('.site-footer > small'); if(footerSmall){const year=footerSmall.querySelector('#year')?.textContent || new Date().getFullYear();footerSmall.innerHTML=`© <span id="year">${year}</span> Transcash`;}
}



