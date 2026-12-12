// ============================================================
// Portfolio Navigator — deterministic routing registry.
//
// No AI model, no eval, no dynamic navigation. A visitor's text is
// only ever matched against fixed keyword rules below and resolved
// to entries in DESTINATIONS. Anything unmatched returns an
// "unresolved" result — never a guess.
// ============================================================

import { PROJECTS, GIS_PROJECTS } from './projects.js';

const ALL_CASE_STUDIES = [...PROJECTS, ...GIS_PROJECTS];

function findProject(slug) {
  return ALL_CASE_STUDIES.find((p) => p.slug === slug) || null;
}

// Publicly exposed navigator destinations only — intentionally a subset
// of ALL_CASE_STUDIES. Older/unlisted case studies (e.g. predmkt-bot)
// stay reachable by direct link but are not surfaced by the navigator.
export const DESTINATIONS = {
  work: { key: 'work', label: 'Project World', href: '/#work' },
  about: { key: 'about', label: 'About', href: '/#about' },
  skills: { key: 'skills', label: 'Skills', href: '/#skills' },
  contact: { key: 'contact', label: 'Contact', href: '/#contact' },
  openclaw: {
    key: 'openclaw',
    label: findProject('openclaw')?.title || 'OpenClaw / Hermes',
    href: '/projects/openclaw',
  },
  'zarvin-one': {
    key: 'zarvin-one',
    label: findProject('zarvin-one')?.title || 'Zarvin One',
    href: '/projects/zarvin-one',
  },
  'zarvin-demo': {
    key: 'zarvin-demo',
    label: 'Try Zarvin One',
    href: 'https://zarvin-one-mobile.expo.app/',
  },
  'zarvin-guided-tour': {
    key: 'zarvin-guided-tour',
    label: 'Zarvin One guided tour',
    href: 'https://zarvin-one-mobile.expo.app/guided-demo',
  },
  sidecar: {
    key: 'sidecar',
    label: findProject('sidecar')?.title || 'Sidecar',
    href: '/projects/sidecar',
  },
  'help-nearby': {
    key: 'help-nearby',
    label: findProject('help-nearby')?.title || 'Help Nearby',
    href: '/projects/help-nearby',
  },
  groundrules: {
    key: 'groundrules',
    label: findProject('groundrules')?.title || 'GroundRules',
    href: '/projects/groundrules',
  },
  'proof-first': {
    key: 'proof-first',
    label: findProject('proof-first')?.title || 'Proof First',
    href: '/projects/proof-first',
  },
  heyhab: {
    key: 'heyhab',
    label: findProject('heyhab')?.title || 'HeyHab',
    href: '/projects/heyhab',
  },
  'parcel-engine': {
    key: 'parcel-engine',
    label: findProject('parcel-engine')?.title || 'Parcel Reconstruction Workbench',
    href: '/projects/parcel-engine',
  },
};

// Derived, not hard-coded — this is the count of case studies the
// navigator is actually allowed to surface, which can differ from the
// total number of case-study pages that exist.
export const SYSTEM_COUNT = Object.keys(DESTINATIONS).filter(
  (k) => !['work', 'about', 'skills', 'contact', 'zarvin-demo', 'zarvin-guided-tour'].includes(k)
).length;

const norm = (s) => (s || '').toLowerCase().trim();
const has = (q, ...terms) => terms.some((t) => q.includes(t));

// Ordered rules — most specific match wins. Each rule returns a result
// object or null. The first non-null result is used.
const RULES = [
  // ── Zarvin One — product, demo, tour, and Hermes relationship ──
  (q) => {
    if (has(q, 'guided tour', 'guided demo') && has(q, 'zarvin', 'tour', 'demo')) {
      return {
        kind: 'single',
        lines: ['Zarvin One guided tour found', 'a scripted walkthrough of the original August 2026 product prototype'],
        results: [{ ...DESTINATIONS['zarvin-guided-tour'], cta: 'OPEN GUIDED TOUR →' }],
      };
    }
    return null;
  },
  (q) => {
    const wantsToTry = has(q, 'can i try', 'try zarvin', 'interactive demo', 'zarvin demo');
    if (wantsToTry && (has(q, 'zarvin') || has(q, 'interactive demo'))) {
      return {
        kind: 'single',
        lines: ['Zarvin One interactive demo found', 'the original controlled-scenario prototype, no live backend'],
        results: [{ ...DESTINATIONS['zarvin-demo'], cta: 'TRY ZARVIN ONE →' }],
      };
    }
    return null;
  },
  (q) => {
    if (has(q, 'difference between hermes and zarvin', 'difference between zarvin and hermes', 'hermes and zarvin one', 'zarvin one and hermes')) {
      return {
        kind: 'multi',
        lines: [
          'OpenClaw / Hermes is the underlying workflow and orchestration system.',
          'Zarvin One is the product experience that makes that capability simple for the person using it.',
        ],
        results: [
          { ...DESTINATIONS['zarvin-one'], n: '01' },
          { ...DESTINATIONS.openclaw, n: '02' },
        ],
      };
    }
    return null;
  },
  (q) => {
    if (has(q, 'zarvin one', 'zarvin-one')) {
      return {
        kind: 'single',
        lines: [
          'Zarvin One is a personal AI operating system: it takes ownership of work as durable responsibilities, stops for approval when it matters, and only closes them with verified evidence.',
          'Status: active live build, running on my own hardware with real connected services. Some newer capabilities are still being hardened.',
        ],
        results: [{ ...DESTINATIONS['zarvin-one'], cta: 'OPEN ZARVIN ONE →' }],
      };
    }
    return null;
  },

  // ── Hermes / OpenClaw — local AI orchestration ──────────────
  // Proper nouns and short direct-navigation phrases only. The bare
  // bigram "local ai" used to match here, which swallowed genuinely
  // open-ended questions that merely use the phrase in passing (e.g.
  // "...demonstrates Christopher building a real local AI system
  // rather than simply using an AI product") before they ever reached
  // the LLM path. A short, direct request ("local models", "your
  // local ai setup") still resolves instantly here.
  (q) => {
    if (
      has(
        q,
        'hermes',
        'openclaw',
        'local ai setup',
        'local ai workflow',
        'local model',
        'local models',
        'ollama',
        'orchestration',
        'model routing',
        'ai workflow'
      )
    ) {
      return {
        kind: 'single',
        lines: ['local AI / orchestration match found', 'closest system: OPENCLAW / HERMES'],
        results: [{ ...DESTINATIONS.openclaw, cta: 'OPEN SYSTEM →' }],
      };
    }
    return null;
  },

  // ── Support knowledge-consistency problem — Sidecar ─────────
  // Specific proper nouns/direct terms only. The bare combination of
  // "support" + "different answer"/"conflicting" used to match here,
  // which swallowed genuinely open-ended questions that describe a
  // support-consistency problem in their own words (e.g. "our support
  // staff keep giving customers different answers, how would
  // Christopher approach that") before they ever reached the LLM path.
  (q) => {
    const consistencyProblem = has(q, 'sidecar', 'knowledge base', 'kb article', 'canned response');
    if (consistencyProblem) {
      return {
        kind: 'single',
        lines: ['knowledge consistency problem detected', 'closest system: SIDECAR'],
        results: [{ ...DESTINATIONS.sidecar, cta: 'OPEN SIDECAR →' }],
      };
    }
    return null;
  },

  // ── Support-operations hiring intent — Sidecar ──────────────
  // Common, predetermined-safe intent: someone evaluating Christopher
  // for support-ops work and asking what to look at. NEMO and Captain
  // both independently land on Sidecar for this class of question, so
  // it's safe to resolve it instantly instead of round-tripping to a
  // model every time -- this is exactly a Tier 0 case, a grounded
  // answer that can safely be predetermined.
  (q) => {
    if (has(q, 'hiring for support', 'hire for support ops', 'hiring support staff', 'support operations. what should i look at')) {
      return {
        kind: 'single',
        lines: ['hiring intent detected', 'closest system: SIDECAR'],
        results: [{ ...DESTINATIONS.sidecar, cta: 'OPEN SIDECAR →' }],
      };
    }
    return null;
  },

  // ── HeyHab: asking for the project itself opens it; a real question goes to ASK.EXE (see matchQuery) ──
  (q) => {
    if (/^(open |show( me)? |go to |see )?(the )?hey ?hab(\.ai)?( case study| project)?$/.test(q)) {
      return {
        kind: 'single',
        lines: ['HeyHab is an AI-native business assistant for small businesses: replies prepared only from answers the owner approved, and exceptions brought back with the reason.', 'Status: invitation-only early access. Every reply is approved by a person before it is sent.'],
        results: [{ ...DESTINATIONS.heyhab, cta: 'OPEN HEYHAB →' }],
      };
    }
    return null;
  },

  // ── Software repair with evidence: Proof First ───────────
  (q) => {
    if (has(q, 'proof first', 'proof-first', 'repair proof', 'prove a fix', 'bug fix proof')) {
      return {
        kind: 'single',
        lines: [
          'Proof First repairs a broken behavior, reruns the same test, and shows the before and after evidence before payment.',
          'Status: active product. Checkout and delivery are not built yet.',
        ],
        results: [{ ...DESTINATIONS['proof-first'], cta: 'OPEN PROOF FIRST →' }],
      };
    }
    return null;
  },

  // ── Legal descriptions and parcel geometry: Parcel Reconstruction Workbench ─────
  (q) => {
    const repetitiveMapping =
      (has(q, 'repetitive') && has(q, 'gis', 'mapping', 'parcel')) ||
      has(q, 'parcel engine', 'parcel-engine', 'parcel reconstruction', 'reconstruction workbench', 'workbench', 'metes and bounds', 'metes-and-bounds', 'cogo', 'misclosure', 'traverse');
    if (repetitiveMapping) {
      return {
        kind: 'single',
        lines: ['Parcel Reconstruction Workbench rebuilds a legal description course by course, investigates why a boundary does not close, and leaves every proposed correction to a technician.', 'Status: local release candidate. Synthetic examples only.'],
        results: [{ ...DESTINATIONS['parcel-engine'], cta: 'OPEN PARCEL RECONSTRUCTION →' }],
      };
    }
    return null;
  },

  // ── Property / zoning screening — GroundRules ───────────────
  (q) => {
    if (
      has(
        q,
        'zoning',
        'property screening',
        'feasibility',
        'adu',
        'permit risk',
        'parcel report',
        'due diligence',
        'groundrules'
      )
    ) {
      return {
        kind: 'single',
        lines: ['property screening match found', 'closest system: GROUNDRULES'],
        results: [{ ...DESTINATIONS.groundrules, cta: 'OPEN GROUNDRULES →' }],
      };
    }
    return null;
  },

  // ── Community / help / resource lookup — Help Nearby ────────
  (q) => {
    if (
      has(
        q,
        'help nearby',
        'community resource',
        'zip code',
        'nonprofit',
        'social services',
        'find help',
        'resource finder',
        'shelter',
        'food bank'
      )
    ) {
      return {
        kind: 'single',
        lines: ['community resource match found', 'closest system: HELP NEARBY'],
        results: [{ ...DESTINATIONS['help-nearby'], cta: 'OPEN HELP NEARBY →' }],
      };
    }
    return null;
  },

  // ── GIS / mapping generally: Parcel Reconstruction Workbench + GroundRules ───
  (q) => {
    if (
      has(
        q,
        'gis',
        'mapping',
        'cad',
        'parcel',
        'legal description',
        'geospatial',
        'assessor'
      )
    ) {
      return {
        kind: 'multi',
        lines: ['2 relevant systems found'],
        results: [
          { ...DESTINATIONS['parcel-engine'], n: '01' },
          { ...DESTINATIONS.groundrules, n: '02' },
        ],
      };
    }
    return null;
  },

  // ── General AI work — Zarvin One + OpenClaw/Hermes + Sidecar ──
  (q) => {
    if (has(q, 'ai work', 'ai project', 'your ai', 'artificial intelligence', 'machine learning', ' ai systems', 'ai systems')) {
      return {
        kind: 'multi',
        lines: ['3 relevant systems found'],
        results: [
          { ...DESTINATIONS['zarvin-one'], n: '01' },
          { ...DESTINATIONS.openclaw, n: '02' },
          { ...DESTINATIONS.sidecar, n: '03' },
        ],
      };
    }
    return null;
  },

  // ── Contact ──────────────────────────────────────────────────
  (q) => {
    if (has(q, 'contact', 'reach you', 'get in touch', 'hire you', 'email you', 'talk to you')) {
      return {
        kind: 'single',
        lines: ['destination resolved: CONTACT'],
        results: [{ ...DESTINATIONS.contact, cta: 'OPEN CONTACT →' }],
      };
    }
    return null;
  },

  // ── About / background ───────────────────────────────────────
  (q) => {
    if (has(q, 'about', 'background', 'who are you', 'who is christopher', 'your story')) {
      return {
        kind: 'single',
        lines: ['destination resolved: ABOUT'],
        results: [{ ...DESTINATIONS.about, cta: 'OPEN ABOUT →' }],
      };
    }
    return null;
  },

  // ── Skills / stack ───────────────────────────────────────────
  (q) => {
    if (has(q, 'skills', 'stack', 'tech stack', 'technologies', 'what do you know', 'tools', 'python')) {
      return {
        kind: 'single',
        lines: ['destination resolved: SKILLS'],
        results: [{ ...DESTINATIONS.skills, cta: 'OPEN SKILLS →' }],
      };
    }
    return null;
  },

  // ── Work / project world generally ──────────────────────────
  // Deliberately specific phrases, not the bare word "work" -- that
  // was broad enough to swallow genuinely open-ended questions that
  // merely mention "Christopher's work" in passing (e.g. "which of
  // Christopher's work should I look at and why"), short-circuiting
  // them away from the LLM path before they ever got a chance to be
  // reasoned about. A direct, short navigational request ("see your
  // work", "show me your projects") still resolves instantly here.
  (q) => {
    if (has(q, 'see the work', 'see your work', 'show me your work', 'your projects', 'portfolio', 'case stud', 'ship', 'journey')) {
      return {
        kind: 'single',
        lines: ['destination resolved: PROJECT WORLD'],
        results: [{ ...DESTINATIONS.work, cta: 'SEE THE WORK →' }],
      };
    }
    return null;
  },
];

const UNKNOWN_RESULT = {
  kind: 'unknown',
  lines: ['request not mapped cleanly'],
  results: [],
  suggestions: ['AI', 'GIS', 'support', 'background', 'skills', 'contact'],
};

const RULE_HEYHAB_DIRECT = /^(open |show( me)? |go to |see )?(the )?hey ?hab(\.ai)?( case study| project)?$/;

export function matchQuery(raw) {
  const q = norm(raw);
  if (!q) return UNKNOWN_RESULT;
  // Open questions about HeyHab need a real answer from ASK.EXE, not a keyword match on words like "support".
  if (/hey ?hab|atlas ridge/.test(q) && !RULE_HEYHAB_DIRECT.test(q)) return UNKNOWN_RESULT;
  for (const rule of RULES) {
    const result = rule(q);
    if (result) return result;
  }
  return UNKNOWN_RESULT;
}
