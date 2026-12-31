# Outbound for high-ticket consulting

_High-ticket consulting, 5,000 to 20,000 per project, no inbound yet_

A solo consultant or fractional operator who needs the first five to twenty clients and cannot wait for SEO.

A repeatable weekly motion that produces two to four qualified conversations a week from a named list.

- Function: sales
- Stages: 0-to-1
- Reviewed: 2026-12-31
- Time to first result: 2 to 4 weeks of consistent weekly volume
- Canonical: https://aipprentice.work/guides/outbound-high-ticket-consulting

## The process

### 1. Pick the wedge before the list

One problem, one buyer title, one trigger event. The wedge is a sentence you can say out loud: I fix X for Y when Z happens. If you cannot fill in Z, you have a topic, not a service.

- Artifact: One-sentence offer plus the three triggers that make a company a fit this month.
- Time: Half a day
- Stop if: If you cannot name fifty companies that fit, the wedge is too narrow or you do not know the market yet. Fix that before writing a single message.

### 2. Build fifty accounts by hand, with a reason each

Scraped volume is a trap at this size. Fifty accounts with a written reason beats five thousand without. The reason is the sentence you will use in the first line of the email.

- Artifact: A named list: company, buyer, trigger, one sentence of evidence, source link.
- Time: Two evenings
- Stop if: If your reason is generic enough to paste onto another company, it is not a reason.

### 3. Write the first touch as a diagnosis, not a pitch

Ninety to one hundred and forty words. One specific observation about their business, one hypothesis about the cost of leaving it, one question. No service list, no calendar link in the first touch, no attachment.

- Artifact: Three variants, each tied to one of the triggers.
- Time: One hour
- Stop if: If the message would still make sense sent to a different industry, it is a template and it will read like one.

### 4. Follow up three times with new information

Day three, day eight, day fourteen. Each follow-up adds something: a relevant example, a number from their own site, a short piece of work you did anyway. Bumping the thread with no new content is how outbound dies.

- Artifact: A cadence with the content of each touch decided in advance.
- Time: Ten minutes per account across two weeks
- Stop if: After the fourth touch with no reply, stop. Add them to a thirty-day re-check instead of a fifth message.

### 5. Run the call as a diagnostic

Five questions about how the problem shows up today, what they have tried, what it costs, who decides, and what happens if nothing changes. No deck. You are testing whether the problem is expensive enough to act on.

- Artifact: A call note with the five answers and a written recommendation.
- Time: Thirty minutes
- Stop if: If you cannot price it by the end of the call, the scope is unclear, not the buyer.

### 6. Close with one page and a payment link

A one-page scope: the problem in their words, what you will deliver, what you need from them, start date, price, payment terms. Send it within two hours of the call with a deposit link, not a proposal PDF three days later.

- Artifact: One-page scope plus a deposit invoice.
- Time: Twenty minutes
- Stop if: If the scope page runs past one page, you are selling a project you have not designed yet.

### 7. Track five fields only

Stage, last touch date, next action date, source, outcome. Every pipeline tool will invite you to model more. At one seller and fifty accounts, the next action date is the entire system.

- Artifact: A weekly list sorted by next action date.
- Time: Five minutes a day
- Stop if: If you cannot say today who you owe a reply to, the tooling is not the problem.

## Decisions that change the outcome

### Do you need a CRM at all?

Below roughly one hundred and fifty active accounts with a single seller, a table with next-action dates outperforms any CRM, because you will actually update it. Buy a CRM when a second person touches the pipeline, when a shared inbox matters, or when email and calendar sync saves more than the licence costs. That is usually the point where you hire help, not before.

Cost of getting it wrong: Buying early costs money and a week of setup; not buying at all costs deals you forget to follow up.

### Should you publish a price or hold it for the call?

Publish a starting range on your site, then quote the exact price after the diagnostic. A range filters out buyers who cannot afford you without wasting a call; an exact price before discovery forces you to scope blind.

Cost of getting it wrong: No range means more calls with unqualified buyers. Only a range means less negotiating room on the call.

### When do you conclude outbound is not working?

Two hundred contacts with under two percent reply means the list or the offer is wrong, not the copy. Change one of those two before touching the wording again.

Cost of getting it wrong: Rewriting copy against a bad list is the most common way founders spend three months learning nothing.

## Buy it, self-host it, or build it

All four lean simple: clone it in a day or two and spend the saved money on distribution. Any test leaning hard the other way: buy or self-host, because the cost moves from licence fees to outages nobody can fix at 2am.

- Is the state just a list plus notes? Yes: cloning is realistic. A table, a form and a weekly review beat most SaaS for one seller. No: the product is a workflow engine and you are underestimating it.
- Does it sync with the outside world? Email, calendar and bank feeds are where clones die. Two-way sync, deduplication and OAuth renewal are months of work disguised as one afternoon.
- Does money or identity pass through it? Payments, invoicing, tax, authentication. Buy these. The failure mode is silent, expensive and occasionally legal.
- Will a second person need permissions? As soon as a freelancer, an assistant or a client needs scoped access, self-built tools lose to anything with roles and an audit trail.

### Track fifty named accounts with a next-action date

- **Paid: Pipedrive or HubSpot Starter**
  - Why: Email sync, reminders and a mobile app you will actually use in the ten minutes between calls.
  - Cost model: per seat, monthly, tier rises with automation features
  - Hidden cost: Setup time and the temptation to model stages you do not have
- **Open source: Twenty or EspoCRM, self-hosted**
  - Why: Data stays on hardware you control and per-seat cost disappears. Worth it if you already run a server.
  - Cost model: free licence, your server, your upgrades
  - Hidden cost: Backups, upgrades, and the week you will spend on email sync that does not just work
- **Build it: A single table plus an LLM drafting the follow-ups**
  - Feasibility: high, effort: One to two days
  - What breaks: Two-way email and calendar sync, deduplication, multi-user permissions, and the mobile view you will want at the exact moment you cannot have it.

Verdict: Build it while you are the only seller. Move to a paid CRM the week a second person needs access, not before.

### Send cold email without wrecking your domain

- **Paid: A sending tool with its own warmed infrastructure**
  - Why: Deliverability is the whole product. Shared IPs, warmup and bounce handling are the reason to pay.
  - Cost model: monthly, priced by mailbox and volume
  - Hidden cost: Extra domains for cold outreach, because you should not burn the one your clients email you on
- **Open source: Self-hosted MTA on your own IP**
  - Why: Total control, and the only way to keep volumes private.
  - Cost model: server plus IP reputation work
  - Hidden cost: Blocklist management. At low volume your reputation never warms and every message lands in spam.
- **Build it: Script plus SMTP relay**
  - Feasibility: low, effort: A weekend to send, months to land in inboxes
  - What breaks: Deliverability, unsubscribe handling, bounce loops and abuse response. The code is trivial; the reputation is not.

Verdict: Never build the sending layer. Build the list and the copy, rent the delivery.

## What goes wrong

- Buying a CRM before the first ten clients, then spending two weeks configuring pipelines instead of sending messages.
- Sending to a scraped list of two thousand. The reply rate collapses and the domain gets burned for the accounts that mattered.
- Attaching a deck to the first touch. It answers questions the buyer has not asked yet.
- Following up with no new information, four times, and concluding outbound does not work.

Source: https://aipprentice.work/guides/outbound-high-ticket-consulting | machine-readable: https://aipprentice.work/guides/outbound-high-ticket-consulting.md
