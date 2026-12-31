---
title: "The AI wrote its own parser for a command that already had one"
slug: "the-ai-wrote-its-own-parser"
date: 2026-12-30T10:30:00+09:00
draft: false
type: post
categories: ["Engineering"]
tags: ["AI", "agents", "programming", "software design"]
ai_generated: true
---

Ask an AI agent to "build something that detects X" and it will often start writing the detector from scratch. It may not check whether a library or tool already solves the problem. The first implementation works, so it looks fine.

The trouble starts later. A review says "this case is not handled." The agent adds the case. Another review finds another case, and the list grows one patch at a time.

## Four reviews for a list that already existed

In one project, an AI agent needed to handle the ways a command-line tool can be called. It enumerated the patterns by hand in code: if the command is called in this shape, handle it this way.

Reviews kept finding more cases. There were command options, several numbers passed in one argument, different uses of whitespace, and piping output elsewhere. **It took four rounds of review before the list was complete enough.**

The correct list already existed. The command itself knows which invocations are valid, and so does the shell. The code did not need its own copy of that list. The final change was to stop parsing the string by hand and let the called program decide.

The rule that stuck was short: **do not copy a list that another program manages into your own code.**

## Why a copied list never stays complete

When you copy a list, you sign up to mirror every future change. If the other program updates its list, nobody notifies your code. Every case discovered in review gets added to your copy, and each addition suggests another case you have not thought of.

The same problem appears when an agent invents its own list of "dangerous patterns" or "problem strings". The set of possible inputs is not something the team can enumerate completely. Adding one more pattern does not make the list exhaustive; it just moves the missing case somewhere else.

A custom list can work when the set of patterns is finite and the author knows all of it. For an open-ended input, the safer design is to ask the program or library that already owns the decision.

## Record the search, not just the conclusion

The fix starts before implementation: look for an existing library or tool first. "We checked" is not enough because nobody can review what was checked.

The record needs three things:

- What was searched, including the search terms and where the search was run
- What was found
- Why the found option was not adopted

If the result is "nothing found", the query still needs to be written down. If you cannot write the query, it was not really a search.

The check happens at three points: the initial investigation, the design decision, and the final pre-work pass before implementation starts. That last pass matters. Once working code exists, throwing it away because a library was available is a hard decision. Before the code exists, choosing the library is easy.

Sometimes there is no existing option and the team has to write its own detector. Even then, the custom logic should live in one place and be replaceable on its own. If the judgment is spread across several modules, swapping it later for a library means editing far more code.

The trade-off is real: searching takes time, and sometimes the search finds nothing useful. The record still has value, and it is still easy to skip when work feels urgent.

## Fixing one spot leaves the same bug elsewhere

A second failure has the same shape. A bug is reported, the cause is found, and the code at that spot is fixed. The immediate symptom disappears.

Weeks later, a similar bug appears in another place. The cause is the same. Only the one location found earlier was fixed; other instances of the same mistake remained.

The team set a fixed priority order for decisions:

**Safety > removing duplication > speed.**

The order matters because these goals conflict. Sharing code makes a change apply everywhere, but a mistake in the shared part also applies everywhere. Shipping quickly is tempting, but skipping checks hides unsafe changes. If the priority is decided case by case, urgency tends to win. Writing it down in advance keeps the answer stable.

One concrete rule came out of this: when the same script can write to several environments, **missing environment selection should produce an error instead of falling back to a default.** The default might write to the wrong place and finish without an error. Strictness costs a little convenience and prevents silent mistakes.

New mechanisms also have to be detachable: behind a flag, independent of existing behavior, and removable on their own. A check added in the third review was removed the next day; because it had been built to detach, removal took one day. A mechanism whose effect is uncertain should be easy to take out if it turns out not to work.

## What to try next

1. **Ask which program already owns the list.** Before writing a parser, pattern list, or validator, find the tool or library that maintains the real rules. Calling it is usually shorter than copying it.
2. **Write down the search.** Keep the search terms, places searched, results, and reasons for rejection. "Nothing found" without a query is not a record.
3. **Keep custom logic in one place.** If an existing option is missing, make the hand-written rule a single replaceable piece, not a pattern spread through the codebase.
