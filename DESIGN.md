# Design

How the site looks, in one file. AI coding tools can read it to build new pages that match.

## Character

A transport sign: one yellow, one navy, large plain type. The line is the one decoration. It starts at "now" in the header, turns down and joins every project to the contact section. Keep everything else quiet.

## Color

Defined in `src/app/globals.css`. The page follows the device's light or dark setting.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#ffffff` | `#12172f` | Page background |
| `ink` | `#1b2350` | `#eef0fb` | Text |
| `muted` | `#565d82` | `#a9b0d3` | Years, tools, labels |
| `line` | `#1b2350` | `#f7c62f` | The line and its stops |
| `sun` | `#f7c62f` | same | Header and main button |
| `on-sun` | `#1b2350` | same | Text on yellow |

Never put white text on yellow.

## Type

Familjen Grotesk for everything. Headline: `text-5xl` on a phone up to `text-8xl`, bold and tight. Section titles: `text-3xl sm:text-4xl font-bold`. Reading text: `text-xl`, at most `max-w-2xl`.

## Shape and layout

- Content is at most `max-w-6xl` and aligned left.
- The line is 6 pixels wide. A stop is a 28 pixel ring centered on it, level with its title.
- Pictures are 1200 by 750 with `rounded-2xl`. No shadows and no gradients.

## Components

`Header` is the yellow top of every page. `Stop` is one ring on the line. Both are in `src/components`.

## Words

- Say what the project does for the people who use it, then name the tools.
- Tell each project as a problem, what you did and how it turned out.
- Use a number only if you can show where it comes from.
