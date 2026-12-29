# The Boards

A self-contained practice app for long-form Shakespearean improv — solo daily
warm-up and pre-show prep.

Every tab is a prompt generator: it hands you something, you perform out loud,
you hit Next. No scoring, no tracking, no accounts.

**Play it:** https://magelvl12.github.io/the-boards/

## Tabs

| Tab | Pool | What it hands you |
| --- | --- | --- |
| References | 401 | A category to weave into verse (in Practice, each has 10 helper words) |
| Pop Culture | 1,345 | A movie, show, celebrity, or band |
| Praise / Curse | 147 | A target to praise or curse + 10 words |
| Become | 30 × 206 | Body part + object, said four ways |
| Wordplay | 30 | A wordplay or poetry device: what it is, examples, and a subject to try it on |
| Prologue | 342 | A fake play title, opening cues, + 10 references |
| Rhyme | 624 | One to five words to rhyme against |
| Practice | 14 steps | Numbered drills. Basics: reference, praise/curse, become, three rhyme schemes, prologue breakdown, innuendo. Wordplay: double meaning, one verb two objects, flat like a table, borrow a trade, disguise it, device roulette |
| Scenes | 150 | A scene to perform + 10 themed words |
| Characters | 201 | A character + comedic angle + 10 words |
| World | 70 / 1,400 | A world to step into + 20 references |
| Myth | 238 | A god, monster or old story, defined, + 10 words |
| Vocab | 153 | A word or phrase, defined, with example |
| Plots | 67 | A play's story in brief |
| Names | 125 | A character, their play, what they did |
| Blaine Notes | — | Your own coaching notes |

## Technical

Single HTML file. Vanilla JS, no framework, no build step, zero dependencies.
No network calls and no storage, so it works fully offline. Phone-first.

## RhymeFlow

A freestyle-rap variant of The Boards, in its own file. Practice drills run in
order (free association through rap battles, with topic drills that hand you a
topic plus related words), plus a random word generator that can auto-advance
on the beat, a Music tab with synthesized beats (piano loop, a structured piano
song, boom bap), vowel-sound (assonance) drills, jobs, culture references, and
rhyme schemes.

**Play it:** https://magelvl12.github.io/the-boards/rhymeflow.html

Same rules as The Boards: one HTML file, no dependencies, no network, no storage.

## Master Musical

A practice app for improvised musical theater: hooks, song structure, and
singing on any subject. Lives in its own folder with a `songs/` subfolder of
Suno instrumentals.

| Tab | What it gives you |
| --- | --- |
| Songs | 7 instrumentals with live HOOK / VERSE cues counted from each track's beat, plus a song prompt |
| Song Draw | A song type, a singer, a subject and the singer's relationship to it, + 10 words |
| Hook Lab | A subject and a hook recipe (twist a saying, rule, want, order, obsession) with a 10-second timer |
| Home Vowel | Any hook word's rhymes, longer landings and same-vowel words, from a built-in 10,600-word dictionary |
| Craft | Song structure, hook recipes and verse jobs |

**Play it:** https://magelvl12.github.io/the-boards/master-musical/

Unlike The Boards and RhymeFlow, the songs are separate files (one HTML file
would be ~20 MB). A small service worker caches each song after its first play
so the app works offline afterward.
