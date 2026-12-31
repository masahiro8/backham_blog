---
title: "245 prompts in 5 days. Almost none of the AI’s own layout ideas survived."
slug: "245-prompts-in-5-days"
date: 2026-12-29T09:00:00+09:00
draft: false
type: post
categories: ["Engineering"]
tags: ["AI", "UX", "frontend", "design"]
ai_generated: true
---

{{< figure src="/images/backham_keywords_devto.gif" alt="Keywords from the Backham site rearranging" width="800" height="600" >}}

In late December, one human and a set of AI agents rebuilt a company website. The human is me. In this post I write “the human”, because the point is which work went to which side.

The site went live on December 26. One day after it was submitted, it was nominated for Website of the Day at CSS Design Awards.

The human designed the UX. The agents implemented the frontend, debugged it and deployed it. The line between the two did not run where the human expected.

The numbers first.

| Measure | Value |
| --- | --- |
| Calendar time | 5 days (December 22 to 26) |
| Messages from the human to the agents | about 245 (about 110 in the Claude app, 135 in Claude Code) |
| Commits | 29 |
| What shipped | 1 HTML file, 1,576 lines, 143 KB |
| Images | 0 |
| Frontend frameworks | 0 (one scroll library, Lenis, is embedded in the file) |
| External requests | 1 (a web font) |

The site is [backham.me](https://backham.me).

## What the site is

The company name and what it does add up to 48 letters: `BACKHAM UI UX DESIGN FRONTEND AI AGENT GRAPH ENGINEERING`.

The site rearranges those 48 letters into other phrases, with no letter left over. That is the whole site.

- Letters move in straight lines and turn only at right angles.
- Scroll position is playback position. Stop scrolling and it stops. Scroll back and it plays backwards.
- The loader solves the first anagram in an 8 by 6 table and counts up to 48.
- Every keyword has exactly one letter turned the wrong way.
- White type on black, one typeface, no images.

Nine past projects are written out letter by letter as you scroll.

## The split

| The agents did | The human did |
| --- | --- |
| Frontend implementation | UX direction |
| Searching for anagrams that use all 48 letters | Layout |
| Measuring and finding root causes | Motion |
| Proposing candidate words | Deciding what is good, by touching it |
| Deployment |  |

After the project, every message was sorted. The model’s unprompted ideas went into two piles: accepted and rejected.

In layout and motion, almost none were accepted. The ideas that survived were nearly all words. The vision line on the site, `MADE TO BE FELT`, came from the model’s list. The human had set a constraint: do not use the word AI, and make it feel like “Less, but better”.

The model also wrote the line that describes how the site was made: `ENGINEERED BY AGENTS. JUDGED BY HUMANS.`

## Why the human changed almost everything

The human corrected or replaced most of what the model proposed. That was expected from the start.

The human had the image and the direction mostly fixed before the first message. But putting motion fully into words is slow and hard. And even with perfect words, whether an AI can turn them into the right picture is a separate problem.

So the human did not try to specify the result. The human gave a large outer frame, looked at what came back, and shaped it from the outside in, a little at a time.

## Code has names. Creative UX often does not.

Programming is itself a language. Design methods and implementation methods always have names. Design patterns are the clear example: say the name, and an engineer or a model knows the shape.

Creative UX does not have a name for everything. Much of the motion on this site has no agreed word.

When the exact word cannot be thrown at the model, working from the large frame toward the detail is what works. It is the same as drawing. First you capture the whole figure. Then you work inward.

That is how the project came to about 245 messages.

## What the model reached for, and what the human changed it to

Left alone, the model drifted the same way every time. The human’s corrections ran the opposite way, almost every time.

| The model reached for | The human changed it to |
| --- | --- |
| Decoration that signals a genre: scan lines, frames, coordinate labels | Only what shows structure |
| Poetic, strong words (HUNGER, NIGHT, FIRE) | The words of the company’s actual work |
| Elements spread across the whole screen | Packed into a small area, edges aligned |
| Bigger headings | Same size, lighter grey |
| Explanatory text and arrows | One word, if one word is enough |
| Fully random positions | A choice among fixed candidates, such as grid corners |
| A generic website layout whenever a new scene started | The same materials and motion as the rest of the site |
| Everything perfectly aligned | Everything aligned, then one thing wrong on purpose |

The last row did not come from the model. The site is strict everywhere, so one letter per keyword is rotated or mirrored. A model’s instinct is to fix that.

## How the loop worked

The human gave the model a rough structure. The model built it. The human touched the result and corrected it at once.

What made the loop fast:

- **Start from reference images.** Not from words alone.
- **Keep versions and branch.** “Good, keep this version.” V1 to V3 were kept and compared, and the human went back to V1.
- **Ask for options before code.** “Do not implement. Give me proposals first.”
- **Follow a feeling with a shape.** “That looks cheap” was followed at once by “filled light grey rectangles, 4px high, 1px apart”.
- **Give the reason.** With a reason, the model applies the same idea elsewhere without being told.
- **One to three points per message.** Small fix, then touch it again.
- **Name the rules.** Capitals are content. Lowercase is interface. There is one blink speed. Once a rule had a name, it held for later parts.
- **Throw away, do not repair.** When the model built a whole scene and it was wrong, the human discarded it and rebuilt it by instruction.

Build, look, revert applied to the human’s own ideas too. A centered arrow and a camera rotation were both the human’s. The human asked for each, saw it, and removed it.

## Where the human spent the time: making it feel good

Everything above serves one thing: how the site feels to the person scrolling it.

A site can be correct and still feel like nothing. Making it feel good is the purpose of UX. It is also the part that stays with the human. That is where the human’s time went.

Feeling good cannot be written as a spec. It comes from tempo, and tempo comes from the alternation of motion and stillness: a move, a stop, a move. Too even and it is dull. Too fast and it is tiring. The right rhythm exists only in the body of the person using it.

An AI can adjust speed and timing in a browser, to a degree. It can measure milliseconds. It cannot feel them. What it settles on is far from what a human feels.

A human cannot tell at once either. The human runs it again and again, until the combination that feels good turns up.

Sound was part of this. The human proposed a continuous sound during scrolling, tried it, and removed it. The site kept several short sound effects. The human then tuned the scroll speed dozens of times, so that each effect lands at the moment it feels best. The aim was simple: each scroll should feel good enough that you want the next one, and the one after that.

One speed alone went from 1.5x to 2x to 2.5x, then 0.3 seconds slower. Each change came after the human touched it.

This is why the last exit of UX belongs to a human, with time to spend on it. The site’s own vision line says the same thing: `MADE TO BE FELT`.

## Where the agents got it wrong

Six patterns came up more than once. Each one is now an instruction handed over at the start of a project.

| Pattern | What happened | What the model is told now |
| --- | --- | --- |
| Falls back to a generic build | The first WORKS section “suddenly became an ordinary website” | Build new scenes from the materials and motion that already exist |
| Does not apply a decided rule to a new part | One message was in Japanese on an English site. Blink speeds differed by part | Keep the rules as a list and check every new part against it |
| Takes words literally | The human said “scroll plus snap”. The model kept time-based playback | Before changing a mechanism, restate in one sentence what is linked to what |
| Changes a mechanism without checking what depends on it | Footer text vanished before it appeared. The scroll sound was removed without a word | List every affected part. Always say what you removed |
| Tests unlike real use | Tests that set the scroll position directly missed how the snap felt. Three widths missed an overflow on phones | Test with wheel and touch input. Take several widths from 320px |
| Acts before being asked | The first commit was made before the human asked for one | Wait for the instruction |

One thing went right in the same category. The human reported a symptom: a label moved when another label changed width. The model measured, found that a different element was the cause, and fixed that one. What the human reports is a symptom. Finding the cause by measuring is the model’s job, and it is good at it.

## The result so far

The site was submitted to several web design awards and galleries on December 26 and 27.

On December 27, CSS Design Awards listed it as a nominee for Website of the Day. A nomination is not an award. Judges are scoring it now, and the public vote for UI, UX and Innovation is open for 96 hours.

If you want to vote, it takes no login: [the nominee page](https://www.cssdesignawards.com/sites/backham/51250/). There is one vote each for UI, UX and Innovation.

The other results are not in yet. They will be added here.

## What this means for frontend and UX work

**The typing moved. The judging did not.** The human sent about 245 messages in 5 days. Most of them were decisions about layout, motion or wording. That is the job now.

**When the UX has no name, give the frame and not the spec.** Start from the whole and work inward, as in drawing.

**Write down the model’s defaults and hand them over first.** This project left two files: 8 principles with the list of directions the model drifts in, and 11 instructions for the model. The next project starts with both.

**Test with real input.** Wheel and touch, not a scripted scroll position. Widths from 320px.

**Keep the ideas you turn down.** On December 22 the model proposed a loader: 48 letters appear one by one with a counter. The human shelved it. On December 26 the human took the idea up again as a starting point. After several instructions from the human, the staging was completely different. The seed came from the model. The result came from the human’s direction.

**Leave human time at the end.** Feeling good is the purpose of UX. Speed, tempo and sound decide it, and only a human can judge them.

The agents built a 143 KB frontend in 5 days. No human could have typed it in that time. The agents also could not have decided to turn one letter the wrong way, or known when the tempo felt right. Both are true.

If you have a moment, you can vote for the site on this page — no login needed: [CSS Design Awards nominee page](https://www.cssdesignawards.com/sites/backham/51250/).
