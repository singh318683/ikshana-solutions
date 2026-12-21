import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import { auth, db } from './firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, doc, setDoc, updateDoc, deleteDoc, addDoc, getDocs } from 'firebase/firestore';
import { APPS_CATALOG } from './appsData';
import { buildCaseStudies } from './caseStudies';

const BOOKING_URL = 'https://calendly.com/ikshana-solutions/free-20-minute-call';

const WHATSAPP_URL = 'https://wa.me/18474450692?text=Hi%20Ikshana%2C%20I%27d%20like%20to%20talk%20about%20a%20project';

const FILTER_ORDER = [
  'Spiritual & Astrology',
  'Languages',
  'Learning',
  'Games & Utilities',
];

function buildFilters(apps) {
  const seen = new Set();
  apps.forEach((app) => {
    const category = String(app.category || '').trim();
    if (category) seen.add(category);
  });
  const ordered = FILTER_ORDER.filter((label) => seen.has(label));
  const extras = [...seen].filter((label) => !FILTER_ORDER.includes(label));
  return ['All', ...ordered, ...extras];
}

const APP_FILTERS = buildFilters(APPS_CATALOG);
const CASE_STUDIES = buildCaseStudies(APPS_CATALOG);
const SHIPPED_APP_COUNT = APPS_CATALOG.length;

const PRIVACY_PAGES = [
  { href: '/privacy-vedic-math.html', label: 'Vedic Math privacy' },
  { href: '/privacy.html', label: 'Vedic Math privacy (short)' },
  { href: '/privacy-mathquest.html', label: 'MathQuest privacy' },
  { href: '/privacy-parking-radar.html', label: 'Parking Radar privacy' },
  { href: '/privacy-vikiran.html', label: 'Vikiran privacy' },
];

const PILLARS = [
  {
    id: 'our-apps',
    title: 'Our apps',
    desc: 'Consumer apps we design, build and publish ourselves.',
    points: [
      'Culture, astrology, languages and learning',
      'Live on the App Store and Google Play',
      'The same people who take on client work',
      `${SHIPPED_APP_COUNT} shipped, and we keep building`,
    ],
    href: '#apps',
    link: 'Our apps',
  },
  {
    id: 'development',
    title: 'App and web development',
    desc: 'Websites and mobile apps for businesses that need something built.',
    points: [
      'Custom software shaped around the work',
      'Sites and apps, from one page to a full product',
      'Integration, data and process automation',
      'Cloud and infrastructure you can keep',
    ],
    href: '#services',
    link: 'See development',
  },
  {
    id: 'consulting',
    title: 'Consulting and staffing',
    desc: 'Advice when you need a direction, and developers when you need more hands.',
    points: [
      'Software consulting and technical advisory',
      'Architecture, tools and what not to build',
      'Dedicated or contract developers',
      'Staff augmentation for a team that is short',
    ],
    href: '#contact',
    link: 'Talk to us',
  },
];

const WEBSITE_TIERS = [
  {
    name: 'Starter',
    price: '$499',
    note: 'one-time',
    features: ['Single-page site', 'Mobile responsive', '1 revision round', 'Delivered in about a week'],
    highlight: false,
  },
  {
    name: 'Professional',
    price: '$1,499',
    note: 'one-time',
    features: ['Up to 5 pages', 'Contact form', 'Basic SEO setup', '3 revision rounds'],
    highlight: true,
  },
  {
    name: 'Business',
    price: '$2,999+',
    note: 'starting at',
    features: ['Custom design', 'CMS / admin panel', 'Unlimited pages', 'Ongoing support'],
    highlight: false,
  },
];

const APP_TIERS = [
  {
    name: 'Starter App',
    price: '$2,999',
    note: 'one-time',
    features: ['Single platform (iOS or Android)', 'Up to 5 screens', 'Basic UI/UX design', '2 revision rounds'],
    highlight: false,
  },
  {
    name: 'Professional App',
    price: '$5,999',
    note: 'one-time',
    features: ['iOS and Android', 'Up to 12 screens', 'Backend / API integration', 'Store submission'],
    highlight: true,
  },
  {
    name: 'Enterprise App',
    price: '$9,999+',
    note: 'starting at',
    features: ['Custom architecture', 'Admin dashboard and analytics', 'Notifications, payments, auth', 'Ongoing maintenance'],
    highlight: false,
  },
];

const PROCESS_STEPS = [
  {
    number: '1',
    title: 'Free discovery call',
    time: '20 minutes',
    body: 'We learn your goals and say honestly whether we\u2019re the right fit.',
  },
  {
    number: '2',
    title: 'Proposal',
    time: 'Within 2 to 3 days',
    body: 'Fixed scope, price and timeline in writing.',
  },
  {
    number: '3',
    title: 'Design and build',
    time: '2 to 8 weeks depending on scope',
    body: 'Weekly updates and a preview link you can try.',
  },
  {
    number: '4',
    title: 'Launch and support',
    time: 'Launch, then 30 days',
    body: 'We publish to the web, App Store or Google Play, then 30 days of free bug fixes.',
  },
];

const PROCESS_FAQ = [
  {
    question: 'How do payments work?',
    answer: '50% upfront to start, 50% at launch. Larger projects can be split into milestones. We accept bank transfer and PayPal.',
  },
  {
    question: 'Who owns the code and the app?',
    answer: 'You do. Once the final payment is made, the source code, designs and the store and hosting accounts are yours.',
  },
  {
    question: 'What happens after launch?',
    answer: '30 days of free bug fixes, then optional monthly support and maintenance plans.',
  },
  {
    question: 'How long does a project take?',
    answer: 'A simple website takes about 1 to 2 weeks, and most mobile apps take 3 to 8 weeks. You\u2019ll get a firm timeline in the proposal.',
  },
  {
    question: 'Do you work with clients outside the US?',
    answer: 'Yes. We work with businesses in the US, India and elsewhere, over video calls, email and WhatsApp.',
  },
];

const SKILLS = [
  'Android App Development',
  'WordPress',
  'Mobile App Development',
  'iOS Development',
  'React Native',
  'Landing Page',
  'App Store Optimization',
  'Web Development',
  'Expo.io',
  'TypeScript',
  'Supabase',
];

const FOCUS_AREAS = [
  {
    title: 'Culture and spirituality',
    desc: 'Calendars, vrat, Vedas and Vaastu for daily practice.',
  },
  {
    title: 'Astrology',
    desc: 'Kundli, horoscope and panchang, explained in plain words.',
  },
  {
    title: 'Language learning',
    desc: 'Spoken Punjabi, Gujarati, Bengali, Tamil and Telugu.',
  },
  {
    title: 'Education',
    desc: 'Vedic math, children’s math, and learning by ear.',
  },
  {
    title: 'Utilities',
    desc: 'Small tools for ordinary days, like finding the car.',
  },
];

// Client websites shown in the Websites section, directly below the Apps catalog.
const CLIENT_WEBSITES = [
  {
    id: 'art-by-anuprita',
    name: 'Art by Anuprita',
    tagline: 'Gallery and studio site for artist Anuprita Khare',
    desc: 'A gallery and studio website for multidisciplinary artist Anuprita Khare and her Indian folk paintings, made with natural pigments and handmade materials. It includes a gallery of original works for sale, an art forms map, a weekly Art of the Week feature, a studio journal, book reviews and a commission request form.',
    tags: ['Client website', 'Art gallery', 'Commissions', 'Journal'],
    url: 'https://www.artbyanuprita.com',
    image: '/websites/art-by-anuprita.jpg',
  },
];

const DEFAULT_PRODUCTS = [
  {
    id: 'farmsense',
    icon: '🌱',
    name: 'FarmSense',
    tagline: 'Know your farm, before it\'s too late',
    desc: 'LoRa-powered environmental monitoring for farms, greenhouses and rural enterprises. One gateway covers up to 10 miles of open terrain — connecting soil, weather, and air quality sensors to a live dashboard with zero cellular dependency.',
    tags: ['LoRa Long Range', 'Real-Time Alerts', '5-Year Battery Life'],
    ctaText: 'Get Started',
    ctaLink: '#contact',
  },
];

function appInitials(name) {
  const parts = String(name || '')
    .replace(/[/:]/g, ' ')
    .split(/\s+/)
    .filter((word) => word && !['a', 'an', 'the', 'and', '&'].includes(word.toLowerCase()));
  if (!parts.length) return 'I';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function asTags(tags) {
  if (Array.isArray(tags)) return tags.map((tag) => String(tag).trim()).filter(Boolean);
  if (typeof tags === 'string') return tags.split(',').map((tag) => tag.trim()).filter(Boolean);
  return [];
}

function normalizeProduct(id, data) {
  return {
    id,
    icon: data.icon || '',
    name: data.name || '',
    tagline: data.tagline || '',
    desc: data.desc || '',
    tags: asTags(data.tags),
    ctaText: data.ctaText || '',
    ctaLink: data.ctaLink || '',
  };
}

function isPublicProduct(product) {
  const name = String(product?.name || '').trim();
  const tagline = String(product?.tagline || '').trim();
  const desc = String(product?.desc || '').trim();
  if (!name || name.toLowerCase() === 'new product') return false;
  if (!tagline || !desc) return false;
  return true;
}

function isImageIcon(icon) {
  return typeof icon === 'string' && /^https?:\/\//i.test(icon.trim());
}

function AppIcon({ name, iconUrl, eager = false }) {
  const [failed, setFailed] = useState(false);
  const src = String(iconUrl || '').trim();

  if (!src || failed) {
    return (
      <span className="app-icon app-icon--fallback" aria-hidden="true">
        {appInitials(name)}
      </span>
    );
  }

  return (
    <span className="app-icon">
      <img
        src={src}
        alt=""
        width="64"
        height="64"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        onLoad={(event) => {
          const img = event.currentTarget;
          if (img.naturalWidth < 2 || img.naturalHeight < 2) setFailed(true);
        }}
      />
    </span>
  );
}

function Wordmark() {
  return (
    <a href="#top" className="wordmark" aria-label="Ikshana, back to top">
      <span className="wordmark__mark" aria-hidden="true">I</span>
      <span className="wordmark__name">Ikshana</span>
      <span className="wordmark__dev" lang="hi">ईक्षण</span>
    </a>
  );
}

function Rule() {
  return (
    <svg className="rule" viewBox="0 0 180 16" aria-hidden="true" focusable="false">
      <line x1="0" y1="8" x2="72" y2="8" stroke="#D4AF37" strokeWidth="1" />
      <line x1="108" y1="8" x2="180" y2="8" stroke="#D4AF37" strokeWidth="1" />
      <path d="M90 1.5 L96.5 8 L90 14.5 L83.5 8 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="90" cy="8" r="1.6" fill="#E8A317" />
    </svg>
  );
}

function Mandala() {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg className="hero__mandala" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#D4AF37" strokeWidth="1">
        <circle cx="100" cy="100" r="16" />
        <circle cx="100" cy="100" r="34" />
        <circle cx="100" cy="100" r="68" />
        <circle cx="100" cy="100" r="90" />
        {petals.map((deg) => (
          <path
            key={deg}
            d="M100 12 C114 42 114 60 100 78 C86 60 86 42 100 12 Z"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </g>
    </svg>
  );
}

function ScrollCue() {
  return (
    <a className="hero__scroll" href="#what-we-do" aria-label="Scroll to what we do">
      <span aria-hidden="true">Scroll</span>
      <svg className="hero__scroll-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M6 9l6 6 6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

function AppleMark() {
  return (
    <svg className="store-badge__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M11.18 8.36c0-1.58 1.29-2.34 1.35-2.38-.74-1.08-1.89-1.23-2.29-1.24-.97-.1-1.9.57-2.39.57-.5 0-1.26-.56-2.07-.54-1.06.02-2.05.62-2.6 1.57-1.11 1.93-.28 4.78.8 6.34.53.76 1.16 1.61 1.99 1.58.8-.03 1.1-.51 2.07-.51.96 0 1.24.51 2.08.49.86-.01 1.4-.77 1.92-1.54.61-.88.86-1.74.87-1.78-.02-.01-1.67-.64-1.73-2.56zM9.72 3.86c.44-.53.73-1.27.65-2-.63.03-1.39.42-1.84.95-.4.47-.76 1.22-.66 1.93.7.05 1.42-.36 1.85-.88z"
      />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg className="store-badge__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M3.1 1.9v12.2c0 .55.6.89 1.07.6l9.1-6.1c.45-.3.45-.97 0-1.27l-9.1-6.1c-.47-.29-1.07.05-1.07.67z" />
    </svg>
  );
}

function WebMark() {
  return (
    <svg className="store-badge__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.2 8h11.6M8 1.9c1.7 1.8 2.6 3.8 2.6 6.1S9.7 12.3 8 14.1C6.3 12.3 5.4 10.3 5.4 8S6.3 3.7 8 1.9z" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function StoreLinks({ app }) {
  return (
    <div className="store-row">
      {app.webLink ? (
        <a
          className="store-badge"
          href={app.webLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${app.name} on the web`}
        >
          <WebMark />
          <span>Web</span>
        </a>
      ) : null}
      {app.appStoreLink ? (
        <a
          className="store-badge"
          href={app.appStoreLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${app.name} on the App Store`}
        >
          <AppleMark />
          <span>App Store</span>
        </a>
      ) : null}
      {app.playStoreLink ? (
        <a
          className="store-badge"
          href={app.playStoreLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${app.name} on Google Play`}
        >
          <PlayMark />
          <span>Google Play</span>
        </a>
      ) : null}
    </div>
  );
}

function CaseStudyList({ studies, openId, onToggle }) {
  return (
    <div className="cases__list">
      {studies.map((study) => {
        const open = openId === study.appId;
        const buttonId = `case-button-${study.appId}`;
        const panelId = `case-panel-${study.appId}`;
        return (
          <article
            className={`case-card${open ? ' is-open' : ''}`}
            id={`case-${study.appId}`}
            key={study.appId}
          >
            <h3 className="case-card__heading">
              <button
                id={buttonId}
                className="case-card__button"
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => onToggle(study.appId)}
              >
                <AppIcon name={study.name} iconUrl={study.iconUrl} />
                <span className="case-card__summary">
                  <span className="case-card__name">{study.name}</span>
                  <span className="case-card__tagline">{study.tagline}</span>
                  <span className="case-card__platforms">{study.platforms}</span>
                </span>
                <svg className="case-card__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M6 9l6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              className="case-card__panel"
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <div className="case-card__block">
                <h4>The idea</h4>
                <p>{study.idea}</p>
              </div>
              <div className="case-card__block">
                <h4>What we built</h4>
                <p>{study.built}</p>
              </div>
              <div className="case-card__block">
                <h4>Features</h4>
                <ul>
                  {study.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="case-card__links">
                {study.links.map((link) => (
                  <a
                    key={link.href}
                    className="store-badge"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${study.name} on ${link.label}`}
                  >
                    {link.kind === 'web' ? <WebMark /> : null}
                    {link.kind === 'ios' ? <AppleMark /> : null}
                    {link.kind === 'android' ? <PlayMark /> : null}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub, id }) {
  return (
    <div className="section__header">
      {eyebrow ? <p className="section__eyebrow">{eyebrow}</p> : null}
      <h2 className="section__title" id={id}>{title}</h2>
      <Rule />
      {sub ? <p className="section__sub">{sub}</p> : null}
    </div>
  );
}

function PricingCard({ tier }) {
  return (
    <article className={`pricing-card${tier.highlight ? ' pricing-card--highlight' : ''}`}>
      {tier.highlight ? <p className="pricing-card__badge">Most popular</p> : null}
      <h3 className="pricing-card__name">{tier.name}</h3>
      <p className="pricing-card__price">{tier.price}</p>
      <p className="pricing-card__note">{tier.note}</p>
      <ul className="pricing-card__features">
        {tier.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <a href="#contact" className={`btn ${tier.highlight ? 'btn--primary' : 'btn--ghost'}`}>Get started</a>
    </article>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.54c.17 0 .4-.06.63.48.24.56.8 1.94.87 2.08.07.14.12.31.02.49-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.28-.12.55.16.27.72 1.18 1.54 1.91 1.06.94 1.95 1.23 2.22 1.37.28.14.44.12.6-.07.16-.19.69-.8.87-1.08.19-.27.37-.23.63-.14.26.09 1.64.77 1.92.91.28.14.47.21.54.33.07.12.07.68-.17 1.36z"
      />
    </svg>
  );
}

function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(-1);
  const buttonRefs = useRef([]);

  const focusAt = (index) => {
    const next = (index + items.length) % items.length;
    buttonRefs.current[next]?.focus();
  };

  const onKeyDown = (event, index) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusAt(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusAt(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusAt(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusAt(items.length - 1);
    }
  };

  return (
    <div className="faq">
      <h3 className="faq__title" id="faq-title">Common questions</h3>
      <div className="faq__list">
        {items.map((item, index) => {
          const open = openIndex === index;
          const buttonId = `faq-button-${index}`;
          const panelId = `faq-panel-${index}`;
          return (
            <div className={`faq__item${open ? ' is-open' : ''}`} key={item.question}>
              <h4 className="faq__heading">
                <button
                  ref={(node) => { buttonRefs.current[index] = node; }}
                  id={buttonId}
                  className="faq__button"
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span>{item.question}</span>
                  <svg className="faq__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M6 9l6 6 6-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </h4>
              <div
                id={panelId}
                className="faq__panel"
                role="region"
                aria-labelledby={buttonId}
                hidden={!open}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GearIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.2 7.2 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.58.23-1.12.54-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.13.22.39.31.6.22l2.39-.96c.51.4 1.05.71 1.63.94l.36 2.54c.05.24.26.42.5.42h3.84c.24 0 .45-.18.5-.42l.36-2.54c.58-.23 1.12-.54 1.63-.94l2.39.96c.22.09.47 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"
      />
    </svg>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [appFilter, setAppFilter] = useState('All');
  const [openCaseId, setOpenCaseId] = useState('');
  const [formData, setFormData] = useState({ from_name: '', from_email: '', industry: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');

  const [products, setProducts] = useState(DEFAULT_PRODUCTS);

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmailInput, setAdminEmailInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminError, setAdminError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const visibleApps = appFilter === 'All'
    ? APPS_CATALOG
    : APPS_CATALOG.filter((app) => app.category === appFilter);
  const visibleProducts = products.filter(isPublicProduct);

  useEffect(() => {
    const unsubProducts = onSnapshot(collection(db, 'products'), (snap) => {
      if (!snap.empty) {
        setProducts(snap.docs.map((item) => normalizeProduct(item.id, item.data())));
      }
    });
    return () => { unsubProducts(); };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => setIsAdmin(!!user));
    return () => unsub();
  }, []);

  const seedFirestoreIfEmpty = async () => {
    const productsSnap = await getDocs(collection(db, 'products'));
    if (productsSnap.empty) {
      for (const product of DEFAULT_PRODUCTS) {
        const { id, ...rest } = product;
        await setDoc(doc(db, 'products', id), rest);
      }
    }
  };

  const handleAdminLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, adminEmailInput.trim(), adminPasswordInput);
      setShowAdminLogin(false);
      setShowAdminPanel(true);
      setAdminEmailInput('');
      setAdminPasswordInput('');
      setAdminError('');
      await seedFirestoreIfEmpty();
    } catch (err) {
      setAdminError('Incorrect email or password');
    }
  };

  const handleAdminLogout = async () => {
    await signOut(auth);
    setShowAdminPanel(false);
  };

  const openAdmin = () => {
    if (isAdmin) {
      setShowAdminPanel(true);
    } else {
      setShowAdminLogin(true);
    }
  };

  const addNewProduct = async () => {
    await addDoc(collection(db, 'products'), {
      icon: '🔧',
      name: 'New Product',
      tagline: '',
      desc: '',
      tags: [],
      ctaText: 'Get Started',
      ctaLink: '#contact',
    });
  };

  const updateProduct = async (id, field, value) => {
    await updateDoc(doc(db, 'products', id), { [field]: value });
  };

  const updateProductTags = (id, value) => {
    updateProduct(id, 'tags', value.split(',').map((tag) => tag.trim()).filter(Boolean));
  };

  const removeProduct = async (id) => {
    if (window.confirm('Remove this product from the site?')) {
      await deleteDoc(doc(db, 'products', id));
    }
  };

  const handleSubmit = async () => {
    if (!formData.from_name || !formData.from_email || !formData.message) {
      alert('Please fill in your name, email and message.');
      return;
    }
    setFormStatus('sending');
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_hvnu8oz',
          template_id: 'template_alt0iic',
          user_id: 'DLCDgUFK4TFzICItv',
          template_params: {
            from_name: formData.from_name,
            from_email: formData.from_email,
            industry: formData.industry,
            message: formData.message
          }
        })
      });
      if (response.ok) {
        setFormStatus('sent');
        setFormData({ from_name: '', from_email: '', industry: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch (err) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash.startsWith('case-') || hash === 'case-studies') return;
      const appId = hash.slice('case-'.length);
      if (CASE_STUDIES.some((study) => study.appId === appId)) {
        setOpenCaseId(appId);
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      if (showAdminPanel) setShowAdminPanel(false);
      else if (showAdminLogin) setShowAdminLogin(false);
      else if (menuOpen) setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1039) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, showAdminLogin, showAdminPanel]);

  useEffect(() => {
    const lock = menuOpen || showAdminLogin || showAdminPanel;
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, showAdminLogin, showAdminPanel]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      <nav className={`nav${scrolled ? ' nav--scrolled' : ''}${menuOpen ? ' nav--open' : ''}`} aria-label="Primary">
        <div className="nav__inner">
          <Wordmark />
          <button
            type="button"
            className={`nav__hamburger${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg className="nav__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="nav__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
          <div id="site-menu" className={`nav__panel${menuOpen ? ' is-open' : ''}`}>
            <ul className="nav__links">
              <li><a href="#apps" onClick={closeMenu}>Apps</a></li>
              <li><a href="#case-studies" onClick={closeMenu}>Case studies</a></li>
              <li><a href="#websites" onClick={closeMenu}>Websites</a></li>
              <li><a href="#services" onClick={closeMenu}>Services</a></li>
              <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
              <li><a href="#consulting" onClick={closeMenu}>Consulting</a></li>
              <li><a href="#pricing" onClick={closeMenu}>Pricing</a></li>
              <li><a href="#process" onClick={closeMenu}>How we work</a></li>
              <li><a href="#about" onClick={closeMenu}>About</a></li>
              <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
            </ul>
            <a className="nav__cta" href="#contact" onClick={closeMenu}>Get in Touch</a>
          </div>
        </div>
      </nav>

      <main id="main">
        <section className="hero">
          <div className="container hero__layout">
            <Mandala />
            <div className="hero__copy">
              <p className="section__eyebrow">Software · Apps · Consulting</p>
              <h1>Software that moves your business forward</h1>
              <p className="hero__lead">
                Custom app and website development, software consulting and staffing, and {SHIPPED_APP_COUNT} apps we have already shipped.
              </p>
              <div className="hero__actions">
                <a href="#contact" className="btn btn--primary">Start a project</a>
                <a href="#apps" className="btn btn--ghost">See our apps</a>
              </div>
            </div>
            <div className="hero__tray">
              <ul className="hero__icons" aria-hidden="true">
                {APPS_CATALOG.map((app) => (
                  <li key={app.id}>
                    <AppIcon name={app.name} iconUrl={app.iconUrl} eager />
                  </li>
                ))}
              </ul>
              <p className="hero__tray-caption">
                {SHIPPED_APP_COUNT} apps shipped on the App Store and Google Play
              </p>
            </div>
          </div>
          <ScrollCue />
        </section>

        <section className="work section" id="what-we-do" aria-labelledby="work-title">
          <div className="container">
            <SectionHeading
              id="work-title"
              eyebrow="What we do"
              title="Three lines of work"
              sub="Our own products, software we build for clients, and people when a team needs more hands."
            />
            <div className="work__grid">
              {PILLARS.map((pillar) => (
                <article className="work-card" id={pillar.id === 'consulting' ? 'consulting' : undefined} key={pillar.id}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                  <ul>
                    {pillar.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <a className="btn btn--ghost" href={pillar.href}>{pillar.link}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="apps section" id="apps" aria-labelledby="apps-title">
          <div className="container">
            <SectionHeading
              id="apps-title"
              eyebrow="The collection"
              title="Explore our apps"
              sub="Icon, name and where to get it. Filter by the kind of thing you came for, or open a case study for the full story."
            />
            <div className="filters" role="toolbar" aria-label="Filter apps">
              {APP_FILTERS.map((label) => (
                <button
                  key={label}
                  type="button"
                  className={`chip${appFilter === label ? ' is-active' : ''}`}
                  aria-pressed={appFilter === label}
                  onClick={() => setAppFilter(label)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="apps__count" aria-live="polite">
              Showing {visibleApps.length} of {APPS_CATALOG.length}
            </p>
            <div className="apps__grid">
              {visibleApps.map((app) => (
                <article className="app-card" id={`app-${app.id}`} key={app.id}>
                  <AppIcon name={app.name} iconUrl={app.iconUrl} />
                  <h3 className="app-card__name">{app.name}</h3>
                  <p className="app-card__tagline">{app.tagline}</p>
                  <StoreLinks app={app} />
                  <a className="app-card__case" href={`#case-${app.id}`}>
                    Case study
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cases section" id="case-studies" aria-labelledby="cases-title">
          <div className="container">
            <SectionHeading
              id="cases-title"
              eyebrow="Portfolio"
              title="App case studies"
              sub={`${SHIPPED_APP_COUNT} apps we designed, built and published ourselves. Open a study for the idea, what shipped, and where to get it.`}
            />
            <CaseStudyList
              studies={CASE_STUDIES}
              openId={openCaseId}
              onToggle={(appId) => setOpenCaseId((current) => (current === appId ? '' : appId))}
            />
          </div>
        </section>

        <section className="websites section" id="websites" aria-labelledby="websites-title">
          <div className="container">
            <SectionHeading
              id="websites-title"
              eyebrow="Client work"
              title="Websites"
              sub="Websites we have designed and built for clients."
            />
            <div className="websites__grid">
              {CLIENT_WEBSITES.map((site) => (
                <article className="website-card" id={'website-' + site.id} key={site.id}>
                  <a
                    className="website-card__shot"
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={'Visit ' + site.name + ' (opens in a new tab)'}
                  >
                    <img src={site.image} alt={site.name + ' website homepage'} width="1440" height="900" loading="lazy" />
                  </a>
                  <div className="website-card__body">
                    <p className="website-card__label">Client website</p>
                    <h3 className="app-card__name">{site.name}</h3>
                    <p className="app-card__tagline website-card__tagline">{site.tagline}</p>
                    <p className="product-card__desc">{site.desc}</p>
                    <ul className="tag-row">
                      {site.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                    <a
                      className="btn btn--primary website-card__cta"
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit website <span aria-hidden="true">&#8599;</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {visibleProducts.length > 0 && (
          <section className="products section" id="products" aria-labelledby="products-title">
            <div className="container">
              <SectionHeading
                id="products-title"
                eyebrow="Beyond the phone"
                title="Products"
                sub="Hardware and software we have shipped, in the same studio."
              />
              <div className="products__grid">
                {visibleProducts.map((product) => {
                  const link = product.ctaLink || '#contact';
                  const external = /^https?:/i.test(link);
                  const tags = asTags(product.tags);
                  return (
                    <article className="product-card" key={product.id}>
                      {isImageIcon(product.icon) ? (
                        <AppIcon name={product.name} iconUrl={product.icon} />
                      ) : (
                        <span className="app-icon app-icon--emoji" aria-hidden="true">
                          {product.icon || appInitials(product.name)}
                        </span>
                      )}
                      <div className="product-card__body">
                        <h3 className="app-card__name">{product.name}</h3>
                        <p className="app-card__tagline">{product.tagline}</p>
                        <p className="product-card__desc">{product.desc}</p>
                        {tags.length > 0 && (
                          <ul className="tag-row">
                            {tags.map((tag) => <li key={tag}>{tag}</li>)}
                          </ul>
                        )}
                        <a
                          href={link}
                          className="btn btn--primary product-card__cta"
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {product.ctaText || 'Get started'}
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className="pricing section" id="services" aria-labelledby="pricing-title">
          <div className="container">
            <div id="pricing" />
            <div id="website-pricing" />
            <SectionHeading
              id="pricing-title"
              eyebrow="Development"
              title="Websites and apps"
              sub="From a single page to a mobile app. Designed, built and looked after by a person, not a generator."
            />
            <h3 className="pricing__group">Websites</h3>
            <div className="pricing__grid">
              {WEBSITE_TIERS.map((tier) => <PricingCard tier={tier} key={tier.name} />)}
            </div>
            <h3 className="pricing__group pricing__group--app">Mobile apps</h3>
            <div className="pricing__grid">
              {APP_TIERS.map((tier) => <PricingCard tier={tier} key={tier.name} />)}
            </div>
          </div>
        </section>

        <section className="skills section" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <SectionHeading id="skills-title" title="Skills" />
            <ul className="skills__grid">
              {SKILLS.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="process section" id="process" aria-labelledby="process-title">
          <div className="container">
            <SectionHeading
              id="process-title"
              eyebrow="Process"
              title="How we work"
              sub="Four steps from the first conversation to a live site or app. The price and the timeline are in writing before any build starts."
            />
            <ol className="process__grid">
              {PROCESS_STEPS.map((step) => (
                <li className="process-card" key={step.number}>
                  <span className="process-card__number" aria-hidden="true">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p className="process-card__time">{step.time}</p>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <FaqList items={PROCESS_FAQ} />
          </div>
        </section>

        <section className="about section" id="about" aria-labelledby="about-title">
          <div className="container about__layout">
            <div className="about__copy">
              <p className="section__eyebrow">About</p>
              <h2 className="section__title" id="about-title">Ikshana means to see</h2>
              <Rule />
              <p>
                Ikshana — <span lang="hi">ईक्षण</span> — means “to see.” We ship our own apps, we build apps and websites for clients, and we consult and staff software teams.
              </p>
              <p>
                {SHIPPED_APP_COUNT} apps already on the stores are the proof. The same people take on a client build, a technical question, or a developer you need on the team.
              </p>
              <blockquote className="pullquote">
                <p>We don’t just ask what you need built — we ask why it needs to exist.</p>
                <footer>— Ikshana Solutions</footer>
              </blockquote>
            </div>
            <div className="focus" id="industries">
              <h3 className="focus__title">Where the work lives</h3>
              <ul className="focus__grid">
                {FOCUS_AREAS.map((area) => (
                  <li key={area.title}>
                    <h4>{area.title}</h4>
                    <p>{area.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="founder section" id="founder" aria-labelledby="founder-title">
          <div className="container">
            <SectionHeading id="founder-title" eyebrow="Founder" title="Neetu Singh" />
            <div className="founder__layout">
              <div className="founder__photo-wrap">
                <img
                  src="/neetu.jpg"
                  alt="Neetu Singh"
                  className="founder__photo"
                  width="1024"
                  height="742"
                />
                <ul className="founder__facts">
                  <li>Founder and CEO</li>
                  <li>New York, New York</li>
                </ul>
              </div>
              <div className="founder__bio">
                <p>
                  Neetu Singh is a technology innovator, strategist, and natural connector of people — driven by a lifelong belief that the most complex problems yield to the right combination of clarity, creativity, and human collaboration. With expertise spanning clinical research, telecommunications, and education, she has spent her career transforming operational challenges into opportunities for meaningful, lasting change.
                </p>
                <p>
                  What sets Neetu apart is her rare ability to speak the language of both technology and people. She builds trust quickly, galvanizes diverse teams, and brings out the best in everyone she works with. It is this combination of innovative thinking and genuine warmth that led her to found Ikshana Solutions — a company built on the conviction that great technology must be rooted in deep human understanding.
                </p>
                <p className="founder__aside">Beyond the boardroom</p>
                <ul className="founder__hobbies">
                  <li>Marathon runner</li>
                  <li>Hiker</li>
                  <li>Culinary enthusiast</li>
                </ul>
                <a
                  href="https://www.linkedin.com/in/neetu-singh-94065214/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <div className="container contact__layout">
            <div className="contact__intro">
              <p className="section__eyebrow">Contact</p>
              <h2 className="section__title" id="contact-title">Work with us</h2>
              <Rule />
              <p>Tell us about the app, the site, or the problem. We reply within 24 hours.</p>
              <p>
                Or write directly to{' '}
                <a href="mailto:info@ikshana-solutions.com">info@ikshana-solutions.com</a>
              </p>
            </div>
            <div className="contact__panel">
              <div className="contact__actions">
              <a
                className="btn btn--primary"
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a free 20-minute call
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <a
                className="btn btn--whatsapp"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              </div>
              <form
              className="contact__form"
              onSubmit={(event) => {
                event.preventDefault();
                handleSubmit();
              }}
            >
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="from_name">Your name</label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.from_name}
                    onChange={(event) => setFormData({ ...formData, from_name: event.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="from_email">Email</label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.from_email}
                    onChange={(event) => setFormData({ ...formData, from_email: event.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="industry">Project type</label>
                <select
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={(event) => setFormData({ ...formData, industry: event.target.value })}
                >
                  <option value="">Choose a project type</option>
                  <option>App development</option>
                  <option>Website development</option>
                  <option>Software consulting</option>
                  <option>Staffing</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="What would you like to see built?"
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  required
                />
              </div>
              <button className="btn btn--primary btn--full" type="submit" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Sending…' : formStatus === 'sent' ? 'Message sent' : 'Send message'}
              </button>
              <p className="form-status" role="status">
                {formStatus === 'sent' ? 'Message sent. We will reply within 24 hours.' : ''}
                {formStatus === 'error' ? 'Something went wrong. Please try again, or email us directly.' : ''}
              </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Wordmark />
            <p>Apps, websites, consulting and staffing for businesses.</p>
          </div>
          <nav className="footer__col" aria-label="On this page">
            <p className="footer__label">On this page</p>
            <a href="#apps">Apps</a>
            <a href="#case-studies">Case studies</a>
            <a href="#websites">Websites</a>
            <a href="#products">Products</a>
            <a href="#skills">Skills</a>
            <a href="#process">How we work</a>
            <a href="#contact">Contact</a>
            <a href="mailto:info@ikshana-solutions.com">info@ikshana-solutions.com</a>
          </nav>
          <nav className="footer__col" aria-label="Privacy policies">
            <p className="footer__label">Privacy</p>
            {PRIVACY_PAGES.map((page) => (
              <a key={page.href} href={page.href}>{page.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Ikshana Solutions. All rights reserved.</p>
          <button type="button" className="admin-trigger" onClick={openAdmin} aria-label="Admin">
            <GearIcon />
          </button>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
      >
        <WhatsAppIcon />
      </a>

      {showAdminLogin && (
        <div className="modal-overlay" onClick={() => setShowAdminLogin(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-login-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 className="modal-card__title" id="admin-login-title">Admin login</h3>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleAdminLogin();
              }}
            >
              <div className="form-group">
                <label htmlFor="admin-email">Email</label>
                <input
                  id="admin-email"
                  type="email"
                  autoFocus
                  autoComplete="username"
                  value={adminEmailInput}
                  onChange={(event) => setAdminEmailInput(event.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={adminError ? 'true' : undefined}
                />
              </div>
              <div className="form-group">
                <label htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={adminPasswordInput}
                  onChange={(event) => setAdminPasswordInput(event.target.value)}
                  placeholder="Password"
                  aria-invalid={adminError ? 'true' : undefined}
                />
              </div>
              {adminError && <p className="admin-error" role="alert">{adminError}</p>}
              <div className="modal-card__actions">
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setShowAdminLogin(false);
                    setAdminEmailInput('');
                    setAdminPasswordInput('');
                    setAdminError('');
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">Log in</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAdminPanel && (
        <div className="modal-overlay" onClick={() => setShowAdminPanel(false)}>
          <div
            className="modal-card modal-card--wide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-panel-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-card__header">
              <h3 className="modal-card__title" id="admin-panel-title">Manage products</h3>
              <button type="button" className="modal-close" onClick={() => setShowAdminPanel(false)} aria-label="Close admin panel">
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="admin-note">
              <h4>Apps</h4>
              <p>
                The public apps section is served from the catalog in <code>src/appsData.js</code>, not from Firestore.
                Edit that file and deploy to add or change an app.
              </p>
            </div>
            <div className="admin-products">
              <h4>Products</h4>
              {products.map((product) => (
                <div className="admin-product" key={product.id}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor={`icon-${product.id}`}>Icon</label>
                      <input
                        id={`icon-${product.id}`}
                        type="text"
                        value={product.icon}
                        onChange={(event) => updateProduct(product.id, 'icon', event.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor={`name-${product.id}`}>Product name</label>
                      <input
                        id={`name-${product.id}`}
                        type="text"
                        value={product.name}
                        onChange={(event) => updateProduct(product.id, 'name', event.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor={`tagline-${product.id}`}>Tagline</label>
                    <input
                      id={`tagline-${product.id}`}
                      type="text"
                      value={product.tagline}
                      onChange={(event) => updateProduct(product.id, 'tagline', event.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`desc-${product.id}`}>Description</label>
                    <textarea
                      id={`desc-${product.id}`}
                      rows="3"
                      value={product.desc}
                      onChange={(event) => updateProduct(product.id, 'desc', event.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`tags-${product.id}`}>Feature tags, comma-separated</label>
                    <input
                      id={`tags-${product.id}`}
                      type="text"
                      value={asTags(product.tags).join(', ')}
                      onChange={(event) => updateProductTags(product.id, event.target.value)}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor={`cta-${product.id}`}>Button text</label>
                      <input
                        id={`cta-${product.id}`}
                        type="text"
                        value={product.ctaText}
                        onChange={(event) => updateProduct(product.id, 'ctaText', event.target.value)}
                        placeholder="Get started"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor={`link-${product.id}`}>Button link</label>
                      <input
                        id={`link-${product.id}`}
                        type="text"
                        value={product.ctaLink}
                        onChange={(event) => updateProduct(product.id, 'ctaLink', event.target.value)}
                        placeholder="#contact or https://"
                      />
                    </div>
                  </div>
                  <button type="button" className="btn btn--ghost admin-product__delete" onClick={() => removeProduct(product.id)}>
                    Delete this product
                  </button>
                </div>
              ))}
              <button type="button" className="btn btn--ghost" onClick={addNewProduct}>Add a product</button>
            </div>
            <div className="modal-card__actions">
              <button type="button" className="btn btn--ghost" onClick={handleAdminLogout}>Log out</button>
              <button type="button" className="btn btn--primary" onClick={() => setShowAdminPanel(false)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
