// ============================================================
// Parcel Reconstruction Workbench: case study body
//
// Source of truth: the parcel-reconstruction repository, branch impl/m8-release-candidate at f27bf8d (2026-12-11), its docs
// (m7/README.md, m8/ACCEPTANCE_RESULTS.md, m8/KNOWN_LIMITATIONS.md) and the sanitized design handoff. Screenshots are real
// captures of the workbench running locally on the repository's synthetic examples. No County records, real APNs or private
// legal descriptions are shown, and no agency adoption or endorsement is claimed.
// Reuses the HeyHab case study primitives (hh-* styles) and the prc-* styles in case-study.css.
// ============================================================

import React from 'react';
import ParcelPreview from './ParcelPreview.jsx';

const IMG = '/images/parcel-reconstruction';

function Section({ index, label, title, children }) {
  return (
    <section className="case-section">
      <div className="case-section-head">
        <div className="idx">{index}: {label}</div>
        <h2 className="title">{title}</h2>
      </div>
      <div className="case-section-body">{children}</div>
    </section>
  );
}

function Shot({ src, alt, children }) {
  return (
    <figure className="hh-shot">
      <img src={`${IMG}/${src}.jpg`} alt={alt} loading="lazy" />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

function Table({ head, rows }) {
  return (
    <div className="hh-table-wrap">
      <table className="hh-table">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} data-label={head[i]}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const PIPELINE = [
  ['SOURCE', 'Typed text, a text PDF, or a screenshot or scan read by local OCR. The source is hashed and never edited.'],
  ['INTERPRET', 'Clauses are segmented and every bearing, distance and curve value is linked to its exact span in the text.'],
  ['RECONSTRUCT', 'Exact geometry chains from the point of beginning. Nothing is drawn after a course that cannot be resolved.'],
  ['VALIDATE', 'Closure only for a complete boundary, topology checks, and stated relations such as parallel lines.'],
  ['INVESTIGATE', 'A bounded search over common slips. Each candidate is rebuilt and validated on its own.'],
  ['DERIVE', 'Missing values are solved only from constraints the description states, and every solution is shown.'],
  ['REVIEW', 'The technician records a decision, bound to the source hash. Decisions never change the source.'],
  ['EXPORT', 'SVG, HTML report, CSV, JSON, DXF with true arcs and ArcGIS traverse files, with layers kept apart.'],
];

const SAFEGUARDS = [
  'Never assume an unknown incoming tangent is north.',
  'Never silently skip an unresolved boundary course.',
  'Never position later geometry from an unknown endpoint.',
  'Never report closure for an incomplete traverse.',
  'Never force an intentionally open description to close.',
  'Never manufacture a closing segment.',
  'Never silently change original source measurements.',
  'Never treat reference measurements as boundary courses without evidence.',
  'Never treat mathematical closure as proof of legal correctness.',
  'Never invent missing coordinates, measurements or reference geometry.',
  'Keep the original source separate from every proposed interpretation.',
  'Name every assumption, unresolved condition and unsupported construct.',
];

export default function ParcelReconstructionCaseStudy() {
  return (
    <>
      <Section index="01" label="Overview" title="A parcel that does not close is a question, not a drawing.">
        <p className="hh-lead">The Parcel Reconstruction Workbench reads a metes-and-bounds legal description and rebuilds the parcel one course at a time. It links every number to the words it came from, refuses to guess, and when the boundary does not close, it investigates why and hands the answer to a mapping technician to decide.</p>
        <ParcelPreview />
        <div className="hh-note">
          <p><b>Where it stands.</b> A local release candidate for controlled technician evaluation. Windows, ArcGIS Pro and MicroStation acceptance are pending. It is a mapping support tool, not survey or legal software, and every example on this page is synthetic.</p>
        </div>
      </Section>

      <Section index="02" label="The problem" title="One misread digit moves every point after it.">
        <p>A legal description is a chain of instructions: start here, go this direction for this distance, then the next. When the drawn shape fails to close, the error could be a typo in the record, an OCR slip, a curve read the wrong way, or a missing course. Finding it by hand means re-plotting and re-reading, often more than once.</p>
        <p>The fix must also be honest. Changing a number until the shape closes can produce a parcel that looks right and is wrong. The record has to stay as written, and any correction has to be a proposal a person can check.</p>
      </Section>

      <Section index="03" label="Why existing workflows are difficult" title="Tools that draw anyway hide the problem.">
        <p>My first version, Parcel Engine, worked like many plotting tools: it kept drawing. An audit of its geometry builder found it assumed a north tangent when none was stated, skipped curves it could not resolve and plotted the next course from the last good point, reported closure even for incomplete traverses, and listed self-intersections as checked when they were never run.</p>
        <p>Each of those makes a broken description look finished. The workbench was rebuilt around the opposite rule: a partial or non-closing result is acceptable when it is labelled accurately. A falsely completed parcel is not.</p>
      </Section>

      <Section index="04" label="What I built" title="Eight stages, each with its own record.">
        <ol className="prc-pipeline">{PIPELINE.map(([k, t]) => <li key={k}><b>{k}</b>{t}</li>)}</ol>
        <p>It runs on one computer. A small server on 127.0.0.1 serves a browser workbench built with the Python standard library and no web framework. Nothing is sent anywhere else.</p>
      </Section>

      <Section index="05" label="How it works" title="From text to a source-linked course table.">
        <p>A description is pasted or opened, and the workbench interprets it immediately. Each course row shows where its values came from, down to the page and character offset, and whether each value was stated, derived, or missing.</p>
        <Shot src="02-courses" alt="The Courses tab: six courses with bearing, distance, relations and source clause, beside the drawing with the original traverse and a proposed correction.">Courses tab on a synthetic six-course description. Unlinked street and parcel references are marked unresolved, not guessed.</Shot>
        <Shot src="07-curves" alt="A tangent curve, a reverse curve and a non-tangent curve with a stated radial bearing, drawn as true arcs.">Curves are built from stated anchors only: tangent, compound and reverse wording, or a radial bearing. A curve without that wording stays tangency unknown.</Shot>
      </Section>

      <Section index="06" label="Workflow demonstration" title="Case A: the investigation finds one digit.">
        <p>In the repository's synthetic benchmark, the description as written misses closing by 204.46 feet. The investigation tests bounded single changes, rebuilds each one, and ranks them. The top candidate reads Course 5 as S 89°50′02″ W instead of S 09°50′02″ W, a single "0" read as "8". That version closes within 0.087 feet.</p>
        <p>Closure alone would not be enough. The candidate is marked supported because the description itself says Course 5 runs parallel with Street A, which Course 1 follows at S 89°50′02″ W. The workbench still labels it PROPOSED and UNVERIFIED, and does not apply it.</p>
        <Shot src="03-investigation" alt="The Investigation tab ranking candidates, with the top one supported by a stated relationship, and the drawing showing original and proposed geometry.">Investigation tab: each candidate shows the original value, the proposed value, why it was generated, and its independent support.</Shot>
        <Shot src="06-derived" alt="A description whose last course has a general direction but no distance; the closing course is derived and shown as a dashed blue line.">When the last course gives only "southwesterly to the point of beginning", the workbench derives it from the stated geometry and marks it DERIVED, not stated.</Shot>
      </Section>

      <Section index="07" label="Technical architecture" title="Exact math, separate layers, no silent defaults.">
        <Table
          head={['Layer', 'What it does', 'Why']}
          rows={[
            ['Angles and units', 'Directions as integer arc-seconds and exact fraction unit conversions, including survey feet, chains, rods and links.', 'No floating-point drift between what was written and what is drawn.'],
            ['Source-linked record', 'Immutable source spans, measured values with provenance status, and original and candidate interpretations kept side by side.', 'A proposal can never overwrite the record.'],
            ['Geometry kernel', 'Exact line and arc segments, chain state with breaks and unpositioned fragments, closure only for a complete chain.', 'Gaps stay visible instead of being plotted around.'],
            ['Validation', 'Closure, area, exact intersections and overlaps, and stated relations once a technician links them.', 'A shape can close and still contradict its own text.'],
            ['Investigation', 'A fault catalogue and bounded deterministic search; each candidate is rebuilt through the same kernel.', 'Ranking by evidence, not by how good the shape looks.'],
            ['Constraint solving', 'Missing bearings and distances solved only from stated constraints and supplied reference geometry; every valid solution is returned.', 'No solution is chosen on the technician\'s behalf.'],
            ['Workbench and exports', 'Local server, layered drawing, decision log, and DXF with true ARC entities and ArcGIS traverse files.', 'Results move into mapping software without losing what is proposed.'],
          ]}
        />
        <p>The only required package is pydantic. OCR is optional and local: Tesseract, or the built-in Windows OCR.</p>
      </Section>

      <Section index="08" label="Validation and safeguards" title="Twelve rules, each with a test.">
        <ul className="prc-safeguards">{SAFEGUARDS.map((s) => <li key={s}>{s}</li>)}</ul>
        <p>Each safeguard has a test that runs against the production kernel. For the release candidate I wrote holdout descriptions that were never used during development, with expected geometry computed by a separate calculator and exports read back by independent parsers.</p>
        <Table
          head={['Holdout case', 'Result']}
          rows={[
            ['Ordinary boundary, curves (tangent, compound, reverse, non-tangent), commencement ties', 'Pass. Misclosures and DXF arc centres match the independent calculation.'],
            ['One bearing error', 'Candidate found, but reported conservatively as no defensible correction, and not applied.'],
            ['One distance error with two equal readings', 'Pass. Both shown, neither chosen.'],
            ['Missing last course', 'Pass. Derived exactly and marked DERIVED.'],
            ['Two parcels, exceptions and easements', 'Pass after fixes. Separate frames; exception courses kept out of the boundary.'],
            ['Degraded scans', 'Pass. A severely degraded scan reports unreadable bearings instead of correcting them.'],
            ['Two simultaneous errors', 'Unresolved by design. Multiple errors are not isolated yet.'],
          ]}
        />
        <p>The release candidate document reports 494 tests passing with 1 skipped. On the latest branch, my own local run gave 531 passed, 2 failed and 5 skipped; both failures are OCR environment checks on my machine.</p>
      </Section>

      <Section index="09" label="Human review" title="The technician decides, and the record stays.">
        <p>Decisions are approve for the record, reject, needs more evidence, or defer. Each is saved with the technician's name and note, bound to the SHA-256 of the source, and never alters the description, the extracted values or any candidate. Links to streets and supplied reference geometry are explicit technician actions, never inferred.</p>
        <Shot src="05-review" alt="The Review tab with a candidate selected, a decision menu set to needs more evidence, and an empty decision log.">Review tab. Proposed geometry stays labelled UNVERIFIED in every export, whatever the decision.</Shot>
        <Shot src="04-issues" alt="The Issues tab listing external references that are not described in the document, and one link made by explicit technician instruction.">Issues tab: references the description depends on but does not define are listed, not resolved automatically.</Shot>
      </Section>

      <Section index="10" label="Status and limitations" title="What it does today, and what it does not.">
        <Table
          head={['Status', 'What']}
          rows={[
            ['Works locally', 'Text, PDF and image input with optional local OCR; source-linked courses; exact lines and curves; validation; investigation; derived values; review decisions; exports.'],
            ['Pending acceptance', 'Windows launchers, ArcGIS Pro and MicroStation import were exercised in a Linux container and by independent parsers, not yet on the target machines.'],
            ['Known limits', 'Local coordinates only, no georeferencing. Plausible OCR digit misreads are flagged only below 0.80 confidence. One user and one document at a time.'],
            ['Not supported', 'Spirals and transitions, PLSS and lot-and-block without metes, handwriting, multi-column scans, and isolating two simultaneous errors.'],
          ]}
        />
        <p>The repository is private while the tool is in evaluation, so there is no public link yet.</p>
      </Section>
    </>
  );
}
