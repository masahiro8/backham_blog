---
title: "The next AI session cannot read your chat. We moved decisions to issues"
slug: "the-next-ai-session-cannot-read-your-chat"
date: 2027-01-02T16:10:00+09:00
draft: false
type: post
categories: ["Engineering"]
tags: ["AI", "agents", "software development", "documentation"]
ai_generated: true
---

An AI agent finishes a long investigation and reaches a conclusion in the chat. A week later, someone asks why that decision was made. The answer is somewhere in a past conversation, but which one? Even if you find it, the next AI session cannot read it. So the new session investigates the same thing again. **The third time, only the human notices it was already done.**

In one project, we stopped keeping decisions in chat. Work logs, investigation results, and reasons for decisions go into issues instead. **An issue is searchable by number, label, and heading, so an AI can find it later, a human can scan it, and a program can count it.** A chat log does none of the three.

This is a record from one project's AI-driven development setup.

## Three rules for the issue as memory

The rules are short. The AI writes the record on its own; it does not ask "should I record this?"

1. **Write work, investigation results, and reasoning as issue comments.** No waiting for instructions.
2. **Paste review output on the merge request, and copy the same content to the issue.** The issue is where people read the details.
3. **Before creating a new issue, open and read the issues linked under "Related" in the body.** The rule exists because an agent once created a duplicate issue without reading, and the new issue had to be withdrawn.

Recording everything added writing work, but less than expected. Deciding every time whether something is worth recording costs more than writing it down. Once the answer is always "record it", there is one less judgment to make.

## Write the issue for someone who does not know the code

Opening an issue used to show function names and file names first:

> "When `FooHandler`'s `bar` is null, `FooService`..."

Technically accurate. But the first reader wants to know "what is happening" and "who is affected". Missing both, they ask "what is this about?" every time.

The body structure was fixed:

```text
What is wrong (or what do you want to do)
Actual harm / impact
---
Implementation notes
```

Above the divider line, no code details. Anyone should understand the summary without knowing the codebase.

Three rules made the biggest difference:

- A person who does not know the codebase can understand the summary from the first section alone.
- Describe when it happens by **what the user did**, not by an internal path name. "When the phone number is left blank on the application form and sent" tells more people the same thing than "when X is null in Y".
- Include what a person needs to set priority: the size of the harm, how often it is expected to happen, and the risk if left alone.

The rules include bad and good examples side by side. "Write clearly" is not enough; whoever writes it will judge it clear. Without before-and-after examples, there is nothing to correct against.

The trade-off is weight. A one-line idea cannot be filed as an issue anymore. There is also no automatic check that the structure was followed. It is self-reported, and issues that do not follow the format still remain.

## Fixed headings, so a program can check the record

Work records were being written carefully, but the heading changed a little each time: "Retrospective", "This retrospective", "Retrospective memo". To a person they mean the same thing. To a program they are different strings. So a check for "does this have a retrospective?" said no when it did, and yes when it did not.

The fix was to **fix the heading text**. The pre-merge check can then find the heading. A paste script was also added so people and agents do not retype the heading; the script leaves a local success marker only when the paste actually succeeded. Running the script and failing to paste should not look like success.

What a program can check has a limit. The rule says it plainly:

> Whether the writer read the code and reflected it cannot be judged by a program.

The heading can be checked. Whether the text under it says something meaningful cannot. That is why the project also has a rule against empty retrospectives like "it went well".

One more cost: when the heading format changes, every older record stops matching the check. After a heading change, a check that still looked for the old heading was left behind. **The writer and the reader must be changed together.**

## Closing an issue with a reason

Looking at a closed issue did not tell why it was closed. Was the work done, no longer needed, or merged into another issue? Only the fact that it was closed was visible.

Labels also contradicted each other. "Done" was attached to an open issue; a closed issue said "Not started". Someone had to read the body to decide which label was right.

Before the roles were split, **136 issues had progress and close state that disagreed with each other.** The fix was to separate labels into two roles:

- **Progress**: how far the work has got
- **Close reason**: whether the work is still needed and why it was closed

Three decisions followed:

- Do not create a new progress label for "abandoned". The close reasons already include that type; writing the same information in two places lets them drift apart.
- **One progress label per issue.** When changing it, remove the old one. Leaving it in place produced issues with "Not started" and "Done" at the same time: 11 occurrences.
- Do not treat abandoned or withdrawn work as done. That mistake occurred 5 times.

Closing became four steps:

1. Attach the close-reason label.
2. Write the reason in a comment.
3. Close the issue.
4. Fetch the issue state afterward and confirm it.

Why step 4? In 5 of 7 cases, whoever attached the label felt the work was finished and skipped the remaining steps. Finishing the first action makes the whole job feel done. Two kinds of steps get skipped:

- **The close itself is skipped**: the done label goes on, and the issue stays open.
- **The label and comment are never added**: when a merge request says "Closes #123", merging closes the issue automatically, but the close reason is not recorded.

The session start shows a list of "possibly not closed" and "closed without a label" candidates. That list is only a reminder, not enforcement. Several to a dozen candidates are always sitting there.

## Counting the third redesign

A design was rebuilt for the same purpose three times. The owner remembered the history. The record did not.

Each rebuild created a new issue, so each was treated as an independent item. Review counts also reset per merge request: the third rebuild's record said "review 1". With no way to count how many times the design had been rebuilt, nobody could stop the loop earlier.

The fix is a fixed first line on a redesign issue: which rebuild number it is, and the series of issues leading to it. If the number is needed later, write it from the start in a format that can be counted.

**Counting made another rule possible:** call a dedicated cause-analysis agent once the rebuild reaches the second attempt. That condition only works if "second attempt" is visible from the record.

This is the core of record design. Writing a record is easy. Writing it in a format that can be used later is the work:

- A format a program can check
- A format a person can scan in a list
- A format that lets you count occurrences
- A format that shows why a decision was made

All four are decided by how the record will be used later. "Write it down just in case" does not survive to that point.

The trade-off remains: whether a rebuild is "for the same purpose" is self-reported. Filing it under a slightly different name under a new issue number avoids the line. Counting the loop alone cannot prevent it.

## What to try next

1. **Pick one place outside the chat for decisions.** Issue comments and merge requests work because they have numbers, labels, and headings that both people and agents can search.
2. **Fix the format for the reader who arrives later.** Put the problem and impact first in plain language, and the implementation notes below a divider. Fix heading text when a program needs to check it, and change the writer and the checker together.
3. **Write numbers you want to count in a countable form from the start.** "Third redesign" buried in a sentence is not counted. A fixed first line, or one label per role, is.

An AI can follow a fixed format and fill it in without being asked. Whether the record is usable a week later is decided when the format is designed, not when someone goes looking for it.
