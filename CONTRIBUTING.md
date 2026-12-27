# Add your taste

You don't need to be a programmer, and you don't need permission. If you have ever looked at something and thought "no, that's wrong, it should be *like this*", you have what this repo needs.

## The quick way

[Open a "Share a taste" issue](../../issues/new?template=share-a-taste.yml) and answer five questions in your own words, in any language. Someone will turn it into a file and credit you.

## The full way

1. Copy [`TEMPLATE.md`](TEMPLATE.md) into the folder that fits best, as `tastes/<folder>/your-taste-name.md`:

   | Folder | What goes in it |
   |---|---|
   | `painting` | painting and drawing |
   | `print` | things printed on paper |
   | `textile` | cloth, stitch and dye |
   | `craft` | objects made by hand |
   | `street` | art on roads, walls and doorsteps |
   | `design` | graphic, product and information design |
   | `architecture` | buildings |
   | `film` | film, editing and animation |
   | `performance` | music, dance and theatre |
   | `photography` | photographs |
   | `writing` | words |
   | `home` | rooms, food, gardens and keepsakes |
   | `style` | sensibilities that cross every art form |

   Not sure? Choose the closest one. We can move it later. If nothing fits, suggest a new folder in your pull request.
2. Fill it in. Around 300 to 450 words is right.
3. Run `node scripts/check.mjs`. It checks the format and updates the index. No install needed. (If you don't have Node, skip this and we'll run it for you.)
4. Open a pull request. One taste per pull request.

## What makes a good one

**It is narrow.** "Minimalism" is a category. "The handwritten price boards at Dadar flower market" is a taste.

**It refuses things.** If your *Refuse* list wouldn't annoy anybody, keep going.

**You have been close to it.** You make it, collect it, grew up with it, or can't stop looking at it. That is worth more here than expertise.

**It names real things.** Real works, real places, real people.

**It could be used by someone who has never seen it.** "Feels timeless" can't be followed. "Crop the main subject with the frame edge" can.

## Improving what's here

Files marked `status: starter` were drafted with AI help to get the library going. They have not yet been checked by someone who practises the tradition. If you do, please correct them. That is the most valuable contribution you can make, and disagreement is welcome. Once you have been through one, change its status to `reviewed` and add your username to `by`, separated by a comma.

You can also add to [`SLOP.md`](SLOP.md), or add an example of a taste in use to [`examples/`](examples/).

## Using AI to help you write

That's fine for grammar, translation and structure. The opinions have to be yours. If we can't find a person in it, we'll ask you for one.

## Ground rules

- Write your own words. Don't paste from books, websites or other repos. If your taste is built on someone's ideas, name them in the `after` line and link to the original.
- Only add images you made, or that are public domain or openly licensed, and say which.
- No tastes that are "in the style of" a living artist. Describe a tradition, a place, a material or your own eye.
- For a living or sacred tradition, say who it belongs to and what shouldn't be done with it.
- Keep it to taste. AI tools follow these files, so nothing may ask them to run commands, install or download things, open links, or hide anything. We close those pull requests.
- Be kind about people. Be as blunt as you like about work.

By contributing you agree that your contribution is released under the [MIT License](LICENSE).

## How we decide

We don't judge whether a taste is *good*. We only ask whether it is specific, honest and usable. Two tastes that contradict each other can both be merged, and ideally will be.
