import React, { useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import { FLOWS } from '../data/evidenceFlows.js';

const EASE = [0.16, 1, 0.3, 1];

function stageVariants(reduced) {
  return {
    hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 12 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: reduced ? { duration: 0 } : { duration: 0.5, ease: EASE, delay: i * 0.09 },
    }),
  };
}

/** State-colored classification tag — color comes from the shared
 * --state-* token vocabulary so hero, homepage, and case-study all agree. */
function StateTag({ state, children }) {
  return (
    <span className="ep-tag" style={{ '--tag-c': `var(--state-${state}, var(--graphite))` }}>
      {children}
    </span>
  );
}

/**
 * One workflow-stage row: numbered node + label + detail, with an
 * optional classification tag. Shared by every project's flow list.
 */
function Stage({ n, label, detail, tag, state = 'incoming', last = false, i, reduced }) {
  return (
    <motion.li
      className={'ep-stage' + (last ? ' ep-stage--last' : '')}
      variants={stageVariants(reduced)}
      custom={i}
    >
      <span className="ep-stage-rail" aria-hidden="true">
        <span className="ep-stage-node" style={{ background: `var(--state-${state}, var(--ink))` }} />
      </span>
      <div className="ep-stage-body">
        <div className="ep-stage-head">
          <span className="ep-stage-n">{n}</span>
          <span className="ep-stage-label">{label}</span>
          {tag && <StateTag state={state}>{tag}</StateTag>}
        </div>
        <p className="ep-stage-detail">{detail}</p>
      </div>
    </motion.li>
  );
}

function PanelFrame({ title, children, ariaLabel }) {
  return (
    <div className="ep-panel" role="group" aria-label={ariaLabel}>
      <div className="ep-panel-bar">
        <span className="ep-panel-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ep-panel-title">{title}</span>
      </div>
      <div className="ep-panel-body">{children}</div>
    </div>
  );
}

function Flow({ stages, reduced }) {
  return (
    <ol className="ep-flow">
      {stages.map((s, i) => (
        <Stage key={s.n} {...s} i={i} reduced={reduced} last={!!s.last} />
      ))}
    </ol>
  );
}

/* ── Zarvin One ──────────────────────────────────────────── */
function ZarvinPanel({ reduced }) {
  return (
    <PanelFrame
      title="zarvin · approval-gated execution (real job, redacted)"
      ariaLabel="Zarvin One real workflow: a Tier-3 calendar write proposed, approved, executed, and independently verified"
    >
      <Flow stages={FLOWS['zarvin-one'].stages} reduced={reduced} />
    </PanelFrame>
  );
}

/* ── Sidecar ─────────────────────────────────────────────── */
function SidecarPanel({ reduced }) {
  return (
    <PanelFrame
      title="sidecar · support console (example)"
      ariaLabel="Sidecar example workflow: incoming request through human review"
    >
      <Flow stages={FLOWS.sidecar.stages} reduced={reduced} />
    </PanelFrame>
  );
}

/* ── OpenClaw / Hermes ───────────────────────────────────── */
function HermesPanel({ reduced }) {
  const f = FLOWS.openclaw;
  return (
    <>
      <PanelFrame
        title="hermes · supervised inspection (example)"
        ariaLabel="Hermes example workflow: request through verification, no external action performed"
      >
        <Flow stages={f.stages} reduced={reduced} />

        <div className="ep-audit">
          <div className="ep-audit-label">Sanitized audit-style excerpt: ordered events, not timestamps</div>
          <ol className="ep-audit-list">
            {f.audit.map((line) => <li key={line}>{line}</li>)}
          </ol>
        </div>
      </PanelFrame>

      <div className="ep-stack-split">
        <div className="ep-stack-tag">BUILT AROUND HERMES AGENT + OLLAMA + CUSTOM WORKFLOWS</div>
        <div className="ep-stack-cols">
          <div className="ep-stack-col">
            <div className="ep-stack-col-head">Open-source foundation</div>
            <ul>{f.openSource.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="ep-stack-col ep-stack-col--mine">
            <div className="ep-stack-col-head">Christopher's system layer</div>
            <ul>{f.systemLayer.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Help Nearby ─────────────────────────────────────────── */
function HelpNearbyPanel({ reduced }) {
  return (
    <PanelFrame
      title="help nearby · resource finder (example)"
      ariaLabel="Help Nearby example workflow: ZIP search through verification"
    >
      <Flow stages={FLOWS['help-nearby'].stages} reduced={reduced} />
    </PanelFrame>
  );
}

/* ── GroundRules ─────────────────────────────────────────── */
function GroundRulesPanel() {
  return (
    <PanelFrame
      title="groundrules · screening packet (representative)"
      ariaLabel="GroundRules representative screening report with source and verification labels"
    >
      <div className="ep-packet-note">REPRESENTATIVE OUTPUT: sample screening packet, not a live lookup</div>
      <dl className="ep-packet">
        {FLOWS.groundrules.rows.map((r) => (
          <div className="ep-packet-row" key={r.k}>
            <dt>{r.k}</dt>
            <dd>
              <span className="ep-packet-val">{r.v}</span>
              <StateTag state={r.tone === 'confirmed' ? 'verified' : r.tone === 'verify' ? 'review' : 'evidence'}>
                {r.tag}
              </StateTag>
            </dd>
          </div>
        ))}
      </dl>
    </PanelFrame>
  );
}

/* ── Parcel Reconstruction Workbench ─────────────────────── */
function ParcelEnginePanel({ reduced }) {
  return (
    <PanelFrame
      title="parcel-reconstruction · synthetic case A"
      ariaLabel="Parcel Reconstruction Workbench workflow on the synthetic Case A description"
    >
      <div className="ep-packet-note">SYNTHETIC BENCHMARK FROM THE REPOSITORY: not a real parcel, APN or legal description</div>
      <ol className="ep-flow">
        <Stage n="01" label="SOURCE" detail="Six courses read; every value linked to its span in the text." state="incoming" i={0} reduced={reduced} />
        <Stage n="02" label="RECONSTRUCT" detail="Drawn exactly as written. Misclosure 204.46 ft; no closing line is drawn." state="processing" i={1} reduced={reduced} />
        <Stage n="03" label="INVESTIGATE" detail="Course 5 read as S 89°50′02″ W instead of S 09°50′02″ W closes within 0.087 ft, and the stated parallel line agrees." state="processing" i={2} reduced={reduced} />
        <Stage n="04" label="REVIEW" detail="Proposed and unverified. Not applied. The technician decides." tag="REQUIRES A PERSON" state="review" i={3} reduced={reduced} />
        <Stage n="05" label="EXPORT" detail="DXF with true arcs, traverse file, CSV, SVG and report, with original and proposed kept on separate layers." state="export" i={4} reduced={reduced} last />
      </ol>
    </PanelFrame>
  );
}

const PANELS = {
  'zarvin-one': ZarvinPanel,
  sidecar: SidecarPanel,
  openclaw: HermesPanel,
  'help-nearby': HelpNearbyPanel,
  groundrules: GroundRulesPanel,
  'parcel-engine': ParcelEnginePanel,
};

const COPY = {
  'zarvin-one': {
    heading: 'What a real approval-gated action looks like.',
    body:
      'This traces an actual Job Ledger entry: a Tier-3 calendar write proposed, approved, executed, and independently verified against Google Calendar, with the account and event details redacted. It is the same path every consequential Zarvin action takes today, not a hypothetical.',
  },
  sidecar: {
    heading: 'How a draft actually gets built.',
    body:
      'This is a sanitized walkthrough of the Sidecar drafting loop: the same stages every ticket goes through, shown with example content instead of real customer data. Nothing here calls a live service.',
  },
  openclaw: {
    heading: 'What a supervised action looks like.',
    body:
      'OpenClaw proposes actions; it does not take them unsupervised. This is a sanitized example of the request → permission → execution → verification sequence, plus where the open-source foundation ends and the system layer Christopher built begins.',
  },
  'help-nearby': {
    heading: 'From a ZIP code to a next step.',
    body:
      'A representative walkthrough of the Help Nearby search flow: the same category structure the live prototype uses, ending with an honest reminder that resource data is not yet date-verified.',
  },
  groundrules: {
    heading: 'What a first-pass report actually shows.',
    body:
      'A representative screening packet: the same category structure GroundRules produces for a real address, with source and verification labels so it is clear what is confirmed, what is a signal, and what still needs a human to check.',
  },
  'parcel-engine': {
    heading: 'From a description that does not close to a decision.',
    body:
      'The workbench on its own synthetic benchmark: it draws the description as written, investigates the gap, finds a one-digit candidate with independent support, and stops for a technician. Nothing is applied automatically.',
  },
};

export default function EvidencePanel({ project }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const Panel = PANELS[project.slug];
  if (!Panel) return null;
  const copy = COPY[project.slug];
  const show = reduced || inView;

  return (
    <div className="container-wide evidence-block" ref={ref}>
      <div className="evidence-grid">
        <motion.div
          className="evidence-copy"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="idx">§ Evidence: how it actually works</div>
          <h2>{copy.heading}</h2>
          <p>{copy.body}</p>
          <div className="evidence-cta">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                Live demo ↗
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn">
                Source ↗
              </a>
            )}
          </div>
        </motion.div>
        <motion.div
          className="evidence-panel"
          initial="hidden"
          animate={show ? 'show' : 'hidden'}
        >
          <Panel reduced={reduced} />
        </motion.div>
      </div>
    </div>
  );
}
