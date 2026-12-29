# Taste

**An open source collection of human taste, for AI to learn from.**

AI can make anything now, and most of it looks the same. The tools are not short of skill. They are short of an opinion. So we are collecting opinions: from painters, printers, tailors, film-makers, sign painters, grandmothers and anyone else who has ever looked at something and felt it was *right*.

Each one is a short text file that an AI can read before it makes your website, poster, image or video.

**[Browse them at taste.thellmshop.com](https://taste.thellmshop.com)**, copy a link and give it to your AI. Then **[add your own](#add-your-taste)**: five questions, any language, no code.

> "So the main things left are creativity, taste…"
>
> Naval Ravikant on what matters once AI has the knowledge and the agency, [on video](https://www.youtube.com/watch?v=v6MWNrVbM4E&t=4123s) and in [*The AI Industrial Revolution*](https://nav.al/industrial), June 2026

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
npx skills add TheLLMshop/taste
```

or, for Claude Code by hand:

```sh
git clone https://github.com/TheLLMshop/taste ~/.claude/skills/taste
```

Then ask in your own words:

> Use taste. Make a landing page for my brother's cycle repair shop.

> Restyle this deck with the bombay-deco taste.

> Run this page through SLOP.md and tell me what nobody chose.

**Any other tool, including image and video generators**

Pick a taste from the [index](tastes/INDEX.md), open its file, then copy it and paste it in with your request. For image and video tools, the *In practice* section has wording you can use directly.

## The library

The tastes are sorted into folders by art form. You don't have to stay in your lane: a website can take its taste from a quilt, and a video can take one from a garden.

| Folder | What's inside |
|---|---|
| [**painting**](tastes/painting)<br>Painting and drawing | [Candlelit Baroque](tastes/painting/candlelit-baroque.md), [Cut Paper Colour](tastes/painting/cut-paper-colour.md), [Ex-voto](tastes/painting/ex-voto.md), [Pahari Miniature](tastes/painting/pahari-miniature.md), [Quiet Interior](tastes/painting/quiet-interior.md), [Spirit and Bone](tastes/painting/spirit-and-bone.md) |
| [**print**](tastes/print)<br>Things printed on paper | [Matchbox Label](tastes/print/matchbox-label.md), [Punk Flyer](tastes/print/punk-flyer.md), [Risograph Zine](tastes/print/risograph-zine.md), [Ukiyo-e](tastes/print/ukiyo-e.md) |
| [**textile**](tastes/textile)<br>Cloth, stitch and dye | [Ajrakh Block Print](tastes/textile/ajrakh-block-print.md), [Boro](tastes/textile/boro.md), [Kantha](tastes/textile/kantha.md), [My Way Quilt](tastes/textile/my-way-quilt.md) |
| [**craft**](tastes/craft)<br>Objects made by hand | [Itutu](tastes/craft/itutu.md), [Mingei](tastes/craft/mingei.md), [Useful and Beautiful](tastes/craft/useful-and-beautiful.md), [Wabi-sabi](tastes/craft/wabi-sabi.md) |
| [**street**](tastes/street)<br>Roads, walls and doorsteps | [Kolam](tastes/street/kolam.md), [Truck Art](tastes/street/truck-art.md) |
| [**design**](tastes/design)<br>Graphic, product and information design | [Less but Better](tastes/design/less-but-better.md), [Memphis](tastes/design/memphis.md), [Quiet Data](tastes/design/quiet-data.md), [Swiss Grid](tastes/design/swiss-grid.md) |
| [**architecture**](tastes/architecture)<br>Buildings | [Bombay Deco](tastes/architecture/bombay-deco.md), [Carved Light](tastes/architecture/woven-light-of-hindustan.md), [Courtyard House](tastes/architecture/courtyard-house.md), [Decorated Shed](tastes/architecture/decorated-shed.md), [Raw Concrete](tastes/architecture/raw-concrete.md) |
| [**film**](tastes/film)<br>Film, video editing and animation | [Borrowed Footage](tastes/film/borrowed-footage.md), [Clear Action](tastes/film/clear-action.md), [Collision Cut](tastes/film/collision-cut.md), [Cut on Feeling](tastes/film/cut-on-feeling.md), [Direct Cinema](tastes/film/direct-cinema.md), [Dogme 95](tastes/film/dogme-95.md), [Essay Film](tastes/film/essay-film.md), [Film Noir](tastes/film/film-noir.md), [Jump Cut](tastes/film/jump-cut.md), [Let Them Talk](tastes/film/let-them-talk.md), [Living Line](tastes/film/living-line.md), [Masala Cinema](tastes/film/masala-cinema.md), [One Idea Film](tastes/film/one-idea-film.md), [Ozu Stillness](tastes/film/ozu-stillness.md), [Silent Comedy](tastes/film/silent-comedy.md), [Silent Vlog](tastes/film/silent-vlog.md), [Skate Video](tastes/film/skate-video.md), [Title Sequence](tastes/film/title-sequence.md), [Two-VCR Anime Video](tastes/film/two-vcr-anime-video.md), [X Weds Z](tastes/film/x-weds-z.md) |
| [**performance**](tastes/performance)<br>Music, dance and theatre | [Duende](tastes/performance/duende.md), [Kingston Dub Version](tastes/performance/kingston-dub-version.md), [Nine Rasas](tastes/performance/nine-rasas.md), [Noh](tastes/performance/noh.md) |
| [**photography**](tastes/photography)<br>Photographs | [Family Snapshot](tastes/photography/family-snapshot.md), [Street Moment](tastes/photography/street-moment.md), [Table After Lunch](tastes/photography/table-after-lunch.md) |
| [**writing**](tastes/writing)<br>Words | [Haiku Cut](tastes/writing/haiku-cut.md), [Invisible Prose](tastes/writing/invisible-prose.md), [Love Letter](tastes/writing/love-letter.md), [Plain Speech](tastes/writing/plain-speech.md) |
| [**home**](tastes/home)<br>Rooms, food, gardens and keepsakes | [Irani Café](tastes/home/irani-cafe.md), [Kept Scrapbook](tastes/home/kept-scrapbook.md), [Overgrown Garden](tastes/home/overgrown-garden.md), [Steel Tiffin](tastes/home/steel-tiffin.md) |
| [**style**](tastes/style)<br>Sensibilities that cross every art form | [Camp](tastes/style/camp.md), [Iki](tastes/style/iki.md), [Lacquer and Shadow](tastes/style/lacquer-and-shadow.md) |

A few, by how they feel:

- *everyone squinting, nobody ready, all of them there*: [Family Snapshot](tastes/photography/family-snapshot.md)
- *a jacket that is mostly repairs*: [Boro](tastes/textile/boro.md)
- *someone was up before you, and wished you well*: [Kolam](tastes/street/kolam.md)
- *nobody will hurry you, though the owner may shout*: [Irani Café](tastes/home/irani-cafe.md)
- *you already know it ends badly, and you stay*: [Film Noir](tastes/film/film-noir.md)

Many of these are built on ideas someone has already put into words, such as Tanizaki on shadows, Sontag on camp, Bharata on rasa and Lorca on duende. Each of those files names its source and links to it where we could, and the wording is ours.

The [full index](tastes/INDEX.md) lists every taste with its feeling and where it comes from. [`SHELF.md`](SHELF.md) is a reading list of other people's writing on taste. [`SLOP.md`](SLOP.md) is the opposite list: the habits that show nobody was choosing.

**An honest note.** These tastes were drafted with AI help to get the library started, so they are marked `starter`. They need people who actually practise these traditions to correct them. An AI writing about taste is exactly the problem this repo is here to solve, and you are the solution.

## Add your taste

You don't need to code, and you don't need to be an artist. You need to care about something specific.

What does a good wedding card look like in your town? What makes a song sound like a 6am bus ride? Why is your aunt's kitchen more beautiful than any kitchen on the internet?

- **No code:** [answer five questions](../../issues/new?template=share-a-taste.yml), in any language.
- **With a pull request:** copy [`TEMPLATE.md`](TEMPLATE.md) and read [`CONTRIBUTING.md`](CONTRIBUTING.md).
- **Looking for an idea?** [`WANTED.md`](WANTED.md) lists tastes we'd love to have. Pick one and the form opens with its name filled in.
- **If we got your tradition wrong:** [tell us](../../issues/new?template=correct-a-taste.yml).

Your username goes on your taste's own page and in the [list of people](https://taste.thellmshop.com/#people) who have added to the library.

We would especially love music, dance, textiles, food, gardens, typography outside the Latin alphabet, games, and anything from a place that rarely appears in design books.

## Thanks

Others are working on AI and design too, and [`CREDITS.md`](CREDITS.md) lists projects worth using alongside this one.

[MIT License](LICENSE). Free for anyone to use, in anything.
