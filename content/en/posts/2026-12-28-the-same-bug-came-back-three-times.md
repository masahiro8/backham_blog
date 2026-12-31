---
title: "The same bug came back three times. The AI kept fixing one copy"
slug: "the-same-bug-came-back-three-times"
date: 2026-12-28T23:30:00+09:00
draft: false
type: post
categories: ["Engineering"]
tags: ["AI", "software design", "debugging", "DRY"]
ai_generated: true
---

In this project, one human worked with AI agents for five months. The instruction file included the usual design rules, with loose coupling and DRY at the top. Those rules were added after a single screen component grew to 953 lines, and they did help.

But writing the rules down did not prevent the failures below. The AI reads only part of the repository in one session. When the same knowledge lives in several places, it fixes the copy it read. Here is what that looked like in production code.

## Three copies of one state machine

One product let customers use their own domain. The first version defined the domain's state transitions in three places: a database trigger, a TypeScript lookup table, and a hand-written transition function.

The three copies drifted apart. Data became inconsistent. A full review found 5 Critical and more than 20 High defects. The team discarded the first version and rebuilt it.

Another product had the same kind of failure. Its 15 findings were grouped into 7 structural defects. One defect was that domain names were normalized in three different places with three different rules. Notifications were almost identical in two products, but one copy had safety checks the other did not: line-break removal and suppression of all-recipient messages.

The fixes were ordinary DRY fixes: define state transitions in one array and generate types from it, use a library for transitions and add a test that checks database enum values against the screen mapping, and move notification sending into one package. 

One exception mattered. Two notification functions had the same name, but one swallowed exceptions and the other rethrew them. Their contracts could not be unified without breaking one, so they were given different names. Same name did not mean same knowledge.

## One writer is not enough if readers stay stale

In another product, resource health was judged in two ways. One check counted server IDs. A failover path read a value copied into another column. The copy was checked only when the application created a resource. If someone edited the ledger by hand, a resource could look healthy while its failover target was zero.

While fixing that, the team found a second reader: another Worker was still reading the same column the old way. The final review caught it, and the owner widened the scope of the same change.

In the same product, a state constant was already defined, but SQL queries contained the same status values as raw strings in four places. In another product, an output JSON Schema and the zod validator defined the same structure separately. One merge request went through four review stages, and the same mismatch was found four times, through four different entry points.

The hardest one was a cache writer. Its setup code had been copied to three places. The process that ran every five minutes was the one copy that did not receive a required value. Because the handler silently skipped execution when the value was missing, no error appeared. **A recovery job that was supposed to run automatically had never run in production.**

The fix was to create one function that assembles the cache writer and make all three places call it. An instruction was added: readers must use the same function too. The problem recurred anyway. A reader that queried the column directly with SQL could not be found by following callers of the function. The team was discussing two stronger options: listing every production reader before starting work, and adding a database constraint so the two columns cannot disagree. Neither was in place yet when the record was written.

## An interface tells you what, not how

Notifications had been consolidated into one common package. Later, the common package was changed to provide only the notification interface type, and each product implemented the actual sender.

Six products wrote six different implementations. **Five of the six forgot to set a timeout.**

The issue described the cause in one sentence: a type says what must be satisfied, but it does not say how to build it.

Another product tried to protect a value representing an organization that passed authentication. It created a dedicated type, but any object with the same shape, `{ org: { orgId: string } }`, satisfied it. Form input could create the same shape. The type did not prove that the value came from authentication.

The fix was to make the value impossible to create outside the common package. The organization ID type can only be constructed inside that package, so application code cannot build it from a raw string. The design note says it plainly: if the constraint lives only in a comment, the next person can bypass it. For notifications, a design using the same restricted-construction idea was drafted but not yet implemented.

## What actually changed things

Three things helped, in increasing order of reliability:

1. **One definition plus generated or checked copies.** State values were defined once and types were generated from the array. Tests checked that the database enum and screen table still agreed.
2. **A shared function for both writers and readers.** This worked when all call sites went through the function. It did not work when SQL bypassed the function entirely.
3. **Making the wrong value impossible to build.** A type that can only be constructed in one package, or a database constraint, removes the possibility instead of asking people and agents to remember a rule.

There is one honest limit. The record does not contain a number showing that these failures stopped. Similar problems were found again elsewhere after the fixes, which is why the article lists what was not solved as carefully as what was.

## What I would try next

1. **Look for duplicated knowledge, not just duplicated code.** Ask where the same state list, validation rule, or name-building logic is written down. A different-looking copy in last month's review is still a copy.
2. **Fix the writers and list every reader.** Grep for the old name and the raw values, including SQL and configuration. If the reader list comes from call sites, direct queries will be missed.
3. **Move the rule into a mechanism.** Generate types, add a test that compares the copies, or add a constraint. An instruction that only says "use the same function" has no way to make a reader who never calls functions follow it.

## Why this is a review problem, not just a coding problem

These failures were not caused by the AI being unable to write code. It wrote working code. They came from design knowledge: where the same fact lives, who reads it, and what an interface does not guarantee. In an implementation with several moving parts, those are exactly the things that have to be stated, checked, and reviewed.

That matters for teams building with AI without an engineer. A missing timeout or a recovery job that never ran produces no error. The screen works, tests pass, and the problem stays hidden until something goes wrong in production. If nobody on the team can read the design, a failure like that is easy to pass over.

The minimum is not that a human writes every line. It is that a human can review the structure: look for duplicated definitions, ask who reads a value, and notice when a rule was only words. Programming and design knowledge are still needed to know where to look. Basic design principles help AI only when someone follows them through to the readers and the checks.
