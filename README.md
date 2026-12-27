# Taste

**An open source collection of human taste, for AI to learn from.**

AI can make anything now, and most of it looks the same. The tools are not short of skill. They are short of an opinion. So we are collecting opinions: from painters, printers, tailors, film-makers, sign painters, grandmothers and anyone else who has ever looked at something and felt it was *right*.

Each one is a short text file that an AI can read before it makes your website, poster, image or video.

> "AI provided base-level intelligence and domain knowledge and cut through the jargon; now agents provide a lot of agency. So what's left is creativity, taste…"
>
> Naval Ravikant, [*The AI Industrial Revolution*](https://nav.al/industrial), June 2026

[![Six posters for the same tea stall. Top: Swiss Grid, Risograph Zine, Ukiyo-e. Bottom: Truck Art, Matchbox Label, Film Noir.](examples/barsaat/six-tastes.webp)](examples/README.md)

*One brief, six tastes: a poster for a made-up tea stall that opens only when it rains. Claude made each one by following a file from this repo. [See how](examples/README.md).*

## Why this exists

When nobody tells an AI what to care about, it gives you the average of everything it has seen. The average offends no one and moves no one. People call it slop.

It isn't only a feeling. In [a 2025 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12827715/), researchers let an image generator and an image describer pass a picture back and forth, 700 separate times. However different the starting points were, the pictures drifted towards the same 12 generic motifs.

Telling an AI "don't be generic" doesn't fix that, because there is nothing on the other side to move towards. Taste is a position. It loves some things, refuses others, and can say why. That has to come from people, and from many different people, or we only swap one average for another.

## What we mean by taste

**Taste is noticing.** You see that a chair is two inches too far from the table, and now you can't stop seeing it. Most of taste is attention, paid for a long time to something you love.

**Taste is refusing.** Anyone can list what they like. What gives a piece its character is everything its maker turned down. That's why every file here has a *Refuse* section, and why it's the hardest one to write.

**Taste comes from somewhere.** It grows out of a street, a kitchen, a trade, a language, a particular light at 5pm. A matchbox from Sivakasi and a poster from Zürich are both right, and they agree on almost nothing.

**Taste is not luxury.** It has nothing to do with money, or with beige. A truck painter has it. So does a grandmother who won't serve chai in the wrong cup.

**Taste can be taught, partly.** You can't hand someone your eye. You can tell them where to look, what to avoid and how to know when it's finished, which is how apprentices have always learned. That is what these files do for an AI.

Ira Glass, who makes *This American Life*, said that people who do creative work ["get into it because we have good taste"](https://kottke.org/20/12/the-gap-between-having-good-taste-and-doing-good-work), and then spend years learning to make things as good as that taste. AI has the opposite problem. It got the making first, and is still waiting for the taste.

## Use it

**Claude Code, Codex, Cursor and other agents that support skills**

```sh
npx skills add prathmesh-garule/taste
```

or, for Claude Code by hand:

```sh
git clone https://github.com/prathmesh-garule/taste ~/.claude/skills/taste
```

Then ask in your own words:

> Use taste. Make a landing page for my brother's cycle repair shop.

> Restyle this deck with the bombay-deco taste.

> Run this page through SLOP.md and tell me what nobody chose.

**Any other tool, including image and video generators**

Open a file in [`tastes/`](tastes/INDEX.md), copy it and paste it in with your request. For image and video tools, the *In practice* section has wording you can use directly.

## The first 18

| Taste | Feels like |
|---|---|
| [Swiss Grid](tastes/swiss-grid.md) | calm authority, like a train timetable that is also beautiful |
| [Risograph Zine](tastes/risograph-zine.md) | made by a friend last night, and there are only 60 copies |
| [Matchbox Label](tastes/matchbox-label.md) | a whole myth on a rectangle you can lose in your pocket |
| [Ukiyo-e](tastes/ukiyo-e.md) | a passing moment, held flat so you can look at it properly |
| [Pahari Miniature](tastes/pahari-miniature.md) | a love letter painted with a very fine brush |
| [Candlelit Baroque](tastes/candlelit-baroque.md) | someone opened a door and caught them |
| [Quiet Interior](tastes/quiet-interior.md) | an empty room that has just been left, or is waiting |
| [Truck Art](tastes/truck-art.md) | joy at 60 km/h, with a warning about following too close |
| [Ajrakh Block Print](tastes/ajrakh-block-print.md) | the night sky, folded and worn |
| [Wabi-sabi](tastes/wabi-sabi.md) | the cup you always reach for, the chipped one |
| [Raw Concrete](tastes/raw-concrete.md) | small, sheltered and slightly afraid |
| [Bombay Deco](tastes/bombay-deco.md) | an evening walk by the sea in your good shoes |
| [Film Noir](tastes/film-noir.md) | you already know it ends badly, and you stay |
| [Ozu Stillness](tastes/ozu-stillness.md) | tea getting cold while a family almost says something |
| [Memphis](tastes/memphis.md) | a serious object wearing a silly hat, and meaning it |
| [Kept Scrapbook](tastes/kept-scrapbook.md) | a drawer full of things too small to throw away |
| [Table After Lunch](tastes/table-after-lunch.md) | everyone was here a minute ago, and it was good |
| [Plain Speech](tastes/plain-speech.md) | a clever friend telling you the truth, quickly |

The [full index](tastes/INDEX.md) also lists where each one comes from. [`SLOP.md`](SLOP.md) is the opposite list: the habits that show nobody was choosing.

**An honest note.** These 18 were drafted with AI help to get the library started, so they are marked `starter`. They need people who actually practise these traditions to correct them. An AI writing about taste is exactly the problem this repo is here to solve, and you are the solution.

## Add your taste

You don't need to code, and you don't need to be an artist. You need to care about something specific.

What does a good wedding card look like in your town? What makes a song sound like a 6am bus ride? Why is your aunt's kitchen more beautiful than any kitchen on the internet?

- **No code:** [answer five questions](../../issues/new?template=share-a-taste.yml), in any language.
- **With a pull request:** copy [`TEMPLATE.md`](TEMPLATE.md) and read [`CONTRIBUTING.md`](CONTRIBUTING.md).
- **If we got your tradition wrong:** [tell us](../../issues/new?template=correct-a-taste.yml).

We would especially love music, dance, textiles, food, gardens, typography outside the Latin alphabet, games, and anything from a place that rarely appears in design books.

## Thanks

Others are working on AI and design too, and [`CREDITS.md`](CREDITS.md) lists projects worth using alongside this one.

[MIT License](LICENSE). Free for anyone to use, in anything.
