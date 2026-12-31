# Ship a paid MVP as one person

_A paid product, self-serve or light-touch sales, built and operated by one person_

A solo founder or operator who can build, and whose main risk is building the wrong thing for six months.

A live product that takes money, with a kill date and a minimum viable feature set.

- Function: software
- Stages: 0-to-1
- Reviewed: 2026-12-31
- Time to first result: 4 to 8 weeks to a chargeable version
- Canonical: https://aipprentice.work/guides/ship-a-paid-mvp-solo

## The process

### 1. Cut to one job and one buyer

A ten-line spec: who pays, what they get, what triggers them to need it, what they do today instead. Anything not in those ten lines is not in the MVP.

- Artifact: A ten-line spec you could hand to a stranger.
- Time: Two hours
- Stop if: If the spec needs a second buyer type to make the economics work, you have two products.

### 2. Build the thinnest path to a chargeable transaction

Not the onboarding, not the settings, not the dashboard. The path from stranger to paid, and nothing else. The first version can be manual behind the curtain.

- Artifact: One flow, end to end, with a real payment.
- Time: Two to four weeks
- Stop if: If the flow cannot be described in five steps, it has already grown.

### 3. Take the boring infrastructure

One framework, one managed Postgres, one deploy target, one place for secrets. Every novel choice at this stage is a cost you pay at 2am when it breaks alone.

- Artifact: A deployment you can reproduce from scratch in an hour.
- Time: A day
- Stop if: If restoring the database requires a runbook you have not written, you are not done.

### 4. Add identity last

Single tenant first, or magic links. Twenty accounts do not need roles, teams, invitations and SSO. Adding auth before demand is how solo founders spend their month on password reset emails.

- Artifact: A login that produces an account and nothing more.
- Time: Half a day
- Stop if: If you are designing a permissions matrix before the first paying customer, stop.

### 5. Charge from day one

A free tier only if it recruits paying users. Otherwise a trial with a card, or a paid pilot. Free users who would never pay produce feedback that points the product the wrong way.

- Artifact: A live checkout and an invoice that looks professional.
- Time: Half a day
- Stop if: If nobody pays in eight weeks of asking, the problem is not expensive enough yet.

### 6. Instrument three events and ignore the rest

Signup, first value moment, payment. Everything else is a dashboard you will not read. Three events tell you where the flow leaks.

- Artifact: Three events with timestamps, and one weekly query.
- Time: Two hours
- Stop if: If you cannot answer where the flow leaks, you have no instrumentation, only analytics.

### 7. Write the kill date before launch

A date and a number: for example, twenty paying customers or six months, whichever comes first. Written down before launch, because after launch every week feels like it is about to turn.

- Artifact: A one-line commitment with a date and a threshold.
- Time: Ten minutes
- Stop if: No kill criteria means the decision gets made for you, by running out of money.

## Decisions that change the outcome

### Build custom, or assemble no-code?

No-code when the product is a form plus a database plus a notification and the buyer does not care how it works. Custom when the product is the workflow itself, or when per-seat pricing on the no-code stack exceeds what you charge.

Cost of getting it wrong: No-code debt arrives as a rebuild at the worst moment. Custom debt arrives as a month with no customers.

### Magic link or passwords?

Magic links for low-frequency B2B tools, passwords or OAuth for anything used daily. Every auth feature you add before revenue is a week you did not spend on distribution.

Cost of getting it wrong: Clever auth does not create demand. Missing password reset does create churn.

### How do you know it is working?

Twenty paying customers, or three months of consistent usage by five accounts you did not personally recruit. Anything else is friends being kind.

Cost of getting it wrong: Without a number, the product lives on hope and the kill decision never gets made.

## Buy it, self-host it, or build it

All four lean simple: clone it in a day or two and spend the saved money on distribution. Any test leaning hard the other way: buy or self-host, because the cost moves from licence fees to outages nobody can fix at 2am.

- Is the state just a list plus notes? Yes: cloning is realistic. A table, a form and a weekly review beat most SaaS for one seller. No: the product is a workflow engine and you are underestimating it.
- Does it sync with the outside world? Email, calendar and bank feeds are where clones die. Two-way sync, deduplication and OAuth renewal are months of work disguised as one afternoon.
- Does money or identity pass through it? Payments, invoicing, tax, authentication. Buy these. The failure mode is silent, expensive and occasionally legal.
- Will a second person need permissions? As soon as a freelancer, an assistant or a client needs scoped access, self-built tools lose to anything with roles and an audit trail.

### Authentication

- **Paid: Clerk, Auth0 or Supabase Auth**
  - Why: Password reset, sessions, MFA and the security work you will not do properly alone.
  - Cost model: free tier then per monthly active user
  - Hidden cost: Migration friction once users exist; auth is the hardest thing to move later
- **Open source: Keycloak or Ory, self-hosted**
  - Why: Standards-based and free, with enterprise-shaped complexity you may not need.
  - Cost model: free licence plus a server
  - Hidden cost: Upgrades, configuration and a second system to keep alive
- **Build it: Signed session cookies with a magic link**
  - Feasibility: high, effort: Half a day
  - What breaks: Password reset, MFA, account takeover handling, session revocation, and anything an enterprise buyer asks about in a security review.

Verdict: Build the session, rent the rest the moment a buyer asks about security. Magic link is enough until it is not.

### Billing and subscriptions

- **Paid: Stripe or Paddle**
  - Why: Tax, dunning, disputes and receipts are the product. Paddle also acts as merchant of record, which removes a tax registration problem for a solo seller.
  - Cost model: percentage per transaction plus fixed fee
  - Hidden cost: Merchant of record takes more per sale but removes compliance work
- **Open source: Lago or Hyperswitch, self-hosted**
  - Why: Usage metering and multi-provider routing without per-transaction pricing on the billing layer.
  - Cost model: free licence plus infrastructure
  - Hidden cost: You still need a payment processor underneath, and reconciliation becomes your job
- **Build it: Invoices plus a webhook handler**
  - Feasibility: low, effort: A week to look correct, longer to be correct
  - What breaks: Proration, failed payments, disputes, strong customer authentication, tax, refunds and the accounting you will hand to an accountant later.

Verdict: Never build billing. Build the pricing page; rent everything behind it.

### Transactional email

- **Paid: Resend or Postmark**
  - Why: Inbox placement for receipts, invites and password resets, with bounce and complaint handling.
  - Cost model: monthly, tiered by volume
  - Hidden cost: Separate domain from your marketing list so a campaign cannot hurt receipts
- **Open source: Postal or Listmonk**
  - Why: Fine at low volume on a warmed IP you control.
  - Cost model: free licence plus a server
  - Hidden cost: Reputation management, blocklists, and delivery debugging at the worst time
- **Build it: Direct SMTP**
  - Feasibility: low, effort: An hour to send, then the deliverability problem begins
  - What breaks: SPF, DKIM, DMARC, IP reputation, complaint loops. Receipts silently landing in spam is a support burden you cannot see.

Verdict: Rent transactional email from the first user. It is the cheapest insurance in the stack.

## What goes wrong

- Six weeks of settings screens before the first chargeable flow works.
- A free tier that attracts people who will never pay, then optimising for them.
- Building auth, billing or email because they felt like the interesting parts.
- No kill date, so the decision to stop gets made by the calendar instead of by you.

Source: https://aipprentice.work/guides/ship-a-paid-mvp-solo | machine-readable: https://aipprentice.work/guides/ship-a-paid-mvp-solo.md
