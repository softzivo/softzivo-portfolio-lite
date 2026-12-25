# Design

How the site looks, in one file. AI coding tools can read it to build new pages that match.

## Character

A transport sign: one yellow, one navy, large plain type. Two things carry the page. The harbour picture opens it, and the line leaves the water and joins every section down to the contact panel. Keep everything else quiet.

## Color

Defined in `src/app/globals.css`. The page follows the device's light or dark setting until the visitor uses the button in the header.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#ffffff` | `#12172f` | Page background |
| `ink` | `#1b2350` | `#eef0fb` | Text |
| `muted` | `#565d82` | `#a9b0d3` | Years, tools, labels |
| `line` | `#1b2350` | `#f7c62f` | The line and its stops |
| `panel` | `#eef0fa` | `#1d2446` | Quiet section background, filter buttons |
| `sun` | `#f7c62f` | same | Header and main button |
| `on-sun` | `#1b2350` | same | Text on yellow |
| `sea`, `on-sea` | `#1b2350`, `#ffffff` | same | Services, footer, code |
| `buoy` | `#e8604c` | same | Accent in pictures only |

Never put white text on yellow.

## Type

Familjen Grotesk for everything. Headline: `text-5xl` on a phone up to `text-8xl`, bold and tight. Section titles: `text-3xl sm:text-4xl font-bold`. Reading text: `text-xl`, at most `max-w-2xl`.

## Shape and layout

- Content is at most `max-w-6xl` and aligned left. Section colors run the full width of the window.
- The line is 6 pixels wide. A stop is a 28 pixel ring centered on it, level with its title. Each job is a small filled stop.
- The line is navy on light sections and yellow on navy ones.
- Pictures are 1200 by 750 with `rounded-2xl`. Flat shapes in the page's colors, no shadows and no gradients.
- Buttons are pills at least 44 pixels high.
- Lists of posts and jobs are rows, not cards.

## Motion

Only the harbour moves: the ferry sails slowly, the gulls drift. Everything stands still when the device asks for less motion.

## Components

In `src/components`:

| Name | Use |
| --- | --- |
| `Header`, `Footer` | Top and bottom of every page |
| `Section` | One stop on the home page. `tone` is `canvas`, `panel`, `sea` or `sun` |
| `Harbour` | The opening picture |
| `ProjectCard`, `ProjectList` | Projects in a grid, and the filter |
| `PostList` | Posts in rows |
| `CopyEmail`, `PrintButton`, `ThemeButton` | Small buttons with one job |

## Words

- Say what the project does for the people who use it, then name the tools.
- Tell each project as a problem, what you did and how it turned out.
- Write a service as what the client gets, not as a skill.
- Use a number only if you can show where it comes from.
