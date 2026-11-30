---
title: 'Your organization was built for a different economy'
description: "AI makes some work cheap and other work more expensive. Org charts still encode the old prices, and that's where much of the productivity goes."
pubDate: 2026-12-08
readingTime: '10 min read'
tags: ['AI', 'Organizational Design', 'Leadership']
draft: true
---

A company can make the work inside a process dramatically cheaper to do and leave the process itself almost exactly as slow, and no more valuable to the customer. Plenty of companies that rolled out AI this year are doing precisely that. The draft takes ten minutes instead of an afternoon, and the customer waits just as long.

Whether the individual gains are as large as people say is still an open question. In METR's 2025 study, experienced developers [believed AI had made them 20% faster](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) when they were measured at 19% slower, and the [2026 follow-up](https://metr.org/blog/2026-02-24-uplift-update/) found only weak evidence either way. Self-reports make a shaky foundation.

I'm going to set that debate aside and assume every reported gain is real. Even then, the structure around the work can absorb most of them before the business sees anything.

Anthropic's economics team got to a similar place from a different direction. After [interviewing 58 companies](https://www.anthropic.com/research/working-with-ai) about nearly 300 AI applications, the researchers concluded that "the highest-value applications involve wide-reaching organizational change." Many of the simple uses that fit neatly into existing structures rated low. An operations director explained why bottom-up adoption stalls: "The individual doesn't have the authority to change the work."

The researchers don't claim the redesign caused the value. In some cases the AI only worked after the structure changed. In others, early success forced the structural change downstream. Either way, the big results and the redesign showed up together, and the evidence is interviewees' own assessments rather than controlled tests.

That observation about authority explains more about AI returns than most adoption dashboards do.

## Where the time goes

Take a sales proposal. Say it used to take 32 hours from request to send: 4 hours of preparation, 6 of review and 22 of approvals and waiting. AI cuts preparation to 10 minutes, which is 24 times faster on the task. The proposal now takes about 28 hours, a 12% improvement, and that assumes the faster drafts don't pile up in front of the reviewers.

None of this is new. It's Eliyahu Goldratt's theory of constraints, and I've applied it to AI before, in my [analysis of the 2025 DORA report](/2025-dora-report-analysis-why-ai-rewards-engineers-who-think-beyond-code/) and in [Why shipping faster makes teams slower](/why-shipping-faster-makes-teams-slower/). Speed up a step that isn't the constraint and you mostly grow a queue.

The broader data rhymes. Across roughly 25,000 Danish workers in occupations exposed to AI, [Anders Humlum and Emilie Vestergaard](https://www.nber.org/papers/w33777) found that chatbot users reported saving about 2.8% of their work hours, with no detectable effect on earnings or hours worked. Their data covers chatbots in 2023 and 2024, not today's agents, so I wouldn't treat it as a forecast. It does show that reported time savings don't automatically show up anywhere else in the system.

The obvious fix is to speed up the approvals. Those 22 hours exist for reasons, and the reasons are where this gets interesting.

## Your org chart is a price list

Every organizational structure answers a cost question. The answers just get written down as boxes and lines instead of numbers.

Electrification is the cleanest precedent. In "The Dynamo and the Computer," published in 1990, the economic historian Paul David showed how little factories gained when they first swapped steam engines for electric motors. Steam had dictated the layout: one engine, a central drive shaft, belts running to every machine, and machines placed by their distance from the shaft rather than by the flow of the product. Early adopters kept the layout and changed the power source. The large gains arrived decades later, once factories invested in what distributed electric power made possible: single-story plants laid out around the flow of work, new production processes and new ways of organizing labor. The motors didn't force any of that. They made it worth doing. [Erik Brynjolfsson, Daniel Rock and Chad Syverson](https://www.aeaweb.org/articles?id=10.1257/mac.20180386) describe the modern version as a productivity J-curve: the investments in process and organization come first, and the measured gains show up later.

Organizations have their own drive shafts, and they show up in four places.

Start with specialization. Expertise was expensive to build and hard to spread, so we concentrated it. A proposal needed a pricing specialist, a legal reviewer and a solutions engineer because nobody could credibly cover all three. AI lowers the cost of competent first-pass work outside your specialty. It lowers the cost of knowing when that work is wrong far less. AI can make parts of validation cheaper too, but production usually gets cheaper faster, so judgment becomes a larger share of what the work costs. A separate risk sits underneath: when fewer people do the routine work that builds depth, the supply of judgment itself can shrink, which I wrote about in [AI assistance creates capability deficits](/ai-assistance-creates-capability-deficits/). Broader roles pay off where the specialist was mostly producing routine work. They backfire where the specialist was mostly catching expensive mistakes.

Handoffs come next. Specialization creates them, and they were a reasonable price when the work on either side took days. In [From one team to many](/from-one-team-to-many-part-1-dont-add-subtract/), I argued that you can't coordinate your way out of a structure that creates coordination problems. AI sharpens the point by changing the ratio. In the proposal, review and approvals were already 28 of the 32 hours. After AI, they're 28 of just over 28. The coordination overhead didn't grow. Everything around it shrank, so it now accounts for nearly all the time the customer spends waiting. Those waiting hours aren't all paid labor. Their cost shows up as delayed revenue, lost deals and slower learning, which is exactly why they're easy to ignore.

Decision authority follows the same logic. Approval chains exist because decisions were expensive to get wrong and information was expensive to move. Executives had the full picture, so decisions traveled up to where the information lived. AI makes it far cheaper to synthesize context and push it to the people doing the work. It does nothing to make a bad pricing decision less costly. Whether authority should move down depends on the decision: how recoverable it is, and whether the people closer to the work now have the context to make it well. I covered that distinction in [The economics of being wrong](/the-economics-of-being-wrong/).

Capacity allocation is where the old assumptions break first. Annual plans and fixed headcount per team made sense when reallocating was slow and the mix of valuable work shifted slowly too. Planning once a year was cheaper than replanning constantly. AI weakens the second half of that bargain, because it changes the marginal return on capacity unevenly. A function that needed ten people last year might produce the same output with five, while review or customer-facing work becomes the limit. A fixed budget hides the opportunity cost of leaving those five where they are. People still can't be moved like money, since expertise and relationships take time to rebuild, so reshuffling everyone each quarter would be its own mistake. What pays is being able to point some capacity at a new constraint without waiting for next year's plan.

Across all four, AI reprices work unevenly. Execution gets cheap. Validation, judgment and the slow development of deep expertise get relatively more expensive. That's why flattening the hierarchy or merging every department misses. The structure needs to change where the economics changed, and hold where they didn't.

> Traditional structures weren't mistakes. They were sensible answers to prices that are now changing.

## What happens when you redesign the work

Start with when redesign isn't needed. In [Brynjolfsson, Danielle Li and Lindsey Raymond's](https://www.nber.org/papers/w31161) study of more than 5,000 customer support agents, an AI assistant raised issues resolved per hour by 14% on average, and by 34% for novices, inside the existing structure. The assistant helped agents resolve customer problems directly, and the researchers measured the gain at the level of the service being delivered. Where AI accelerates work that turns straight into a customer outcome, large gains are possible without redesigning the surrounding organization.

Where the constraint sits somewhere else, the results come from changing the work. Microsoft's Kathleen Hogan [wrote](https://blogs.microsoft.com/blog/2026/09/17/what-weve-learned-from-microsofts-own-ai-transformation/) that the company's early rollout helped people finish familiar tasks faster but rarely changed outcomes. The bigger gains came from redesigning whole workflows. In its cloud supply chain, average planning cycles fell from about 10 business days to under 2.5. A nine-person team shipped the first release of Copilot Cowork in 35 days. Those are Microsoft's own figures for specific workflows and one project, so they show what's possible, not what's typical. Anthropic's interviewees described similar moves: one company merged its sales, account and customer success roles, and another collapsed design, product, engineering and QA into a single role.

I've seen the same economics play out without any AI at all. At Split, I merged separate product and engineering teams into one collective that formed missions around customer problems. The group's share of all product releases went from 17.6% to 44.2%, and it shipped features that cut average customer activation time from 118 days to 4. I described how it worked in [Beyond static teams](/beyond-static-teams-making-fluid-organizations-the-default/). Removing boundaries, distributing decisions and organizing around outcomes paid off with no agents involved. AI raises the stakes, because it makes keeping those boundaries far more expensive.

## The constraint keeps moving

Goldratt's five focusing steps end with a warning: once you break a constraint, go back to the start, and don't let inertia become the next one. That was always good advice. What's different now is how often you'll need it.

Anthropic's interviewees kept describing a bottleneck that wouldn't sit still. One engineer said the hard part had moved to user testing and requirements gathering: "Code's no longer the problem." Companies described vendor-built systems made obsolete by the next jump in model capability, and one employee said of a system, "It'll be obsolete in three months." Fiona Fung, who leads engineering for Claude Code, described her first six-month roadmap [going out of date by month three](https://www.claude.com/blog/running-an-ai-native-engineering-org), and said "the right balance of trust vs. verify will keep changing as the models improve."

Constraints don't only migrate. AI also makes some work worth doing that wasn't before, because its cost collapsed. Cleanup nobody could justify, analysis nobody had time for and customers too small to serve can all change category. Opportunities move along with the bottlenecks.

So an organization that redesigns itself around today's AI capabilities should expect the design to go stale. It speeds up execution and finds that validation is the constraint. It fixes validation and decisions become the constraint. It pushes decisions down and discovers it can't move people and money toward what's newly worth doing. The sequence is illustrative. The dynamic isn't. A fixed AI-native operating model is a bet that the economics will stop moving.

Constant reorganization doesn't solve that either. Every reorg costs context, relationships and trust, and teams that are always being reshuffled never build the expertise that makes them fast. Keeping up means changing different things at different rates.

Stewart Brand described the idea as [pace layers](https://jods.mitpress.mit.edu/pub/issue3-brand/release/2), first for buildings and then for whole civilizations: "Fast learns, slow remembers." In an organization, missions might change weekly and team composition monthly. Investment priorities might shift quarterly. Purpose, culture and the home teams where people build their expertise should change over years. The slow layers are what make the fast ones cheap to change. My version of this, [stable collectives with dynamic missions](/the-core-principles-of-fluid-team-design/), came out of building fluid organizations long before agents were involved.

Adaptability in this sense lowers the cost of changing. It doesn't mean changing more often, and sometimes the right call is to leave the structure alone.

## Start with one value stream

You don't need a transformation program to find out whether your structure is eating your gains. You need a few weeks and one value stream that matters.

| Week   | Activity                                                                                                                                                                                                                                                                                                                                                                             | What you learn                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 1      | Map one customer or business outcome from request to delivery. Measure lead time, time spent working versus waiting, and how long decisions take.                                                                                                                                                                                                                                    | Where work waits and which decisions stall                |
| 2      | Ask one question per structure. Specialization: which responsibilities could one person now cover, and where is specialist judgment still needed? Handoffs: where does faster output pile up waiting for another person or team? Decision authority: which approvals are still necessary given the context now available? Capacity: where would freed-up capacity create more value? | Which structure is holding the gains                      |
| 3 to 4 | Remove one constraint that doesn't need a reorg: an approval step, a handoff, a missing piece of context. Measure again.                                                                                                                                                                                                                                                             | An early read on whether the structure is part of the gap |

Keep the structural changes separate from the AI changes where you can, so you have a better read on which one moved the numbers. Separating them helps attribution. It doesn't prove cause. Track lead time, decision latency, quality, the customer outcome and cost per successful outcome. Pick a workflow that runs often. Four weeks gives you an early signal in a high-volume workflow, not proof of a durable improvement.

If the diagnostic points at boundaries or ownership, the next step is giving a small group ownership of the outcome. That needs a sponsor, because it changes who decides what. If you're the executive reading this, the sponsor is you. I've laid out the week-by-week plan in [Running your first fluid team experiment](/running-you-first-fluid-team-experiment/).

## Stop designing for a fixed future

You can keep buying better tools, raising adoption and accelerating individual work. If the structure that work flows through stays priced for an economy that's disappearing, you'll keep paying for capacity you can't use.

I wouldn't spend much time designing the ideal AI-native organization. Whatever answer you reach today will need revisiting sooner than you think, and it would need revisiting even if AI progress stalled tomorrow, because markets and customers keep moving too.

Redesigning for today's economics buys you a better structure for a while. Spend your time building an organization that can figure out what it needs to become, and has the ability to become it.

---

_Disclosure: I co-founded Splice Labs, which builds agentic organizational systems. This article doesn't discuss its products._

## Further reading

[The Goal](https://amzn.to/PLACEHOLDER) by Eliyahu Goldratt: The novel that introduced the theory of constraints, still the fastest way to understand why speeding up the wrong step only grows the queue

[Power and Prediction](https://amzn.to/PLACEHOLDER) by Ajay Agrawal, Joshua Gans and Avi Goldfarb: Why AI's biggest payoffs come from redesigning the system around it rather than dropping it into the existing one

[Brave New Work](https://amzn.to/4m6CWO0) by Aaron Dignan: A practical case for organizations that keep evolving how they work instead of reorganizing every few years

[Pace Layering: How Complex Systems Learn and Keep Learning](https://jods.mitpress.mit.edu/pub/issue3-brand/release/2) by Stewart Brand: The short essay behind fast and slow layers, and why the slow ones make the fast ones possible
