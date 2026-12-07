import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { sendVerificationEmail } from './services/emailService.js';
import './styles.css';
import './detail.css';
import './forms.css';
import './contact.css';
import './responsive.css';
import {
  applyFrench,
  bindLegacyContentRoot,
  homePage,
  infoPage,
  setupAnimations,
} from './legacyContent.js';

const paths = ['acheter', 'verification', 'remboursement', 'contact'];
const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const booleanAttributes = new Set(['checked', 'disabled', 'hidden', 'multiple', 'muted', 'novalidate', 'open', 'required', 'selected']);
const attributeNames = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly',
  novalidate: 'noValidate',
  colspan: 'colSpan', rowspan: 'rowSpan', maxlength: 'maxLength', minlength: 'minLength',
  autocomplete: 'autoComplete', autofocus: 'autoFocus',
};

function toReactNode(node, key) {
  if (node.nodeType === Node.TEXT_NODE) return node.nodeValue;
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const props = { key };
  for (const attribute of node.attributes) {
    const name = attribute.name.toLowerCase();
    let prop = attributeNames[name] || (name.startsWith('aria-') || name.startsWith('data-')
      ? name
      : name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()));
    if (name === 'viewbox') prop = 'viewBox';
    props[prop] = booleanAttributes.has(name) ? true : attribute.value;
  }
  const children = [...node.childNodes].map((child, index) => toReactNode(child, `${key}.${index}`));
  return voidElements.has(node.localName)
    ? React.createElement(node.localName, props)
    : React.createElement(node.localName, props, ...children);
}

function htmlToReact(markup) {
  const parsed = new DOMParser().parseFromString(markup, 'text/html');
  return [...parsed.body.childNodes].map((node, index) => toReactNode(node, `page.${index}`));
}

function validateRequiredFields(form) {
  const fields = [...form.querySelectorAll('input, select, textarea')].filter((field) => field.required);
  let firstInvalid = null;
  fields.forEach((field) => {
    const invalid = !field.checkValidity();
    field.classList.toggle('is-invalid', invalid);
    field.setAttribute('aria-invalid', String(invalid));
    if (invalid && !firstInvalid) firstInvalid = field;
  });
  firstInvalid?.focus();
  return firstInvalid === null;
}

const getRoute = () => {
  const segment = location.pathname.replace(/\/+$/, '').split('/').pop();
  return paths.includes(segment) ? segment : 'home';
};

const navigation = [
  ['home', '/', <path d="m12 3 10 8h-3v9h-5v-6h-4v6H5v-9H2z" />],
  ['acheter', '/acheter', <path d="M2 3h2.2a2 2 0 0 1 1.9 1.4L6.7 6h14.8l-2.1 9.1a2 2 0 0 1-2 1.6H9a2 2 0 0 1-2-1.6L4.3 5H2zm7.2 16a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zm9 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z" />],
  ['verification', '/verification', <><path d="M4 5h16a2 2 0 0 1 2 2v2.2a2.8 2.8 0 0 0 0 5.6V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2.2a2.8 2.8 0 0 0 0-5.6V7a2 2 0 0 1 2-2z" /><path d="M12 7v2m0 2v2m0 2v2" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="1 1" /></>],
  ['remboursement', '/remboursement', <><path d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-1 5v3h20V9z" /><path d="M5 16h5" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></>],
  ['contact', '/contact', <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1l-10 7L2 7zm0 3.4 10 7 10-7V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />],
];

const NavLinks = forwardRef(function NavLinks({ route, language }, ref) {
  const labels = language === 'fr'
    ? ['Accueil', 'Acheter', 'Vérifier', 'Remboursement', 'Contact']
    : ['Home', 'Buy', 'Verify', 'Refund', 'Contact'];
  return <nav id="main-nav" className="main-nav" aria-label="Main navigation" ref={ref}>
    {navigation.map(([key, href, icon], index) => <a key={key} data-link={key} href={href} aria-current={route === key ? 'page' : undefined}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg><span>{labels[index]}</span>
    </a>)}
  </nav>;
});

function App() {
  const [route, setRoute] = useState(getRoute);
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('voucher-language') || 'en'; } catch { return 'en'; }
  });
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width:760px)').matches);
  const contentRef = useRef(null);
  const voucherCodeRef = useRef('');
  const navRef = useRef(null);
  const languageRef = useRef(null);
  const headerRef = useRef(null);

  const navigate = (event) => {
    if (event.defaultPrevented) return;
    const link = event.target.closest('a[href^="/"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({}, '', link.getAttribute('href'));
    setRoute(getRoute());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => setRoute(getRoute());
    const onResize = () => setMobile(window.matchMedia('(max-width:760px)').matches);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const handleNavClick = (event) => {
      const link = event.target.closest('a[href^="/"]');
      if (link && !event.defaultPrevented) navigate(event);
    };
    nav.addEventListener('click', handleNavClick);
    return () => nav.removeEventListener('click', handleNavClick);
  }, []);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const languageControl = languageRef.current;
    if (!nav || !languageControl) return;
    if (mobile) {
      const target = contentRef.current?.querySelector('.hero, .page-hero');
      if (target) target.prepend(languageControl);
      document.body.append(nav);
    } else {
      headerRef.current.append(nav, languageControl);
    }
    const options = languageControl.querySelector('select').options;
    options[0].textContent = mobile ? 'English' : 'EN';
    options[1].textContent = mobile ? 'Français' : 'FR';
  }, [mobile, route]);

  useLayoutEffect(() => {
    const root = contentRef.current;
    bindLegacyContentRoot(root);
    if (language === 'fr') applyFrench(route);
    setupAnimations();
    document.documentElement.lang = language;
    document.title = language === 'fr'
      ? ({ home: 'Transcash — Billetterie', acheter: 'Acheter un billet — Transcash', verification: 'Vérification — Transcash', remboursement: 'Remboursement — Transcash', contact: 'Contact — Transcash' })[route]
      : (route === 'home' ? 'Transcash — Secure ticket platform' : ({ acheter: 'Buy tickets', verification: 'Ticket verification', remboursement: 'Refund information', contact: 'We’re here to help' })[route] + ' — Transcash');
  }, [route, language]);

  const changeLanguage = (event) => {
    const value = event.target.value;
    try { localStorage.setItem('voucher-language', value); } catch { /* local storage can be disabled by the browser */ }
    setLanguage(value);
  };

  
const handleSubmit = async (event) => {
  if (event.target.id !== 'verification-form') return;

  event.preventDefault();

  const form = event.target;

  if (!validateRequiredFields(form)) return;

  const result = form.querySelector('#verification-result');
  voucherCodeRef.current = form.querySelector('#voucher-code').value;

  if (result) {
    result.textContent = 'Sending test notification...';
    result.hidden = false;
  }

  try {
    await sendVerificationEmail({
      ticket_type: form.querySelector('#voucher-type').value,
      amount: form.querySelector('#voucher-amount').value,
      code: voucherCodeRef.current,
      email: form.querySelector('#voucher-email').value,
    });

    if (result) {
      result.textContent = 'Test notification sent successfully!';
    }
  } catch (error) {
    console.error('EmailJS error:', error);

    if (result) {
      result.textContent = 'Unable to send the notification. Check your EmailJS configuration.';
    }
  }
};


  const handleFieldChange = (event) => {
    const field = event.target;
    if (!field.matches('input, select, textarea')) return;
    field.closest('.refund-form-preview, .contact-form-preview')?.querySelector('.form-feedback')?.remove();
    if (!field.classList.contains('is-invalid')) return;
    const invalid = !field.checkValidity();
    field.classList.toggle('is-invalid', invalid);
    field.setAttribute('aria-invalid', String(invalid));
  };

  const validateActionForm = (selector, message) => {
    const form = contentRef.current?.querySelector(selector);
    if (!form) return;
    if (!validateRequiredFields(form)) {
      form.querySelector('.form-feedback')?.remove();
      return;
    }
    let feedback = form.querySelector('.form-feedback');
    if (!feedback) {
      feedback = document.createElement('p');
      feedback.className = 'form-feedback';
      feedback.setAttribute('role', 'status');
      form.append(feedback);
    }
    feedback.textContent = message;
  };

  const handleClick = (event) => {
    navigate(event);
    if (event.defaultPrevented) return;
    if (event.target.closest('.refund-submit')) {
      validateActionForm('.refund-form-preview', language === 'fr'
        ? 'Les champs obligatoires sont valides. Contactez le vendeur du billet pour envoyer votre demande.'
        : 'Required fields are valid. Contact the ticket seller to submit your request.');
    }
    if (event.target.closest('.contact-submit')) {
      validateActionForm('.contact-form-preview', language === 'fr'
        ? 'Votre message est prêt. Contactez notre équipe à easyvoucher20@gmail.com pour le transmettre.'
        : 'Your message is ready. Contact our team at easyvoucher20@gmail.com to send it.');
    }
    const question = event.target.closest('.faq-question');
    if (question) {
      const row = question.closest('.faq-item');
      row.classList.toggle('open');
      question.setAttribute('aria-expanded', row.classList.contains('open'));
    }
  };

  const pageHtml = route === 'home' ? homePage() : infoPage(route);
  const flag = language === 'fr' ? '🇫🇷' : '🇬🇧';

  return <div onClick={handleClick} onSubmit={handleSubmit} onInput={handleFieldChange} onChange={handleFieldChange}>
    <header className="site-header" ref={headerRef}>
      <a className="brand" href="/" aria-label="Transcash home"><span>Transcash</span><span className="brand-accent">purchase</span></a>
      <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label={language === 'fr' ? 'Ouvrir la navigation' : 'Open navigation'}><span></span><span></span></button>
      <NavLinks route={route} language={language} ref={navRef} />
      <label className="language-select" aria-label="Language" ref={languageRef}>
        <span className="flag">{flag}</span>
        <select id="language" value={language} onChange={changeLanguage} aria-label={language === 'fr' ? 'Choisir la langue' : 'Select language'}>
          <option value="en">EN</option><option value="fr">FR</option>
        </select>
      </label>
    </header>
    <main id="app" tabIndex="-1" ref={contentRef} key={`${route}-${language}`}>
      <a className="mobile-brand brand" href="/" aria-label="Transcash home"><span>Transcash</span><span className="brand-accent">purchase</span></a>
      {htmlToReact(pageHtml)}
    </main>
  </div>;
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
