---
title: "The AI asked permission for every bug. Four ordered questions fixed it"
slug: "the-ai-asked-permission-for-every-bug"
date: 2027-01-01T08:20:00+09:00
draft: false
type: post
categories: ["Engineering"]
tags: ["AI", "agents", "software development", "programming"]
ai_generated: true
---

An AI agent finds a bug. It asks the human: should I fix this now? The human answers. The agent finds the next bug and asks again. Do this a few times in one day and the human cannot get any other work done. If the human steps away, the agent stops.

Telling the agent "decide for yourself" does not fix it either. Without a fixed standard, the agent decides by a different standard each time. **What worked was writing down the order of the questions and the conditions for each answer.** Fix now or fix later became a procedure the agent could follow, instead of a judgment call sent back to the human.

This is a record from one project's AI-driven development setup. It is not a universal standard.

## Four questions, always in the same order

There are four questions, and the order is fixed:

| Order | Question |
| --- | --- |
| 1 | Is production service stopped? |
| 2 | Under what condition does it affect customers? |
| 3 | What is the root cause? |
| 4 | Is it a structural problem? |

**Skipping question 1 means discussing design while customers are stuck.** That happens easily. When engineers find a bug, they want to analyze the cause first. Analyzing the cause is right work, but if nobody first checks whether customers are in trouble now, the response happens in the wrong order.

The first checks do not need to be detailed. Questions 1 and 2 are each one line: "production is running" and "no customer impact in the current state". Time-consuming investigation belongs to question 3. The same applies when the agent decides "this is a minor fix": that judgment needs evidence, or almost every fix gets classified as minor.

There is a known loophole. **A small fix committed without going through this judgment leaves no trace that can be detected from the document alone.** A change that looks like "just a small fix" cannot be told apart by its commit. This hole is still open.

## What counts as affecting customers

"Fix immediately if it is a serious outage" cannot be applied, because "serious" is undefined. Left to the agent, the judgment drifts toward "probably fine". A response comes back; the process is running; so it calls it healthy.

Two pieces of evidence are not enough to judge health:

- **An HTTP 200 response** only says the server answered.
- **A running process** only says something is alive.

Neither proves the customer got the expected result.

The project classified "production is not giving customers the result they expect" into seven cases:

1. It does not respond.
2. The page appears, but the latest content is not served.
3. Only some features are unavailable.
4. It is too slow to use.
5. Data is missing or displayed incorrectly.
6. It responds, but wrong guidance prevents the customer from proceeding.
7. It is invisible on the customer's screen, but processing involving money, contracts, or secrets is failing.

**Cases 2, 6, and 7 are the easy ones to miss.** Case 2 is "deployed, but the new content is not what is being served". Case 6 is "the system runs, but a wrong sentence stops the customer". Case 7 is invisible to customers, so it rarely gets reported.

There is no minimum number of affected customers. **One is enough.** "99% of customers can use it" means nothing to the 1% who cannot. Customers here include internal production use, internal systems that depend on it, and the team's own production account.

The timing of customer impact is classified into four groups:

| Class | Response |
| --- | --- |
| Can happen in the current state | Fix immediately |
| Happens if the state changes even slightly | Fix in order |
| Happens under conditions beyond assumptions | Fix in order |
| Already happening, but invisible to customers | Fix in order |

**Frequency is not part of the decision.** The question is "can it happen now", not "how often will it happen". A low frequency is not zero, and the frequency estimate itself may be wrong. The rules explicitly list "low frequency, so defer" as a misreading to avoid.

The trade-off is real. More issues landed in "fix immediately" than expected. All seven cases are reasonable, but applying them increases the number of interruptions to other work. That is how the rule is supposed to behave, and it makes planned development harder.

## What counts as a "minor fix"

"Minor fix, fixed in place" can wave almost anything through. "It's only a few dozen lines", "tests should lock it down", "existing behavior is unchanged" are all self-reports. Nobody can verify the claim.

The project defined six conditions for a minor fix, using numbers and facts instead of self-assessment:

- **(0)** It does not involve money, authentication, secrets, another company's data, or irreversible operations. Check this first. If any applies, it is not minor, no matter how few lines.
- **(1)** One package, 100 lines or fewer in total. Measure the actual line count and record it. Self-report alone does not count.
- **(2)** Existing behavior does not change. Check three fixed places. If none of the three documents it, treat the answer as "cannot determine" and ask. **Not documented is not the same as does not exist**; it may simply have been forgotten.
- **(3)** A test that fails on the pre-fix code has been confirmed. A test that passes from the start cannot prove the fix changed anything.
- **(4)** The same logic is not written in two or more places. Duplication is itself a structural problem.
- **(5)** A search confirmed there is no other occurrence of the same cause. If two or more are found, the condition fails.

A root cause record must contain three things:

- The input or condition that triggered the bug: a measured value or a log quote
- The mechanism by which that input causes the bug: the file and line
- Why it was not detected earlier

The third item is the one most often left out, and it matters most for improving the process. Recording "investigated" or "cause identified" without specifics is not treated as done; otherwise the record left for the next reader says nothing about what actually happened.

The trade-off is the check time itself. Even a typo fix goes through all six conditions, and the load on a one-line wording change is high. The team considered a shortcut for non-(0), one-line wording fixes. It has not added one, because an exception can be stretched until the whole rule collapses.

## What happens to "later"

Deferring is a valid decision. The failure is that a deferred issue is never looked at again. Nothing stands out when a deferred problem waits: the service keeps running, customers do not complain, and the work never reaches the front of the queue. Months later, the open issue list no longer says what is left in it.

When an issue is deferred, four fields must be recorded:

- Its class among the four timing groups
- The root cause
- The impact on customers or systems if it fails
- The condition for re-evaluating it

When deferred issues are reopened, they are checked in this order:

1. Issues that can produce an irreversible result
2. Issues where detection, notification, or automatic recovery does not work
3. Issues that happen if the state changes
4. Issues under conditions beyond assumptions
5. Issues already happening but invisible to customers

**Detection and notification failures sit near the top because they are always deferred otherwise.** "No alert when an incident happens" does not show up until an incident happens. When it is working, nothing is visible, so it looks like defer material. The result is a long-running incident: one incident in the same notes went unnoticed for 28 hours.

The team also added a threshold. **When three or more issues share the same cause**, they stop treating them as separate issues and turn them into one structural design issue. Deferring each one individually lets the same cause pile up while nobody reviews the pattern.

Writing "do not defer" in a document does not prevent deferral. The team added a step to the pre-release checklist: list every deferred issue and re-evaluate it. That puts the check where the work cannot move to the next stage without passing through it.

**The result was not enough.** At the time of writing, 286 issues were still open. The rate of new deferred issues slowed, but the number did not stop growing. The team changed its goal: not to clear every open issue, but to be able to explain what every open issue is, accurately, at any time.

## What to try next

1. **Fix the order before adding detail.** One line each for "is production working" and "is a customer affected" prevents the design-first detour.
2. **Replace self-assessment with measured conditions.** "Minor" is not checkable. "One package, 100 lines or fewer, test fails before the fix" is.
3. **Put deferred issues in a mandatory step, not an intention.** And if the pile keeps growing, aim for being able to explain every open issue instead of promising to clear it.

An agent follows a written order well. It cannot invent the company's definition of "serious" or "minor". Four questions and six conditions took one pass to write, and they removed the daily back-and-forth over every bug.
