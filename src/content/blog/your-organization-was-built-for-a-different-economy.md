---
title: 'Your organization was built for a different economy'
description: "AI makes some work cheap and other work more expensive. Org charts still encode the old prices, and that's where much of the productivity goes."
pubDate: 2026-12-13
heroImage: '/assets/ai-transformation.jpg'
readingTime: '9 min read'
tags: ['AI', 'Organizational Design', 'Leadership']
draft: false
---

AI can make the work inside a process dramatically cheaper without making the process much faster or any more valuable to the customer. The draft takes ten minutes instead of an afternoon, and the customer waits just as long.

Whether the individual gains are as large as people claim is still an open question. In [METR's 2025 study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), experienced developers believed AI had made them 20% faster when they were measured at 19% slower, and a [2026 follow-up](https://metr.org/blog/2026-02-24-uplift-update/) with newer tools was inconclusive.

I'm going to assume every reported gain is real anyway. Even then, the structure around the work can absorb most of them before the business sees anything.

Anthropic's economics team found something similar. After [interviewing 58 companies](https://www.anthropic.com/research/working-with-ai) about nearly 300 AI applications, the researchers concluded that "the highest-value applications involve wide-reaching organizational change." The evidence is qualitative, and the relationship appears to run both ways. Sometimes the AI only worked after the structure changed. Sometimes early success prompted the change.

An operations director put the organizational problem in one line: "The individual doesn't have the authority to change the work."

## Where the time goes

Take a sales proposal. Say it used to take 32 hours from request to send: 4 hours of preparation, 6 of review and 22 of approvals and waiting. AI cuts preparation to 10 minutes, which is 24 times faster on the task. The proposal now takes about 28 hours, a 12% improvement, and that assumes the faster drafts don't pile up in front of the reviewers.

None of this is new. It's Eliyahu Goldratt's theory of constraints, and it explains both [why AI productivity gains get lost downstream](/2025-dora-report-analysis-why-ai-rewards-engineers-who-think-beyond-code/) and [why shipping faster can make teams slower](/why-shipping-faster-makes-teams-slower/). Speed up a step that isn't the constraint and you mostly grow a queue.

Research on [roughly 25,000 Danish workers](https://www.nber.org/papers/w33777) found that chatbot users reported saving about 2.8% of their work hours, with no detectable change in earnings or hours worked. The data predates today's agents, but it shows why time saved and value realized have to be measured separately.

Before you speed up the approvals, understand why they exist. They were designed around a different set of costs.

## Your org chart is a price list

> Every organizational structure answers a cost question. The answers just get written down as boxes and lines instead of numbers.

In "The Dynamo and the Computer," the economic historian Paul David explained why electrification produced such disappointing early gains. Factories swapped steam engines for electric motors but kept the layouts built around a central drive shaft, with machines placed by their distance from the shaft instead of by the flow of the work.

The large gains came decades later, when factories reorganized around what distributed power made possible: layouts designed around the flow of work, new production processes and different ways of organizing labor. The motors didn't force any of that. They made it worth doing. [Erik Brynjolfsson, Daniel Rock and Chad Syverson](https://www.aeaweb.org/articles?id=10.1257/mac.20180386) describe the modern version as a productivity J-curve: the investments in process and organization come first, and the measured gains show up later.

Organizations have their own drive shafts.

Start with specialization. Expertise was expensive to build and hard to spread, so we concentrated it. A proposal needed a pricing specialist, a legal reviewer and a solutions engineer because few people could credibly cover all three.

AI lowers the cost of competent first-pass work outside your specialty. Knowing when that work is wrong stays expensive. AI can make parts of validation cheaper too, but production gets cheaper faster, so judgment becomes a growing share of what the work costs.

There's a separate risk underneath. When fewer people do the routine work that builds depth, [the supply of judgment itself can shrink](/ai-assistance-creates-capability-deficits/).

> Broader roles pay off where the specialist was mostly producing routine work. They backfire where the specialist was mostly catching expensive mistakes.

Specialization creates handoffs, and they were a reasonable price when the work on either side took days. You can't [coordinate your way out of a structure that creates coordination problems](/from-one-team-to-many-part-1-dont-add-subtract/). AI sharpens the point by changing the ratio.

Review and approvals accounted for 87.5% of the proposal's lead time before AI. Now they account for more than 99%. The coordination overhead didn't grow. Everything around it shrank. Those waiting hours aren't all paid labor. Their cost shows up as delayed revenue, lost deals and slower learning, which is exactly why they're easy to ignore.

Decision authority follows the same logic. Approval chains exist because decisions were expensive to get wrong and context was expensive to move. Strategic context and formal authority concentrated at the top, so decisions traveled up the hierarchy even when much of the relevant knowledge lived closer to the work.

AI makes it far cheaper to synthesize context and push it to the people doing the work. The consequences of getting a pricing decision wrong can still be just as expensive. Whether authority should move down depends on the decision: [how recoverable it is](/the-economics-of-being-wrong/), and whether the people closer to the work now have the context to make it well.

Capacity allocation decides whether the organization can do anything with the time it saves. Most organizations still allocate capacity to fixed teams through annual planning. That's a choice, not a law. It made sense in structures where moving people was slow and disruptive, and where the mix of valuable work shifted slowly enough that planning once a year looked cheaper than replanning as you learned.

AI changes where an additional hour of someone's time is most valuable. A function that needed ten people last year might produce the same output with five, while review or customer-facing work becomes the limit. A fixed budget hides the opportunity cost of leaving those five where they are.

Organizations built for change already work differently. They [fund outcomes instead of headcount](/from-one-team-to-many-part-4-beyond-the-single-collective/), revisit investments through the year as they learn where capacity pays off, and let people move toward the work. AI didn't invent that need. It makes locking capacity into an annual plan much harder to defend.

Across all four, AI reprices work unevenly. Execution gets cheap. Validation, judgment and the slow development of deep expertise get relatively more expensive. Traditional structures weren't mistakes. They were sensible answers to prices that are now changing, which is why flattening the hierarchy or merging every department misses.

> The structure needs to change where the economics changed, and hold where they didn't.

## What happens when you redesign the work

Redesign isn't always needed. In [Brynjolfsson, Danielle Li and Lindsey Raymond's](https://www.nber.org/papers/w31161) study of more than 5,000 customer support agents, an AI assistant raised issues resolved per hour by 14% on average, and by 34% for novices, inside the existing structure. The assistant helped agents resolve customer problems directly, and the researchers measured the gain at the level of the service being delivered. Where AI accelerates work that turns straight into a customer outcome, large gains are possible without redesigning the surrounding organization.

When the surrounding structure limits the gains, changing the work can produce a much larger return. Microsoft's Kathleen Hogan [wrote](https://blogs.microsoft.com/blog/2026/09/17/what-weve-learned-from-microsofts-own-ai-transformation/) that the company's early rollout helped people finish familiar tasks faster but rarely changed outcomes. The bigger gains came from redesigning whole workflows. In its cloud supply chain, average planning cycles fell from about 10 business days to under 2.5. A nine-person team shipped the first release of Copilot Cowork in 35 days. Those are Microsoft's own figures for specific workflows and one project, so they show what's possible, not what's typical.

I've seen the same economics play out without any AI at all. At Split, I [merged separate product and engineering teams](/beyond-static-teams-making-fluid-organizations-the-default/) into one collective that formed missions around customer problems. The group's share of all product releases went from 17.6% to 44.2%, and it shipped features that cut average customer activation time from 118 days to 4. Removing boundaries, distributing decisions and organizing around outcomes paid off with no agents involved. AI raises the stakes, because it makes keeping those boundaries far more expensive.

## The constraint keeps moving

Goldratt's five focusing steps end with a warning: once you break a constraint, go back to the start, and don't let inertia become the next one. That was always good advice. What's different now is how often you'll need it.

Anthropic's interviewees described constraints that kept moving. One engineer said the hard part had shifted to user testing and requirements gathering: "Code's no longer the problem." Even the people building these tools struggle to keep up. Fiona Fung, who leads engineering for Claude Code, described her first six-month roadmap [going out of date by month three](https://www.claude.com/blog/running-an-ai-native-engineering-org).

Constraints don't only migrate. AI also makes some work worth doing that wasn't before, because its cost collapsed. Cleanup nobody could justify, analysis nobody had time for and customers too small to serve can all change category. Opportunities move along with the bottlenecks.

Picture an organization that redesigns itself around today's AI capabilities. It speeds up execution and finds that validation is the constraint. It fixes validation and decisions become the constraint. It pushes decisions down and discovers it can't move people and money toward what's newly worth doing.

> A fixed AI-first operating model is a bet that the economics will stop moving.

The way out is to design organizations that reorganize the work continuously, and most leaders flinch at that. In their organizations, every reorg costs context, relationships and trust, and reshuffled teams lose the expertise that made them fast. That's what reorganizing looks like in a structure built to stand still. It doesn't have to look like that. AI didn't create this problem. It forces a decision many organizations have been putting off: becoming able to change shape as fast as the work changes.

What makes that cheap is changing different things at different rates.

Stewart Brand described the idea as [pace layers](https://jods.mitpress.mit.edu/pub/issue3-brand/release/2), first for buildings and then for whole civilizations: "Fast learns, slow remembers." In an organization, missions might change weekly and team composition monthly. Investment priorities might shift quarterly. Purpose, culture and the home teams where people build their expertise should change over years. My version of this, [stable collectives with dynamic missions](/the-core-principles-of-fluid-team-design/), came out of building fluid organizations long before agents were involved.

> The slow layers are what make the fast ones cheap to change.

Built that way, reorganizing stops being a disruptive event and becomes the way the organization works.

## Start with one value stream

You don't need a transformation program to find out whether your structure is eating your gains. You need a few weeks and one value stream that matters.

In the first week, map one customer or business outcome from request to delivery. Measure lead time, time spent working versus waiting, and how long decisions take.

In the second week, look at the structure through the four lenses:

- Specialization: which responsibilities could one person now cover, and where is specialist judgment still necessary?
- Handoffs: where does faster output pile up?
- Decision authority: which approvals are still necessary given the context now available?
- Capacity: where would the time you've freed up create more value?

In weeks three and four, change one thing that doesn't need a reorg. Remove an unnecessary approval, eliminate a handoff or make missing context available. Then measure again.

Track lead time, decision latency, quality, customer outcomes and cost per successful outcome. Separate structural changes from AI changes where you can, to improve attribution, and pick a workflow that runs often enough to give you an early signal within four weeks.

If the problem sits in team boundaries or ownership, give a small group responsibility for the outcome. That needs a sponsor, because it changes who decides what, and if you're the executive reading this, the sponsor is you. I've laid out [how to run that experiment](/running-you-first-fluid-team-experiment/) week by week.

## Stop designing for a fixed future

I wouldn't spend much time designing the ideal AI-first organization. Whatever answer you reach today will need revisiting sooner than you think. That would be true even if AI progress stalled tomorrow, because markets and customers keep moving too.

Redesigning for today's economics buys you a better structure for a while. Spend your time building an organization that can figure out what it needs to become, and has the ability to become it.

---

## Further reading

[The Goal](https://link.amazon/B0fBFQbk1) by Eliyahu Goldratt: The novel that introduced the theory of constraints, still the fastest way to understand why speeding up the wrong step only grows the queue

[Power and Prediction](https://link.amazon/B08wyniL0) by Ajay Agrawal, Joshua Gans and Avi Goldfarb: Why AI's biggest payoffs come from redesigning the system around it rather than dropping it into the existing one

[Brave New Work](https://amzn.to/4m6CWO0) by Aaron Dignan: A practical case for organizations that keep evolving how they work instead of reorganizing every few years

[Pace Layering: How Complex Systems Learn and Keep Learning](https://jods.mitpress.mit.edu/pub/issue3-brand/release/2) by Stewart Brand: The short essay behind fast and slow layers, and why the slow ones make the fast ones possible
