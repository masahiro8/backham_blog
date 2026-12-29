---
title: "The owner is the tester: frontend and UX testing a home screen in two days"
slug: "the-owner-is-the-tester"
date: 2026-12-29T09:10:00+09:00
draft: false
type: post
categories: ["技術"]
tags: ["UX", "frontend", "AI", "testing"]
ai_generated: true
---

This is a story about frontend and UX testing for an in-house product still under development. The shape of a home screen could not be settled in a design document. So on 3 December 2026, an AI agent put a simple version on screen, and the human owner tried it. Over the next two days, the owner gave 10 changes. The agent fixed them, finished the work, and merged it on 4 December.

**The owner was the tester, and that is why prototyping worked.** The agent wrote and adjusted the code. The owner used the actual screen, pointed at what felt wrong, and gave the values. Neither side could have done the other's part.

Prototyping did not start from zero. The project had already been built through graph engineering: multiple agents working in parallel from design through implementation and end-to-end (e2e) tests. Design documents, reviews, and an e2e suite were already in place. Prototyping came after that process, as an additional way to test the frontend and its UX on the real screen. It did not replace the parallel design-to-e2e work.

This is a field report from one repository, not a general benchmark.

## The setup: one issue, one branch, one pull request

The owner chose prototyping for this change. The whole home screen stayed in one issue, one branch, and one pull request, with each stage committed separately.

For the prototype, the agent added a development-only preview server with dummy repositories and local files. It did not go into the production build, so the owner could click through realistic screens without touching real data.

The agent did the design and implementation, but did not choose the visual direction on its own when the judgment depended on trying the screen.

## Day 1: three stages in one day

On 3 December, the agent built three stages the owner could try.

1. **Local files and a home screen.** The screen opened to a list of locally stored files. The owner could open, create, rename, duplicate, or delete a file. Before this, there was only one local document and no list.
2. **A repositories tab.** After signing in, the owner could see available repositories, pick a file, open it in the editor, and return to the home screen. A dot marked repositories with edits not yet sent.
3. **One thin bar at the top of the editor.** The bar showed whether the file was local or a repository, branch, and file name. It also held the connection panel and save control. The old repository sidebar was removed. Pressing the repository, branch, or file name opened a pop-up for switching branches, picking files, and saving.

The owner tried each stage on screen; the points raised came from actually using it, not from reading a plan.

## The 10 changes the owner asked for

The owner gave 10 changes over the next day: five committed on 3 December and five on 4 December. They ranged from layout to interaction and visual detail.

- **Layout:** cap the home-screen list at 1,120px, center it in the main column, and leave 48px margins around it. Move the "new file" action under the list to match "add repositories" instead of sitting in the top bar.
- **Reachability:** while the home screen is showing, the hidden editor menu underneath must not be reachable. An editor with no file open should lead to the home screen instead.
- **Interaction:** make the repository name, branch name, and file name one button that opens the pop-up. Do not show horizontal scrolling in the top bar or the connection panel.
- **Copy:** remove the Copy button on messages. Tapping the message text copies it and shows a short "copied" toast.
- **Visual details:** give messages a solid background without a line, the same corner radius as buttons, and a borderless button style. Put a sign-out entry at the bottom of the repository pop-up.

None of these came from the agent deciding the design looked finished. Each came from the owner looking at the screen, sometimes with specific values such as the maximum width and margins. One planned stage, showing when each repository was last pushed, was dropped during the prototype by the owner's decision.

## What "the owner is the tester" means in practice

In this repository, the owner's test-and-fix exchanges are not counted against the agent's retry limits. That rule matters. If every "move this button" or "make the list narrower" counted as a failure, the agent would be pushed to get everything right before showing anything. Prototyping works because showing a rough screen early is expected.

The owner did not write code. The owner tested the product: opened files, switched tabs, tried the pop-up, looked at colors and spacing, and judged whether the result was usable. The agent made the changes immediately and showed the screen again.

This puts a constraint on the process: when the owner is not available to try the screen, prototyping waits. The upside is that visual and interaction decisions are made against the real screen instead of being guessed in a document.

## Day 2: the finish is what makes it safe

On 4 December, the work moved to the finish. The owner was done trying the screen, and the agent did the work that prototyping postpones.

- **Design and specifications were rewritten** to match the settled shape. The home screen, the top bar, and local files each got a specification, and related routing, data, terminology, and common-component documents were updated.
- **The ad-hoc prototype code was refactored before the finishing commit.** It had been written quickly to answer the owner's next question; leaving it as product code would have hidden the debt behind tests added later.
- **Two tracks of design review ran, and the five high-severity findings were reflected.**
- **Unit and end-to-end tests were added** for the home screen, the top bar, local file operations, URL routing, and toast messages. Tests that used to click the old sidebar were rewritten for the new bar.
- **The pull request was merged on 4 December**, the day after prototyping started.

The prototype was not a throwaway, and the finish was not optional. Keeping it in one pull request kept the changes and reasons in one place. Refactoring kept the screen behaving the same way while making the code match the settled design.

## What you can try next

1. **Decide who the tester is before you start.** Pick the person who can judge the result and make the call, and make sure they have time to try the screen.
2. **Prepare a way to try it safely.** Create dummy data and a preview that only runs while developing, so the tester can click through the real interaction without touching production data.
3. **Write the finish list on day one.** Decide which specifications will change, which tests will be added, and what reviews will run once the tester says "fixed."

Prototyping moved review and tests later, but it did not remove them. The owner tested the screen; the agent finished the code. The two days worked because both sides did their part.

If you want to check the public surface of a site before launch, [checks](https://ismyappok.com/en/checks?utm_source=devto&utm_medium=article&utm_campaign=owner-is-the-tester) collects the things easy to miss.
