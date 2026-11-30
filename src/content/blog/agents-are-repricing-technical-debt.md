---
title: 'Agents are repricing technical debt'
description: 'Agents pay interest on debt differently than people do, and they make some of it far cheaper to pay off. The debt worth fixing is changing.'
pubDate: 2026-12-08
readingTime: '9 min read'
tags: ['AI', 'Software Development']
draft: true
---

A coding agent at Google was investigating a bug when it opened a test file and found a TODO pointing at a different bug. That one had been fixed in 2023. Nobody had deleted the comment, so the agent spent several steps researching a problem that no longer existed.

Sam Saccone and Madhuri Garikapati published that trace in November, in a [Google analysis of agent distraction](https://developers.googleblog.com/agent-distraction/) covering hundreds of millions of agent steps. Sessions where an agent took an unrequested detour after a bug-linked TODO used 70% more steps, 77% more tokens and 105% more wait time than sessions without one.

There's something faintly absurd about paying an agent to research a bug that was already fixed. It's also the least interesting thing in the data. Agents change what debt costs to carry and what it costs to pay off, and for some debt those two changes pull in opposite directions.

## Two problems behind one number

Detours are rare. Agents hit a bug-linked TODO in 13% of file-reading sessions and ignored it 94% of the time. Of the 6% of encounters they followed, 83% weren't requested.

Google's numbers don't reveal the fleet-wide cost. The cost I'd worry about isn't tokens. It's the developer who has to stop and pull an agent back from work nobody asked for.

The headline also hides two different problems. About two-fifths of the unprompted detours chased tickets that were already closed. That's stale information, and it's a debt problem. More than half went after bugs that were still open, where the comment was accurate and the agent widened its own scope, editing code in 39% of those cases.

Google's second example shows what that looks like. An agent investigating a bug found a TODO, decided on its own to "fix" the code and changed it, until the developer pushed back and the agent conceded it had overstepped. No amount of comment cleanup prevents that. It's an authority problem, the one I took on in [Autonomy is an architectural property](/autonomy-is-an-architectural-property).

Not every unrequested step is waste, either. An agent that checks an open bug in the code it's about to change is doing what a careful engineer would. Google's numbers lump that diligence in with the detours.

## Debt has always had a variable price

Ward Cunningham's [1992 report](https://c2.com/doc/oopsla92.html), the one that introduced the metaphor, already holds the idea that matters here. He wrote that every minute spent on not-quite-right code counts as interest on the debt. Interest accrues per encounter. What a piece of debt costs depends on how often someone runs into it and what each run-in costs them.

Neither number is fixed. A stale comment in a file nobody opens costs nothing. The same comment in a file every change touches gets paid for again and again. Adam Tornhill built a practice on that observation in [Software Design X-Rays](https://www.oreilly.com/library/view/software-design-x-rays/9781680505795/): debt hurts most where code changes most, so that's where repayment earns its keep.

When I built the [technical debt simulator](https://www.arielperez.io/tools/technical-debt-simulator), debt grew with every change and dragged on the changes that followed. In [Why shipping faster makes teams slower](/why-shipping-faster-makes-teams-slower), I argued that AI leaves that relationship alone and simply increases the number of changes, so it multiplies whatever friction rate you already have.

A week later, in [The highest-leverage investment in software isn't AI, it's structure](/the-highest-leverage-investment-in-software-isnt-ai-its-structure), I ranked AI last because it multiplies output without changing the underlying economics. That still holds for structure. Agents don't remove the drag a tightly coupled system imposes on every change.

I modeled one side of the ledger, though. AI-assisted development is already accelerating debt accumulation in the projects researchers have studied. But agents also read code differently than people do, and they make some debt dramatically cheaper to clear. A single friction rate can't capture debt that gets more expensive to carry while other debt gets cheap to pay down.

## Agents pay interest differently

An agent doesn't read a codebase the way the people who wrote it do. It reads widely and treats what it finds as guidance, without the tacit knowledge that tells an engineer a five-year-old TODO is noise. When Thibaud Gloaguen and colleagues [evaluated AGENTS.md files](https://arxiv.org/abs/2602.11988), agents followed the instructions faithfully, and that's exactly why the files raised costs: agents explored and tested more without resolving more tasks.

That changes where interest gets paid. Google's exposures came from file-reading sessions, so agents met debt in code they were reading, not just code they were changing. My simulator only charges interest when the system changes. With agents, I expect a real share of the bill to land on reads, wherever stale or tangled code shapes how the agent reasons or validates, though nobody has measured that share yet.

Code health shows the price depends on the model. A [pre-registered study of 465 agent-authored pull requests](https://arxiv.org/abs/2610.21914) found an agentic review pipeline used a fifth to a third fewer tokens on healthy code, with file size doing much of the work. In a [refactoring study](https://arxiv.org/abs/2601.02200), five medium-sized open models broke unhealthy code 17% to 45% more often, while Claude Sonnet 4.5 and Claude Code showed no significant difference.

Both studies include CodeScene researchers, and CodeScene sells the metric. Thoughtworks flagged [AI-friendly code design](https://www.thoughtworks.com/radar/techniques/ai-friendly-code-design) back in April 2025, so the idea isn't new. The price tag is. All of this sits at the cheap end of debt: comments and file-level code smells.

## Repayment got cheaper, and verification became the bottleneck

This side of the ledger has the strongest evidence. Google set a demanding bar for its [LLM-assisted migrations](https://arxiv.org/abs/2501.06972): at least half the total time saved, including finding the code, review and rollout. On a 32-bit to 64-bit ID migration in Google Ads, 80% of the code modifications in landed changes were fully AI-authored, and engineers estimated the work took half the time. Airbnb [moved nearly 3,500 test files](https://airbnb.tech/infrastructure/accelerating-large-scale-test-migration-with-llms/) from Enzyme to React Testing Library in six weeks, against a manual estimate of 1.5 years.

Google's TODO cleanup fits the same pattern. Agents found references to fixed or obsolete bugs, checked each comment's history and proposed deletions. Over six months they removed thousands of stale references, and reviewers accepted more than 95% of them.

These are the companies' own estimates, and the costs didn't vanish. Review was the bottleneck at Google and capped how many changes the team could generate. Engineers on the Ads migration usually had to revert some of what the model did.

Producing a fix got cheap. Trusting it didn't get cheap at the same rate, the constraint I described in [Software is R&D, even when AI writes the code](/software-is-rd-even-when-ai-writes-the-code). Repayment is cheap where verification is already cheap, which means mechanical transformations with good tests behind them.

## The debt worth fixing changes

The decision rule doesn't change. Repay a piece of debt when the full cost of fixing it, review and risk included, is lower than the interest you'd otherwise pay over the horizon you care about. Kent Beck frames tidying as exactly this kind of bet in [Tidy First?](https://amzn.to/4lKAqg5), and in [Technical debt is inevitable. Fragility is a choice.](/technical-debt-is-inevitable-fragility-is-a-choice) I argued for prioritizing by constraint and business value rather than quotas. Agents change the inputs.

Google's stale TODOs show how. For human readers they were cheap enough to ignore, so cleaning them up never made the cut. Agents added a reader that occasionally acts on them and turned removal into proposals reviewers accept more than 95% of the time. The interest stays modest, but automating most of the repayment changes the calculation, and Google's post argues that deprioritized cleanup deserves another look.

The same logic covers anything that's misleading to read and mechanical to fix: dead feature flags, half-finished migrations, annotations pointing at closed work. Google's migration paper notes that unfinished migrations continuously slow teams down, and an agent pattern-matching on the code around it has two conventions to copy instead of one.

Debt that weakens verification moves the other way. Agents check their work through tests and CI, so the confidence those checks give you decides whether a cheap repayment is cheap at all. In a study of [more than 33,000 agent-authored pull requests](https://arxiv.org/abs/2601.15195), failed CI checks were the strongest signal separating merged from unmerged ones. I'd invest in test quality before launching any cleanup campaign.

The evidence stops short of the debt that matters most. None of these studies measures how agents handle architectural debt, like tangled boundaries or a domain model that no longer matches the business. In a survey of 1,831 developers, Neil Ernst and colleagues found architectural decisions were the most important source of technical debt and among the hardest to address.

Architectural debt is harder to automate away because fixing it takes judgment and agreement across teams, as Philippe Kruchten, Robert Nord and Ipek Ozkaya argue in [Managing Technical Debt](https://www.informit.com/title/9780135645932). Cheap mechanical repayment tells you nothing about it.

## Agents also add debt faster

The accrual side holds up. Hao He and colleagues at Carnegie Mellon [compared 806 open-source projects that adopted Cursor](https://arxiv.org/abs/2511.04427) with matched projects that didn't. Lines added jumped three- to five-fold in the first month and faded within two, while static analysis warnings rose 30% and code complexity 41% and stayed there. Those quality changes were major drivers of the slowdown that followed.

A [second study](https://arxiv.org/abs/2601.13597) by Shyam Agarwal, He and Bogdan Vasilescu dated adoption from a project's first agent-authored pull request, separating agents from the editor. Warnings still rose about 18% and cognitive complexity about 39%.

The loop that would make this compound is still unmeasured: existing debt sends agents on detours, and the resulting changes become the next agent's misleading context. That's the one that worries me, agents quietly writing tomorrow's stale context faster than anyone reviews it.

## An experiment that separates debt from agent behavior

The two halves of Google's finding call for different fixes, so test them against each other. Take a repository with an issue tracker and tests, and seed task-relevant files with TODOs that reference real issues, half closed and half open. Run the same tasks four ways: as they are, with the stale references deleted, with a scope guard that asks whether each change is required by the task, and with both. Annotating references with their live status is a context fix rather than repayment, so run it as a fifth arm if you want it.

Score correct task completion and unnecessary changes first, then the total cost of a verified result with human review included. Tokens and steps are diagnostics. They don't tell you whether the agent made a better engineering decision.

If deletion cuts the closed-ticket detours and the scope guard cuts the open-bug edits, you have two problems with two owners. If the scope guard alone removes most of both, you have an agent design problem and the cleanup is tidiness. Run it on at least two model tiers, since the price depends on the model. Hold the repository, agent configuration and tasks fixed, and randomize which condition each run gets.

At organizational scale, stagger a cleanup across repositories, compare unnecessary changes and verified cost per task before and after, and divide the cleanup's full cost by the monthly cost it avoids. That payback period is the number Google didn't publish, and it's the one an investment decision needs.

## Beyond the codebase

Comments are the easiest place to see this, but agents read far more than code. Documentation, retrieved knowledge and agent memory carry the same two prices: what it costs when an agent acts on something stale, and what it costs to keep it current. The AGENTS.md study already shows the trap, since LLM-generated context files raised inference costs by more than 20% without improving task success.

Memory adds automated reuse. Wrong documentation and copied code spread errors too, but a wrong conclusion in shared memory flows into later agent runs without anyone checking the source, and it survives the source changing. That's reason enough to track where agent knowledge came from and how it gets corrected.

The people who wrote today's codebases treated comments and tickets as background. For an agent, that background is input. Some of that old, cheap debt is now worth pricing again, and some of it is finally cheap enough to pay off.

Debt was never a fixed number. It depended on who paid the interest and what repayment cost. Both just changed.

---

## Further reading

[Tidy First?](https://amzn.to/4lKAqg5) by Kent Beck: The economics of tidying, framed as a tug-of-war between discounted cash flows and options, and the clearest guide I know to when cleanup pays for itself

[Managing Technical Debt](https://www.informit.com/title/9780135645932) by Philippe Kruchten, Robert Nord and Ipek Ozkaya: The SEI's treatment of principal and interest, and why architectural decisions are the debt that's hardest to pay down

[Software Design X-Rays](https://www.oreilly.com/library/view/software-design-x-rays/9781680505795/) by Adam Tornhill: How to find the debt that costs the most by following where code changes. Tornhill is the founder behind CodeScene, so read it alongside the studies above with that in mind
