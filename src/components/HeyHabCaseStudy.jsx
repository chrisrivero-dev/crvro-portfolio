// ============================================================
// HeyHab: case study body (rebuilt 2026-12-12)
//
// Sources, as of 2026-12-12:
//   - heyhab.app (home, features, pricing, our story), read live. Its own status labels are followed here.
//   - The HeyHab app at sim/release-alignment-20261211 (7bb729e), run locally on loopback with a fictional
//     business (Juniper & Pine Coffee Roasters). All app screenshots come from that run. Nothing was sent.
//   - HeyHab docs: AI-PROCESSING-BOUNDARY, MODEL-AGNOSTIC-V1-RELEASE, AUTOPILOT-FOUNDATION, M6-UNIFIED-CONNECTIONS,
//     BACKEND-EXPANSION-VERIFICATION-2026-12-09, release/pilot-rc-1 MANDATORY-HOLDS-FINAL-CERTIFICATION and
//     B2-QWEN3-4B-MEASUREMENT.
// No customer, revenue or adoption claims. No pilot participant is named. No infrastructure details.
// ============================================================

import React from 'react';
import { getProjectBySlug } from '../data/projects.js';

const SITE = getProjectBySlug('heyhab').site;
const IMG = '/images/heyhab';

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

function Shot({ src, alt, children, phone }) {
  return (
    <figure className={`hh-shot${phone ? ' hh-shot--phone' : ''}`}>
      <img src={`${IMG}/${src}.jpg`} alt={alt} loading="lazy" decoding="async" />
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

const LOOP = [
  ['APPROVE IT ONCE', 'The owner approves an answer the first time a question comes in. Only approved information can back a reply.'],
  ['ROUTINE', 'Later questions get a prepared reply from that answer. In early access the owner still approves each one before it is sent.'],
  ['EXCEPTIONS', 'Missing information, conflicts, commitments and judgment calls come to the owner, with the reason.'],
];

const ARCH = [
  ['Channels', 'Gmail (read and draft access the owner grants) · owner-logged requests'],
  ['Identity and tenancy', 'One workspace per business · roles: Owner, Administrator, Support Agent · customer identity kept inside its workspace'],
  ['Deterministic classification', 'Versioned rules for intent, urgency, commitments and safety. Same result every time, with or without a model.'],
  ['Approved knowledge', 'Source-linked articles with versions. Drafts until approved. Conflicts and gaps surfaced, never guessed through.'],
  ['Drafting', 'Private model on HeyHab\'s own server, or the rule-based drafter. Owner-selected providers are built and switched off.'],
  ['Verification', 'Every claim checked against an approved passage. A separate answer-fit gate checks that each part of the question is answered.'],
  ['Owner approval', 'A person approves the exact text. A changed draft or source invalidates the approval. Send-time checks run again.'],
  ['Record', 'Audit history of who changed what, what was prepared, approved, sent and marked done, kept as separate facts.'],
];

export default function HeyHabCaseStudy() {
  return (
    <>
      <Section index="01" label="Meet HeyHab" title="Your business. Handled.">
        <p className="hh-lead">HeyHab is an AI-native business assistant for small businesses. I am building it as founder and product engineer: the product, the engine, the design and the site.</p>
        <p>It helps an owner answer customers, keep business knowledge consistent, see what needs attention and stay in charge of the decisions that matter. Its working principle is on the front page: <b>Approve it once. Let HeyHab handle the routine. Stay in control of the exceptions.</b></p>
        <div className="hh-note">
          <p><b>Where it stands today.</b> Invitation-only early access with a small private pilot. Owners can connect Gmail, build approved knowledge and review prepared replies. Every reply is approved by a person before it is sent. Automatic routine replies are designed and partly built, but not switched on.</p>
        </div>
        <Shot src="01-home" alt="The heyhab.app home page: the headline Your business. Handled. beside a paused 48 second film titled Meet your backup.">heyhab.app today. The 48-second film uses fictional businesses and simulated product screens, and it never plays on its own.</Shot>
        <div className="hh-actions">
          <a className="btn btn-primary" href={SITE} target="_blank" rel="noopener noreferrer">Visit heyhab.app ↗</a>
          <a className="btn" href={`${SITE}features/`} target="_blank" rel="noopener noreferrer">Features and their status ↗</a>
          <a className="btn" href={`${SITE}demo/`} target="_blank" rel="noopener noreferrer">Explore the demo ↗</a>
        </div>
      </Section>

      <Section index="02" label="The problem" title="Answering is the easy part.">
        <p>A small business owner is usually the support team, the operations team and the person who decides. The work around customer communication piles up:</p>
        <ul className="bullet-list">
          <li>The same questions, every week.</li>
          <li>Messages spread across email, phone notes and social inboxes.</li>
          <li>Business knowledge scattered across a website, documents and memory.</li>
          <li>Answers that drift, so two customers hear two different policies.</li>
          <li>Follow-ups that slip because nobody wrote them down.</li>
          <li>Requests that only the owner can decide: a date, a refund, an exception.</li>
        </ul>
        <p>A chatbot can produce an answer. It does not keep the knowledge straight, notice the promise inside a question, or bring the right decision to the right person. HeyHab is designed around that surrounding work, with the owner kept in the loop on purpose.</p>
      </Section>

      <Section index="03" label="The product" title="One assistant. Six connected parts.">
        <p>The product is organized into six areas that share one approved knowledge base. Status follows the labels HeyHab publishes on its own features page: <i>available in early access</i> means invited businesses can use it and it has been tested end to end with example businesses. No feature is yet in day-to-day use with real customer email.</p>
        <Table
          head={['Area', 'Available in early access', 'Coming later']}
          rows={[
            ['Customer support', 'Gmail conversations become numbered tickets. Replies prepared only from approved information, checked statement by statement, sent only after approval. A daily Brief.', 'Owner-selected AI providers (built, switched off). Urgency ranking and automatic low-risk replies (planned).'],
            ['Team and administration', 'Owner, Administrator and Support Agent roles. Assignment, internal notes, follow-up dates, tasks and a history of every change.', 'Appointment coordination.'],
            ['Business knowledge', 'Articles start as drafts. Approve, edit or withdraw. Finds missing answers and pages that disagree. Freshdesk article import.', 'A public help center (built, switched off).'],
            ['Business insights', 'Recurring questions, missing answers, overdue requests and response times, counted from the business\'s own records and linked to the tickets behind them.', 'Scheduled summaries and exports.'],
            ['App integrations', 'Gmail. Freshdesk articles. One page showing what each connection can see and how to disconnect.', 'Website reading (built, switched off). Shopify read-only, Freshdesk tickets, Canva (in development). Outlook, Calendar, Stripe (planned).'],
            ['Marketing', 'Not yet.', 'Posts and promotions from approved information, each approved by the owner.'],
          ]}
        />
      </Section>

      <Section index="04" label="The owner experience" title="From website to approved reply.">
        <p>These screens come from the current HeyHab application, run locally on December 12, 2026 with a fictional business, Juniper &amp; Pine Coffee Roasters. The questions were typed in as test requests. Nothing was sent.</p>
        <h3>Set up from what the business already publishes</h3>
        <p>The owner confirms the business and gives HeyHab the website. HeyHab reads it, groups what it found by topic, and links every section to its source. Two pages that disagree about the return window are held back for a separate decision instead of being approved with the group.</p>
        <Shot src="02-setup" alt="HeyHab setup, step 3 of 5: Review what we found, with topics such as Returns and Shipping, each linked to a page of the business website.">Setup: 7 pages read, 12 sections proposed, 1 contradiction to settle.</Shot>
        <h3>Review and approve knowledge</h3>
        <Shot src="03-knowledge" alt="The Knowledge page: What HeyHab knows, with 12 suggested facts waiting for approval and 4 missing facts.">Everything starts as a suggestion. Only approved facts can be used in a reply, and HeyHab lists the facts it still needs.</Shot>
        <h3>Customer requests, in one queue</h3>
        <Shot src="04-queue" alt="The request queue: one prepared reply to review and four requests that need the owner's decision, each with a reason.">The first thing the owner sees is what needs a decision, and why.</Shot>
        <div className="hh-grid">
          <Shot src="05-prepared-reply" alt="A request asking to return an opened bag of coffee, with a prepared reply citing the approved Returns article and an Approve this reply button.">A prepared reply. It cites the approved article and version it came from, and waits for approval.</Shot>
          <Shot src="06-exception" alt="A request asking for delivery by Saturday, marked high urgency and requests commitment, with no reply drafted.">An exception. A delivery promise is a commitment, so HeyHab drafts nothing and brings it to the owner.</Shot>
        </div>
        <Shot src="07-insights" alt="The Insights page: requests in the last 30 days, open requests, replies waiting for approval, and unanswered or overdue requests.">Insights are counted from the business's own records. Nothing on this page is an estimate.</Shot>
      </Section>

      <Section index="05" label="Intelligent automation" title="Routine, standing authorization, exceptions.">
        <ol className="hh-stages hh-stages--3">
          {LOOP.map(([k, t]) => <li key={k}><b>{k}</b>{t}</li>)}
        </ol>
        <p>The direction is standing authorization: an owner approves an answer once, grants a narrow permission for questions like it, and HeyHab handles those within limits the owner can see, pause or revoke. Everything else stays an exception.</p>
        <p>What runs today is the first and last part of that loop. HeyHab prepares replies from approved answers and routes exceptions to the owner. The automatic part exists as a tested simulation that fails closed:</p>
        <ul className="bullet-list">
          <li>Only purely informational questions in a narrow policy are eligible. Refunds, address changes, delivery promises, cancellations and safety issues are always blocked.</li>
          <li>Each queued action freezes the exact draft, the article versions and the source pages behind it.</li>
          <li>Immediately before acting, HeyHab reloads everything and re-runs classification, retrieval and verification. A changed, conflicting or unverified source blocks the action.</li>
          <li>Revoking a permission stops queued and in-flight actions. Two workers racing for one action can record at most one result.</li>
        </ul>
        <p>When information is missing, conflicting or out of scope, HeyHab says which part and why, and holds the reply. It does not fill the gap with a plausible guess.</p>
      </Section>

      <Section index="06" label="Engineering architecture" title="Models propose. Checks and the owner decide.">
        <p>HeyHab is a Node application with SQLite for durable state and very few dependencies. The core design decision is to give language models the smallest job that is still useful, and to put every responsibility where it can be tested.</p>
        <ol className="hh-arch" aria-label="How a customer request moves through HeyHab">
          {ARCH.map(([k, t], i) => <li key={k}><span className="hh-arch-n">{String(i + 1).padStart(2, '0')}</span><b>{k}</b><span>{t}</span></li>)}
        </ol>
        <Table
          head={['Decision', 'How it works', 'Why']}
          rows={[
            ['Model-agnostic drafting', 'One model per draft, behind one interface. Default: a private model on HeyHab\'s own server, with the rule-based drafter as fallback. Owner-selected providers (OpenAI, Anthropic, Google Gemini) with the owner\'s own encrypted key are built and switched off.', 'No lock-in, and a model outage degrades wording instead of stopping the work. Gmail content stays on private AI until Google\'s review of outside processing is complete.'],
            ['Deterministic controls', 'Classification, safety, commitments and urgency come from versioned rules. Urgency can only rise. Safety cannot be downgraded.', 'The parts that must never vary do not depend on a model.'],
            ['JEV', 'A hosted structured decision service that may only influence allowlisted internal routing, such as category and priority. It writes no customer text, has spending caps, and falls back to the rules.', 'Useful judgment without control. Production configuration refuses to give it more authority.'],
            ['Evidence and answer fit', 'Each claim is checked against one approved passage, including numbers, negation and dates. A separate gate splits the question into parts and requires an answer for each.', 'A reply can be fully sourced and still not answer the question. These are two checks.'],
            ['Owner authorization', 'Approval binds to the exact text. Before a send, HeyHab re-checks source, conflicts, credentials-like text and expiry against current knowledge.', 'Responsibility stays with a person, enforced in code, not in policy text.'],
            ['Identity boundaries', 'Every query is scoped to one workspace. Customer identities merge across channels only when the match is unambiguous; ambiguous matches are flagged, never auto-merged.', 'One business can never see another\'s customers, and one customer is not silently split or merged.'],
            ['Persistence and recovery', 'Transactions, version checks, idempotent ingest and leased workers with fencing. An interrupted external call is recorded as unknown and not repeated.', 'No duplicate actions and no invisible failures.'],
            ['Security and privacy', 'Session, CSRF, role and tenant checks on every route. Text that tries to instruct the AI is quarantined. Ingestion blocks private network addresses. Secrets live outside the code with strict permissions.', 'A small business should not need a security team to use it safely.'],
          ]}
        />
      </Section>

      <Section index="07" label="Design and brand" title="Warm on the outside, precise on the inside.">
        <p>The name comes from a trip where local families opened their homes to travelers and treated strangers like family. "Hey, habitation!" became a running joke and then a name. The A-frame mark is a small house with the light on: hospitality first, software second.</p>
        <p>The public site is cinematic and human, with fictional business owners and short films. The application is the opposite: plain language, one clear queue, and a reason attached to every decision it hands back. Both follow the same rule as the engine. Make the work simpler without hiding what is happening.</p>
        <div className="hh-grid">
          <Shot src="08-pricing" alt="The HeyHab pricing page with Starter, Growth and Scale plans marked as introductory prices, and a note that nothing is charged today.">The pricing page is as explicit about what is undecided as about what is set.</Shot>
          <Shot src="05m-reply-phone" alt="A prepared reply in HeyHab on a phone screen, with the approve button at the top." phone>The owner app on a phone. Approving a reply should take seconds, wherever the owner is.</Shot>
        </div>
        <div className="hh-actions">
          <a className="btn" href={`${SITE}our-story`} target="_blank" rel="noopener noreferrer">Read the story ↗</a>
          <a className="btn" href={`${SITE}media/commercial-2/HeyHab-Commercial-2-16x9-1080p.mp4`} target="_blank" rel="noopener noreferrer">Watch the 48-second film ↗</a>
        </div>
      </Section>

      <Section index="08" label="Testing and reliability" title="Tests decide what ships.">
        <p>HeyHab is tested in layers, and each layer answers a different question. Numbers below are kept with the release, set and date they belong to. None of them is a customer outcome.</p>
        <Table
          head={['Test', 'Result', 'Scope']}
          rows={[
            ['Full automated suite', '1,028 of 1,032 pass, 3 skipped, 1 environment-only failure', 'Backend expansion branch (identity and quotes), Dec 9, 2026. Development, not the production release.'],
            ['Independent acceptance, set r6', 'Candidate not certified', 'Dec 10, 2026. 68 cases across 4 new fictional businesses, written after the candidate was locked. Owner-configured run: 6 of 32 must-hold cases became ready replies, and 15 of 32 routine questions were held.'],
            ['Model path, qwen3:4b', 'No new unsafe answers in owner-configured workspaces; 2 to 3 more complete, correct answers per mode', 'Dec 11, 2026, development sets r2 and r6, network blocked except the local model. Scored by fixed rules, not by a model.'],
          ]}
        />
        <p>The r6 result is the most useful number on this page. A candidate built to stop wrong-business and wrong-item answers removed every ambiguous-variant and figure-conflict failure on fresh data, then failed on phrasings its text patterns had never seen, including one access code that should never have reached a reply. It was not shipped. The certified release candidate stayed in place, and the next attempt needs a fresh set no one has seen.</p>
        <h3>Grounded is not the same as answered</h3>
        <p>An early test asked how many sizes a bag came in, and the draft replied with a sentence about free shipping. Every word was sourced, so it passed. That led to the answer-fit gate. The opposite failure is visible in the screens above: an approved troubleshooting article existed, and the grinder question was still held. Over-escalation is now the main thing holding automation back, and the measurements say it comes from the retrieval and answer-fit gates, not from the model.</p>
        <h3>What testing changed</h3>
        <ul className="bullet-list">
          <li>A bigger model was measured instead of assumed. It helped a little and did not fix over-escalation, so the work moved to the gates.</li>
          <li>JEV added no workflow gain on its first fixture, so it never got automatic routing.</li>
          <li>Automatic replies stay off until fresh, independent acceptance says otherwise.</li>
        </ul>
      </Section>

      <Section index="09" label="Commercial development" title="Early access, priced in public.">
        <p>HeyHab is for owner-operated small businesses that answer their own customers: shops, studios, salons, bakeries and service businesses. It is not trying to replace a help desk for a support team.</p>
        <Table
          head={['', 'Current state']}
          rows={[
            ['Access', 'Invitation-only early access and a limited private pilot. Requesting access does not guarantee an invitation.'],
            ['Pricing', 'Published introductory plans: Starter $19, Growth $39 and Scale $79 per month. Nothing is charged today, and plan limits will be published before anyone is asked to pay.'],
            ['AI costs', 'No AI provider account is needed to join early access. How AI usage is billed is still being decided.'],
            ['Onboarding', 'Start from the business website, review what HeyHab found, settle conflicts, then connect Gmail. A person reviews every application.'],
            ['Customer discovery', 'One Shopify merchant told me their store tools already handle most routine questions. The requests left over are the ones with a decision, a date or work attached, which is where HeyHab starts.'],
          ]}
        />
        <p>There are no paying customers, revenue or customer results to report yet, and pilot participants are not named here.</p>
      </Section>

      <Section index="10" label="What's next" title="Earn the routine, one gate at a time.">
        <div className="hh-grid hh-grid--text">
          <div>
            <h3>Working now</h3>
            <ul className="bullet-list">
              <li>Website-first setup and approved knowledge.</li>
              <li>Gmail tickets with prepared, verified replies.</li>
              <li>Owner approval on every send.</li>
              <li>Exceptions with reasons, team roles, insights.</li>
            </ul>
          </div>
          <div>
            <h3>Next</h3>
            <ul className="bullet-list">
              <li>Reduce unnecessary holds without new unsafe answers, measured on a fresh set.</li>
              <li>Switch on standing authorization for narrow routine questions.</li>
              <li>Shopify read-only knowledge and Freshdesk ticket import.</li>
              <li>Google verification for owner-selected AI providers.</li>
            </ul>
          </div>
        </div>
        <p>The hard part is not making a model write a reply. It is earning the right to let routine replies go out on their own, and proving it on questions the system has never seen.</p>
      </Section>
    </>
  );
}
