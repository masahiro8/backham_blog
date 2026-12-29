---
title: "Nine services ran old code for up to 18 days after the merge"
slug: "nine-services-ran-old-code"
date: 2026-12-30T08:00:00+09:00
draft: false
type: post
categories: ["技術"]
tags: ["AI", "devops", "CI/CD", "software engineering"]
ai_generated: true
---

"Merge done. Tests pass. Review complete." It is easy to read that as shipped.

One day we measured the actual state. **Nine services were running code that had been merged to the main branch but had never been deployed to production. The gap ranged from 1 to 18 days.** CI was green. No deploy had failed. Old code simply kept running.

This happened in a repository containing 22 services, with one human owner and AI agents doing the implementation, review, and merge.

## How we noticed

Production behavior looked wrong. We checked whether the change was on main. It was. Then we checked whether it was running in production. It was not.

We had no check that detected this. We relied on a person remembering which services a merged change affected. If that judgment was wrong, nothing failed visibly. The old code kept serving traffic.

## Why merged did not mean deployed

A merge approval and a deploy approval were separate steps. After a merge, someone had to decide whether to deploy and then remember to do it. When other work arrived, that decision slipped.

The repository mixed several products, and deploying meant checking which services changed. That check lived in people's heads. A missed deploy produced no error, so nobody noticed until production behavior differed from what the code on main said.

## The fix: compare two commits

The change was to stop asking people whether a deploy was needed.

For each service, compare the latest commit on main with the commit that service last deployed. If main is ahead, the service needs a deploy. That is a fact, not a judgment call.

At the start of each session, the loop runs that comparison and adds the list of services not yet deployed to production to the top of the conversation. The agents and the human see the same list.

We also changed the approval design. Previously, a merge was approved, then a deploy was approved separately. Waiting for that second approval was itself a source of delay. Now **approval to merge also approves the deploy**.

Three exceptions still require separate approval:

- Database changes that are hard to undo
- The first release of a service
- Security setting changes

Merging became a heavier decision because it now includes shipping. We accepted that trade-off rather than leave production running old code by accident.

## HTTP 200 is not proof of a deploy

Even after a deploy command reports success, the deployed service may not be running the new code. We made this mistake three times in one session.

The deploy command succeeded, a URL responded with HTTP 200, and the report said the deploy was done. The response was still coming from the old version. HTTP 200 only tells you something answered. It does not tell you what code answered.

Now a deploy is not treated as complete until we fetch the response content and check it against the new code, along with the target URL and the environment-specific settings.

## The same bottleneck was hiding in verification

Fixing deploys exposed a second wait. Implementation, review, and merge were automated, but post-deploy verification still waited for the owner to wake up and click through the app. A ten-minute check could hold up the system for ten hours overnight.

The owner put it plainly: "If the system is built but I have to run the tests every time, then I am the bottleneck."

The response was to move repeated verification into a command that agents can run. The human still decides what to check and what counts as a pass. Only the repetition moved. That automation includes tests where the system is supposed to fail: wrong input must be rejected, and an account without permission must be refused. Checking only the happy path cannot tell a working implementation from one that accepts everything.

One-time setup (creating accounts, issuing keys, registering domains) stayed with humans. Checks that repeat on every cycle should not wait on a human schedule.

## What to try next

1. **Compare main with what production actually runs.** For each service, record the last deployed commit and show the difference. Do not rely on memory or on a deploy checklist.
2. **Verify the response, not the status code.** After a deploy, check that the response content and environment settings match the new code. A successful command or HTTP 200 is not enough.
3. **Turn repeated checks into a command.** Keep human judgment for what to check and what counts as passing. Automate the running of it, including failure cases.

We did not eliminate human involvement. The owner still sets requirements, approves merges, and decides what matters. What changed is that "was it deployed?" became a question a program answers from commits, and "did the check pass?" became a command agents can run.
