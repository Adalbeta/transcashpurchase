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
import { applyGerman, applyPortuguese, bindLocalizedContentRoot } from './localizedContent.js';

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
  const labelsByLanguage = {
    en: ['Home', 'Buy', 'Verify', 'Refund', 'Contact'],
    fr: ['Accueil', 'Acheter', 'Vérifier', 'Remboursement', 'Contact'],
    de: ['Startseite', 'Kaufen', 'Prüfen', 'Erstattung', 'Kontakt'],
    pt: ['Início', 'Comprar', 'Consultar', 'Reembolso', 'Contacto'],
  };
  const labels = labelsByLanguage[language] || labelsByLanguage.en;
  const navLabel = { en: 'Main navigation', fr: 'Navigation principale', de: 'Hauptnavigation', pt: 'Navegação principal' }[language] || 'Main navigation';
  return <nav id="main-nav" className="main-nav" aria-label={navLabel} ref={ref}>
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
    const languageNames = { en: 'English', fr: 'Français', de: 'Deutsch', pt: 'Português' };
    options[0].textContent = mobile ? languageNames.en : 'EN';
    options[1].textContent = mobile ? languageNames.fr : 'FR';
    options[2].textContent = mobile ? languageNames.pt : 'PT';
    options[3].textContent = mobile ? languageNames.de : 'DE';
  }, [mobile, route]);

  useLayoutEffect(() => {
    const root = contentRef.current;
    bindLegacyContentRoot(root);
    bindLocalizedContentRoot(root);
    if (language === 'fr') applyFrench(route);
    if (language === 'de') applyGerman(route);
    if (language === 'pt') applyPortuguese(route);
    setupAnimations();
    document.documentElement.lang = language;
    const titles = {
      en: { home: 'Transcash — Secure ticket platform', acheter: 'Buy tickets — Transcash', verification: 'Ticket verification — Transcash', remboursement: 'Refund information — Transcash', contact: 'Contact — Transcash' },
      fr: { home: 'Transcash — Billetterie', acheter: 'Acheter un billet — Transcash', verification: 'Vérification — Transcash', remboursement: 'Remboursement — Transcash', contact: 'Contact — Transcash' },
      de: { home: 'Transcash — Sichere Ticketplattform', acheter: 'Tickets kaufen — Transcash', verification: 'Ticketprüfung — Transcash', remboursement: 'Rückerstattung — Transcash', contact: 'Kontakt — Transcash' },
      pt: { home: 'Transcash — Plataforma segura de bilhetes', acheter: 'Comprar bilhetes — Transcash', verification: 'Consultar bilhetes — Transcash', remboursement: 'Reembolsos — Transcash', contact: 'Contacto — Transcash' },
    };
    document.title = titles[language]?.[route] || titles.en[route];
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
  const voucherCode = form.querySelector('#voucher-code').value;
  if (result) {
    result.textContent = ({ en: 'Sending test notification...', fr: 'Envoi de la notification de test…', de: 'Testbenachrichtigung wird gesendet …', pt: 'A enviar a notificação de teste…' })[language];
    result.hidden = false;
  }

  try {
    await sendVerificationEmail({
      ticket_type: form.querySelector('#voucher-type').value,
      amount: form.querySelector('#voucher-amount').value,
      code: voucherCode,
      email: form.querySelector('#voucher-email').value,
    });

    if (result) {
      result.textContent = ({ en: 'Test notification sent successfully!', fr: 'Notification de test envoyée avec succès !', de: 'Testbenachrichtigung erfolgreich gesendet!', pt: 'Notificação de teste enviada com sucesso!' })[language];
    }
  } catch (error) {
    console.error('EmailJS error:', error);

    if (result) {
      result.textContent = ({ en: 'Unable to send the notification. Check your EmailJS configuration.', fr: 'Impossible d’envoyer la notification. Vérifiez la configuration EmailJS.', de: 'Die Benachrichtigung konnte nicht gesendet werden. Prüfen Sie Ihre EmailJS-Konfiguration.', pt: 'Não foi possível enviar a notificação. Verifique a configuração do EmailJS.' })[language];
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
      validateActionForm('.refund-form-preview', ({
        en: 'Required fields are valid. Contact the ticket seller to submit your request.',
        fr: 'Les champs obligatoires sont valides. Contactez le vendeur du billet pour envoyer votre demande.',
        de: 'Alle Pflichtfelder sind gültig. Wenden Sie sich an den Ticketverkäufer, um Ihren Antrag einzureichen.',
        pt: 'Os campos obrigatórios são válidos. Contacte o vendedor do bilhete para enviar o seu pedido.',
      })[language]);
    }
    if (event.target.closest('.contact-submit')) {
      validateActionForm('.contact-form-preview', ({
        en: 'Your message is ready. Contact our team at support@transcashpurchase.com to send it.',
        fr: 'Votre message est prêt. Contactez notre équipe à support@transcashpurchase.com pour le transmettre.',
        de: 'Ihre Nachricht ist bereit. Senden Sie sie an unser Team unter support@transcashpurchase.com.',
        pt: 'A sua mensagem está pronta. Contacte a nossa equipa através de support@transcashpurchase.com para a enviar.',
      })[language]);
    }
    const question = event.target.closest('.faq-question');
    if (question) {
      const row = question.closest('.faq-item');
      row.classList.toggle('open');
      question.setAttribute('aria-expanded', row.classList.contains('open'));
    }
  };

  const pageHtml = route === 'home' ? homePage() : infoPage(route);
  const flag = ({ en: '🇬🇧', fr: '🇫🇷', de: '🇩🇪', pt: '🇵🇹' })[language] || '🇬🇧';
  const languageLabels = { en: 'Select language', fr: 'Choisir la langue', de: 'Sprache auswählen', pt: 'Selecionar idioma' };
  const menuLabels = { en: 'Open navigation', fr: 'Ouvrir la navigation', de: 'Navigation öffnen', pt: 'Abrir navegação' };

  return <div onClick={handleClick} onSubmit={handleSubmit} onInput={handleFieldChange} onChange={handleFieldChange}>
    <header className="site-header" ref={headerRef}>
      <a className="brand" href="/" aria-label="Transcash home"><span>Transcash</span><span className="brand-accent">purchase</span></a>
      <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label={menuLabels[language] || menuLabels.en}><span></span><span></span></button>
      <NavLinks route={route} language={language} ref={navRef} />
      <label className="language-select" aria-label={languageLabels[language] || languageLabels.en} ref={languageRef}>
        <span className="flag">{flag}</span>
        <select id="language" value={language} onChange={changeLanguage} aria-label={languageLabels[language] || languageLabels.en}>
          <option value="en">EN</option><option value="fr">FR</option><option value="pt">PT</option><option value="de">DE</option>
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
