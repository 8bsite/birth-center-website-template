# AGENTS.md: birth center website template (Next.js)

One-page website for a midwife-led birth center that shows its birth rooms, midwives and classes, as a Next.js 16 App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animation plus a small motion kit, no animation library. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-loop`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className. `LoopPause` toggles `is-paused` on `[data-loop]` elements for the same reason: it does it in place, not through state.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - opening: `.opening__field` `.opening__in`
  - rooms: `.rooms__bands` `.rooms__band` `.rooms__every` `.rooms__photo` `.rooms__strip`
  - team: `.team__field` `.team__pill`
  - rhythm: `.rhythm__phases` `.rhythm__phase` `.rhythm__label`
  - classes: `.classes__stage` `.classes__track` `.classes__tile` `.classes__blur` `.classes__veil`
- The interactive parts in `components/ui/`: `NavBar` (menu, scroll hide, `--nav-h`), `VisitForm`, `LoopPause`. Keep the ids and classes they render: `#nav`, `#menu`, `.nav__menu`, `.menu__close`, `.visit__form`, `.visit__status`.
- `style={{ '--len': '6' }}` on the closing word in `components/sections/Visit.tsx` = characters in it, spaces included: `Linnea` is 6. Update it to your name's length so the word sizes to the tile.
- The logo mark, the two dials (visits in the opening, phase in the rhythm section) and the room band colours are CSS and SVG: recolour them through the CSS variables, not with images. The dial arcs use a registered custom property that scroll-driven animation fills.
- The room links in the opening (`#room-milk`, `#room-blush` and so on) target the band ids in `components/sections/Rooms.tsx`. The team pills and the class tiles are measured by the scenes, so add or remove items in the same markup pattern. The rooms scene counts the bands and the stories cards use `--stories-i` for their sticky offset.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #141016 (near-black ground and text on light tiles), `--color-2` #2c2431 (aubergine: dark tiles, second button, menu, nav bar once scrolled, Plum band), `--color-3` #fbf4dc (cream), `--color-4` #f3cbd5 (pale pink), `--color-5` #ec8667 (coral), `--color-6` #c73a22 (red), `--color-7` #8ea8dd (periwinkle), `--color-8` #f5eeb8 (butter). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove the row (no image: drop `og:image` in `app/layout.tsx`, set `twitter:card` to `summary`).
- Book a visit buttons (`components/ui/NavBar.tsx`, `Opening.tsx`): now `#visit`, the tour form at the end of the page; owner's target: your booking page or tour calendar URL if tours are booked elsewhere, or keep it on the form.
- Request a place button: `components/ui/VisitForm.tsx` checks the required fields and shows the thank-you line; the form sends nothing. Owner's target: your form endpoint (Formspree, Netlify Forms) or your own handler inside `submit()`, with a thank-you line that matches. Fields: `name`, `email`, `due`, `tour`, `message`.
- Refer yourself button in `components/sections/Pregnancy.tsx`: now `#visit`; owner's target: your self-referral form or phone line, if separate from the tour form.
- Six room links under the opening statement: keep them, or rename them with the room ids when you rename the rooms.
- Phone links in the menu (`NavBar.tsx`), the visit section and the footer: placeholder `tel:` numbers (labour line and weekday office); real numbers in the `tel:` target and the visible text.
- The name Linnea Birth House (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (24, Unsplash: opening 4, visit 1, rooms 6, team 1, rhythm 1, after 1, house 3, classes 5, stories 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Place and brand: "Leith, Edinburgh", the stone house "on the Water of Leith", the placeholder address "1 Example Walk, EH6 0ZZ", buses 16 and 22 (opening, house, visit, footer).
- Care model: twelve midwives in three teams of four (Rowan, Alder, Hazel), "you get four of them", teams chosen by the area you live in, "12 visits", a second midwife at the birth.
- Who can book and when: "booked from eight weeks", no doctor's letter, singleton baby head down between 37 and 42 weeks, "straightforward pregnancy".
- Cost: care free for families in north Edinburgh; only baby massage has a fee of £25 for the course.
- Medical claims: pain relief offered, the obstetric unit "ten minutes away", "about one in five first labours here move across", discharge "four to six hours after the birth". Replace with your own protocols and statistics.
- Rooms: six rooms named Milk, Blush, Coral, Ember, Cornflower, Plum, their features and "choose one at your 34-week visit".
- Visit schedule, aftercare (home visits on days 1, 3 and 5, heel-prick test, six-week goodbye), classes and times, tours (Tuesday 6pm, Saturday 10am, "about forty minutes") and the thank-you line "we will call you within a day".
- House features: family kitchen, walled garden, siblings' room, step-free access, two parking spaces.
- People: the midwives' first names, Ama's quote about Sorcha, the three family stories (names, room names, a hospital transfer); the portraits are stock photos.
- Contacts: labour line and office numbers ("weekdays 9 to 5"), email address, postal address.

## Known limits
- Where the browser has no scroll-driven animation support (Firefox at the time of writing) or the visitor asks for reduced motion, the scenes do not run: the rooms are a plain stack of six bands, the five classes a 3 + 2 grid, the dials show a full arc, the stories are plain cards. The content stays readable.
- The Menu button, the tour form check and the active phase in the rhythm section need JavaScript. The FAQ opens without it.
- The sticky stages (rhythm card, classes track, stacked stories) are tall by design and need a normal screen height; on very short landscape phones they take more scrolling.
- Some decorative pill text sits on tinted tiles at moderate contrast; check the colours if you change the palette.
- A smooth wheel module eases mouse-wheel scrolling on desktop; touch scrolling is native.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Linnea Birth House left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #141016, `surface` #2c2431, `neutral` or `on-surface` #fbf4dc, `secondary` #f3cbd5, `accent-coral` #ec8667, `tertiary` #c73a22, `accent-periwinkle` #8ea8dd, `accent-butter` #f5eeb8. Fonts: `font-source-serif-4`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-pill`, `.m-pill-2`, `.m-pill-3`, `.m-pill-4`, `.m-pill-5`, `.m-pill-6`, `.m-pill-7`, `.m-chip`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
