# Content-led demand for a niche service

_Inbound, long consideration, 1,000 to 5,000 per engagement or a low-priced product_

A one-person business whose buyer researches before they buy, and who can be found by a specific question.

A small set of decision pages that rank, get cited by assistants, and convert into conversations.

- Function: marketing
- Stages: 0-to-1, 1-to-10
- Reviewed: 2026-12-31
- Time to first result: 8 to 16 weeks before the first qualified inbound conversation
- Canonical: https://aipprentice.work/guides/content-led-demand-niche-service

## The process

### 1. Pick one question the buyer types before they know you exist

Not a topic, a question with a decision attached: which tool, which structure, whether to hire, how much to charge. One cluster for ninety days. A blog with twelve topics is a hobby with metadata.

- Artifact: One question, the five sub-questions under it, and the search intent each one carries.
- Time: Two hours
- Stop if: If you cannot name the decision the reader is trying to make, the page has no job.

### 2. Answer it as a decision page, not an article

Options, the criteria that actually separate them, a verdict for a named situation, and a date on every fact. A page that lists twelve tools with no verdict is a directory; directories do not earn trust.

- Artifact: One page with: the situation, the options, the criteria, the verdict, the caveats.
- Time: Half a day per page
- Stop if: If the verdict would be the same for every reader, you have not segmented the situation.

### 3. Make the page readable by an assistant, not just a browser

A markdown twin, a factual summary written for models, dated verification, and permalinks that machines can follow. Assistants increasingly answer the question before the reader opens a tab, so the page has to be quotable.

- Artifact: Markdown twin, structured data, and one paragraph that states the facts plainly.
- Time: One hour per page
- Stop if: If an assistant could cite your page and still get the answer wrong, the facts are buried in prose.

### 4. Distribute in two places for ninety days

Two channels, chosen because the buyer is already there, not because they are fun. Publish, then repurpose once per piece into the second channel. Consistency beats reach at this size.

- Artifact: A ninety-day schedule with one piece per week and its repurposing.
- Time: Two hours a week
- Stop if: If the channel has no record of sending you a single visitor in six weeks, drop it and keep the one that does.

### 5. Convert with one offer per page

Every page ends with the same single next step, chosen for that page's reader: a template, a call, a tool. No popups, no exit intent, no email gate on the answer itself.

- Artifact: One call to action per page, matched to the decision on that page.
- Time: Fifteen minutes per page
- Stop if: If two offers compete on one page, neither converts.

### 6. Measure conversations, not sessions

Track qualified conversations and citations. Pageviews reward the wrong pages, and at this size a hundred readers who are not buyers are worth less than one that books a call.

- Artifact: A weekly count: qualified conversations, citations, pages that produced them.
- Time: Ten minutes a week
- Stop if: Three months of publishing with zero qualified conversations means the question is wrong, not the writing.

## Decisions that change the outcome

### How often should you publish?

One decision page a week beats five posts a week. Depth compounds because it earns links and citations; volume decays because nobody links to the fourth take on the same topic.

Cost of getting it wrong: Daily shallow posts train an audience that does not buy. Weekly depth trains one that does.

### Should you gate the guide to build a list?

Never gate the answer. Gate the tool, the template or the dataset. A gated answer gets shared less, cited less and ranks worse, which defeats the reason for writing it.

Cost of getting it wrong: Gating buys an email list of people who wanted the answer for free, and costs the citations that produce buyers.

### When is content the wrong channel entirely?

When the buyer is a short list of named companies, outbound wins. Content works when many similar buyers share the same question and the answer can be published once.

Cost of getting it wrong: Writing for fifty known accounts is slow outbound with extra steps.

## Buy it, self-host it, or build it

All four lean simple: clone it in a day or two and spend the saved money on distribution. Any test leaning hard the other way: buy or self-host, because the cost moves from licence fees to outages nobody can fix at 2am.

- Is the state just a list plus notes? Yes: cloning is realistic. A table, a form and a weekly review beat most SaaS for one seller. No: the product is a workflow engine and you are underestimating it.
- Does it sync with the outside world? Email, calendar and bank feeds are where clones die. Two-way sync, deduplication and OAuth renewal are months of work disguised as one afternoon.
- Does money or identity pass through it? Payments, invoicing, tax, authentication. Buy these. The failure mode is silent, expensive and occasionally legal.
- Will a second person need permissions? As soon as a freelancer, an assistant or a client needs scoped access, self-built tools lose to anything with roles and an audit trail.

### Send a newsletter or a sequence

- **Paid: beehiiv or Kit**
  - Why: Deliverability, unsubscribe handling and a referral loop are the product. You are renting inbox placement.
  - Cost model: monthly, tiered by subscriber count
  - Hidden cost: The list is portable but the reputation is not; leaving costs deliverability
- **Open source: Listmonk, self-hosted**
  - Why: Cheap, private, and fine once you have a warmed IP and a small list.
  - Cost model: free licence plus a server
  - Hidden cost: IP reputation, bounce processing, and the day the queue jams
- **Build it: SMTP plus templates and a suppression table**
  - Feasibility: medium, effort: Two days to send, weeks to deliver reliably
  - What breaks: Deliverability, one-click unsubscribe, DMARC alignment, abuse complaints. The sending is easy; being allowed to send is not.

Verdict: Rent delivery until the list pays more than the subscription. Build only the segmentation you actually use.

### Analytics you can trust

- **Paid: Google Analytics 4**
  - Why: Free, universal, and everyone knows it. Also the reason half your sessions look like bots.
  - Cost model: free, with consent obligations in the EU and UK
  - Hidden cost: Cookie banners, sampling, and definitions that change under you
- **Open source: Plausible or Umami, self-hosted**
  - Why: No cookies, numbers you can explain, and a page view that means a page view.
  - Cost model: free licence plus a server
  - Hidden cost: You own the uptime and the upgrades
- **Build it: One events table and a weekly query**
  - Feasibility: high, effort: Half a day
  - What breaks: Bot filtering, consent handling, and every dashboard someone will ask for later.

Verdict: Build the five numbers you actually decide on. Rent anything that needs bot filtering or consent flows.

## What goes wrong

- Twelve topics in month one, none of them a question a buyer types.
- A tools directory with no verdict, which is the most common way to look like everyone else.
- Gating the answer and wondering why nobody links to it.
- Celebrating traffic while the calendar stays empty.

Source: https://aipprentice.work/guides/content-led-demand-niche-service | machine-readable: https://aipprentice.work/guides/content-led-demand-niche-service.md
