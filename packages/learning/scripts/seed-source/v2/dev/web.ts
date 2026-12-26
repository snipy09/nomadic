/** Dev syllabus: web foundations, JavaScript and TypeScript. AI-drafted, status draft. */
import type { DevSyllabus } from '../defs';

export const WEB_SYLLABUS: DevSyllabus = {
  // ---------------------------------------------------------------- dev.web-foundations
  html: [
    {
      key: 'html',
      title: 'HTML syntax, document structure and semantics',
      min: 30,
      sum: 'An HTML document is a tree of elements: `<!DOCTYPE html>`, then `<html lang>` holding `<head>` (metadata) and `<body>` (content). Choose elements by **meaning**, not looks: `header`, `nav`, `main`, `article`, `section`, `footer`, headings, lists, links and images. Browsers, search engines and screen readers all read this structure.',
      pts: [
        'Use one `<h1>` per page and never skip heading levels (an h2 followed by an h4).',
        'Every `<img>` needs `alt`: describe the content, or use `alt=""` for pure decoration.',
        'A link (`<a href>`) navigates to somewhere; a `<button>` performs an action.',
      ],
      learn: [
        'Elements and attributes: opening tag, content, closing tag; attributes as name="value"; nesting must not overlap',
        'Void elements: <img>, <br>, <hr>, <input>, <meta> and <link> have no closing tag',
        'Document skeleton: <!DOCTYPE html>, <html lang="en">, <head> and <body>, and why lang matters to screen readers',
        'Head metadata: <meta charset="utf-8">, the viewport meta tag, <title> and <meta name="description">',
        'Landmarks: <header>, <nav>, <main> (once per page), <aside> and <footer>; <section> vs <article>',
        'Text semantics: h1 to h6 as an outline, <p>, <ul>/<ol>/<li>, <strong> vs <b>, <em> vs <i>',
        'Links and images: relative vs absolute href, target="_blank" with rel="noopener", alt, width and height',
        'Checking structure: block vs inline content, why "div soup" hurts, and reading the DevTools Elements panel',
      ],
      tasks: [
        {
          key: 'build-profile-page',
          kind: 'build',
          title:
            'Build a semantic personal profile page with header, nav, main, two articles and a footer, using no <div>',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Which element should wrap the main, unique content of a page?',
          options: ['<section>', '<div id="content">', '<main>', '<article>'],
          answer: 2,
          why: '<main> is the landmark for the page’s dominant content and appears once; screen reader users can jump straight to it.',
        },
        {
          q: 'An image is purely decorative. What is the correct alt attribute?',
          options: ['alt=""', 'Leave out alt entirely', 'alt="image"', 'alt="decorative image"'],
          answer: 0,
          why: 'An empty alt tells assistive technology to skip the image; a missing alt makes some screen readers read out the file name.',
        },
      ],
    },
    {
      key: 'html-forms',
      title: 'Forms, inputs, validation and tables',
      min: 35,
      sum: 'Forms collect input: each control needs a `name` to be submitted and a `<label>` so users know what it is. Pick the right input `type` (email, tel, number, date, checkbox, radio) to get the correct phone keyboard and built-in validation. Use `<table>` only for tabular data, with `<th>` headers and a `<caption>`.',
      pts: [
        'Tie a label to its input with `for` matching the input’s `id`; clicking the label then focuses the input.',
        'Group radio buttons with the same `name` inside a `<fieldset>` with a `<legend>`.',
        'Built-in validation (`required`, `minlength`, `pattern`) helps users, but the server must validate again.',
        'A `<button>` inside a form defaults to `type="submit"`; set `type="button"` for other actions.',
      ],
      learn: [
        'Form element: action and method; GET puts fields in the URL, POST sends them in the request body',
        'Labels: <label for="id"> or a label wrapping the input; placeholder text is not a label',
        'Input types: text, email, password, tel, url, number, date, checkbox, radio, file, and their phone keyboards',
        'Other controls: <select> with <option>, <textarea>, and <button type="submit|button|reset">',
        'Grouping: <fieldset> and <legend> around radio groups and related fields',
        'Validation attributes: required, min, max, minlength, maxlength, pattern, and the :invalid pseudo-class',
        'Autofill: name plus autocomplete values such as email, given-name and tel so browsers can fill fields',
        'Tables: <table>, <caption>, <thead>, <tbody>, <th scope="col|row"> and <td>; never use tables for layout',
      ],
      tasks: [
        {
          key: 'build-registration-form',
          kind: 'build',
          title:
            'Build a placement registration form with name, email, phone, branch dropdown, graduation year and consent, all labelled',
          minutes: 45,
        },
        {
          key: 'practice-results-table',
          kind: 'practice',
          title: 'Mark up a semester results table with a caption, column headers and row headers using scope',
          minutes: 20,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Which attribute links a <label> to <input id="email">?',
          options: ['name="email"', 'for="email"', 'aria="email"', 'label="email"'],
          answer: 1,
          why: 'The label’s for value must equal the input’s id; the label is then announced with the input and clicking it focuses the input.',
        },
        {
          q: 'Why must the server still validate data when the form uses required and pattern?',
          options: [
            'Browsers ignore pattern on phones',
            'HTML validation runs only on GET forms',
            'Requests can be sent without the form, so client checks can be bypassed',
            'required was removed from HTML',
          ],
          answer: 2,
          why: 'Anyone can send a request directly or edit the page in DevTools, so browser validation is a convenience, not a security check.',
        },
      ],
    },
  ],

  css: [
    {
      key: 'css',
      title: 'Selectors, the cascade and specificity',
      min: 35,
      sum: 'A CSS rule pairs a **selector** with declarations. When several rules set the same property, the cascade decides: origin and `!important` first, then **specificity** (id beats class beats element), then source order, so the later rule wins a tie. Some properties such as `color` and `font-family` **inherit** from the parent; most layout properties do not.',
      pts: [
        'Count specificity as (ids, classes/attributes/pseudo-classes, elements): 0,1,0 beats 0,0,3.',
        'Inline styles beat stylesheet rules and `!important` overrides both, so avoid `!important`.',
        'Prefer class selectors: they are reusable and keep specificity low and flat.',
      ],
      learn: [
        'Rule anatomy: selector { property: value; }, and adding CSS via <link>, a <style> block or the style attribute',
        'Basic selectors: type (p), class (.card), id (#nav), universal (*) and attribute ([type="email"])',
        'Combinators: descendant (a b), child (a > b), adjacent sibling (a + b) and general sibling (a ~ b)',
        'Pseudo-classes and pseudo-elements: :hover, :focus-visible, :nth-child(), :not(), :has(), ::before, ::after',
        'Specificity: count ids, classes, elements; :is() takes its most specific argument, :where() counts as zero',
        'Cascade order: origin and importance, inline styles, @layer order, then specificity, then source order',
        'Inheritance: color, font and line-height inherit; margin and border do not; inherit, initial and unset',
        'DevTools: inspect an element, read crossed-out declarations and find which rule wins and why',
      ],
      tasks: [
        {
          key: 'practice-specificity',
          kind: 'practice',
          title:
            'Write 6 conflicting rules for one button, predict the winning colour of each, then check your answers in DevTools',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'Which selector has the highest specificity?',
          options: ['.nav .item a', '#menu a', 'ul li a:hover', 'a.active.current'],
          answer: 1,
          why: 'One id gives 1,0,1, which beats any number of classes; the others score 0,2,1, 0,1,3 and 0,2,1.',
        },
        {
          q: 'Two rules with equal specificity set color on the same element. Which one applies?',
          options: [
            'The first one in the source',
            'Neither; the browser default is used',
            'The one with the shorter selector',
            'The one that appears later in the source',
          ],
          answer: 3,
          why: 'When origin, layer and specificity tie, source order decides: the declaration that appears last wins.',
        },
      ],
    },
    {
      key: 'css-box-model',
      title: 'Box model, units, display and positioning',
      min: 35,
      sum: 'Every element is a box of content, padding, border and margin. With the default `box-sizing: content-box`, width excludes padding and border, so most projects set `border-box` everywhere. Units decide how sizes scale: `px` is fixed, `rem` follows the root font size, `%` follows the parent and `vw`/`vh` follow the viewport. `display` and `position` control how boxes flow and where they sit.',
      pts: [
        'Set `*, *::before, *::after { box-sizing: border-box; }` so width includes padding and border.',
        'Vertical margins between blocks collapse to the larger value; padding never collapses.',
        'Use `rem` for font sizes and spacing so text scales with the user’s browser setting.',
        '`position: absolute` is placed relative to the nearest positioned ancestor.',
      ],
      learn: [
        'Box model: content, padding, border and margin; read them in the DevTools box diagram',
        'box-sizing: content-box vs border-box and how each changes the rendered width',
        'Margin collapsing: adjacent vertical margins of blocks merge; it does not happen inside flex or grid',
        'Units: px, rem, em (relative to the element’s own font size), %, vw, vh, dvh and ch',
        'display: block, inline, inline-block and none; why width and vertical margins do not apply to inline boxes',
        'position: static, relative, absolute, fixed and sticky, with top/right/bottom/left and z-index',
        'Overflow: overflow hidden, auto and scroll; min-width, max-width, and max-width: 100% to stop overflow',
      ],
      tasks: [
        {
          key: 'build-profile-card',
          kind: 'build',
          title:
            'Build a 320 px profile card with border-box sizing, 1.5rem padding and a badge pinned to its top-right corner',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'With box-sizing: content-box, width: 200px, padding: 20px and border: 5px, how wide is the rendered box?',
          options: ['200px', '225px', '250px', '240px'],
          answer: 2,
          why: 'content-box adds padding and border to the width: 200 + 2 × 20 + 2 × 5 = 250px.',
        },
        {
          q: 'An element with position: absolute is placed relative to what?',
          options: [
            'The nearest ancestor whose position is not static',
            'Always the viewport',
            'Its previous sibling',
            'The <body> element only',
          ],
          answer: 0,
          why: 'It uses the nearest positioned ancestor (relative, absolute, fixed or sticky); with none, the initial containing block.',
        },
      ],
    },
    {
      key: 'css-custom-properties',
      title: 'Custom properties, colour, typography and motion',
      depth: 'standard',
      min: 30,
      sum: 'Custom properties (`--brand: #2338e0;`) store values that cascade and are read with `var(--brand, fallback)`, which makes themes and dark mode simple. Colour can be written as hex, `rgb()`, `hsl()` or `oklch()`, and text needs enough contrast. Typography is set with font stacks, `font-size`, `line-height` and `font-weight`, and small state changes animate with `transition`.',
      pts: [
        'Custom properties inherit and can be overridden per component or inside a media query.',
        'A unitless `line-height` (for example 1.5) scales with each element’s font size.',
        'Animate `transform` and `opacity`; they avoid layout work and stay smooth.',
        'Respect `prefers-reduced-motion` by turning off non-essential animation.',
      ],
      learn: [
        'Custom properties: declare on :root, read with var(--name, fallback), override on a component class',
        'Theming: swap a set of variables under [data-theme="dark"] or @media (prefers-color-scheme: dark)',
        'Colour formats: hex, rgb(), hsl(), oklch() and alpha; currentColor for icons that match the text',
        'Fonts: font-family stacks ending in a generic family, font-weight, and font-display: swap for web fonts',
        'Readable text: base size about 1rem, unitless line-height near 1.5, lines of about 60 to 75 characters',
        'Transitions: transition-property, duration and timing function on :hover and :focus-visible states',
        'Keyframe animations: @keyframes with the animation shorthand, plus a prefers-reduced-motion override',
      ],
      tasks: [
        {
          key: 'build-theme-switcher',
          kind: 'build',
          title:
            'Theme a page with 6 custom properties and add a button that switches light and dark by changing a data-theme attribute',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'What does var(--gap, 1rem) return when --gap is not defined on the element or any ancestor?',
          options: ['0', 'An error that drops the whole rule', '1rem', 'The browser default for gap'],
          answer: 2,
          why: 'The second argument of var() is the fallback, used when the custom property is not set.',
        },
        {
          q: 'Which properties are cheapest to animate for smooth motion?',
          options: ['width and height', 'top and left', 'margin and padding', 'transform and opacity'],
          answer: 3,
          why: 'transform and opacity can be handled by the compositor without recalculating layout or repainting the page.',
        },
      ],
    },
  ],

  'css-layout': [
    {
      key: 'css-layout',
      title: 'Flexbox: axes, alignment and wrapping',
      min: 35,
      sum: 'Flexbox lays out children along one **main axis**, set by `flex-direction` (row by default). `justify-content` distributes items along the main axis and `align-items` aligns them on the cross axis. `flex-wrap` lets items move to new lines, and `flex: grow shrink basis` decides how each item takes or gives up space. Use it for navbars, toolbars, card rows and centring.',
      pts: [
        'justify-content works on the main axis and align-items on the cross axis; flex-direction: column swaps them.',
        '`flex: 1` means grow 1, shrink 1, basis 0%: items share free space equally.',
        'Use `gap` for spacing between flex items instead of margins.',
        'Set `min-width: 0` on a flex child so long text can shrink or truncate inside it.',
      ],
      learn: [
        'Container vs items: display: flex affects only the direct children of the container',
        'Axes: flex-direction row or column (and their reverse) sets the main axis; the cross axis is perpendicular',
        'Main-axis alignment: justify-content flex-start, center, space-between, space-around and space-evenly',
        'Cross-axis alignment: align-items stretch (default), center, flex-start, baseline; align-self per item',
        'Wrapping: flex-wrap: wrap, and align-content for the spacing between wrapped lines',
        'Sizing: flex-grow, flex-shrink, flex-basis and the shorthands flex: 1, flex: auto and flex: none',
        'Spacing and order: gap, margin-left: auto to push an item to the end, and why order confuses keyboard users',
        'Patterns: centring in two lines, a navbar with logo left and links right, an equal-height card row',
      ],
      tasks: [
        {
          key: 'build-navbar',
          kind: 'build',
          title:
            'Build a navbar with the logo on the left and 4 links on the right, then a centred hero, using only flexbox',
          minutes: 30,
        },
        {
          key: 'build-pricing-cards',
          kind: 'build',
          title: 'Build a 3-card pricing section with flexbox that wraps below 600 px and keeps the cards equal height',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'In a container with flex-direction: column, which property centres the items horizontally?',
          options: ['justify-content: center', 'align-items: center', 'text-align: center', 'align-content: center'],
          answer: 1,
          why: 'With column direction the main axis is vertical, so the horizontal axis is the cross axis, controlled by align-items.',
        },
        {
          q: 'What does flex: 1 set on a flex item?',
          options: [
            'flex-grow: 1, flex-shrink: 1, flex-basis: 0%',
            'Only flex-grow: 1; the rest keep their defaults',
            'width: 100%',
            'flex-grow: 0, flex-shrink: 1, flex-basis: auto',
          ],
          answer: 0,
          why: 'The single-number shorthand sets grow to that number, shrink to 1 and basis to 0%, so items split free space equally.',
        },
      ],
    },
    {
      key: 'css-layout-grid',
      title: 'CSS Grid: tracks, areas and auto-fit',
      min: 35,
      sum: 'Grid controls rows and columns together. Define tracks with `grid-template-columns` (for example `repeat(3, 1fr)`), space them with `gap`, and place items by line numbers or named `grid-template-areas`. `repeat(auto-fit, minmax(220px, 1fr))` builds a responsive card grid with no media queries. Use Grid for page layouts and galleries, and Flexbox inside each cell.',
      pts: [
        'The fr unit shares the space left after fixed tracks and gaps are taken out.',
        'auto-fit collapses empty tracks so items stretch; auto-fill keeps the empty tracks.',
        'minmax(min, max) keeps a track between two sizes.',
        'Lines are numbered from 1; `grid-column: 1 / -1` spans the full width of the explicit grid.',
      ],
      learn: [
        'Container and tracks: display: grid, grid-template-columns, grid-template-rows and gap',
        'Sizing: fr, repeat(), minmax() and auto, and how fr shares the remaining space',
        'Line placement: grid-column and grid-row with start / end, span 2 and negative line numbers',
        'Named areas: grid-template-areas strings plus grid-area on items for header, sidebar, main and footer',
        'Responsive grids: repeat(auto-fit, minmax(220px, 1fr)) and how it differs from auto-fill',
        'Alignment: justify-items, align-items, place-items: center, and justify-content for the whole grid',
        'Implicit grid: grid-auto-rows and grid-auto-flow (including dense) for items beyond the defined tracks',
        'Subgrid: grid-template-rows: subgrid lets nested cards line up with the parent grid’s tracks',
      ],
      tasks: [
        {
          key: 'build-dashboard-layout',
          kind: 'build',
          title: 'Build a full-height dashboard layout with grid-template-areas for header, sidebar, main and footer',
          minutes: 40,
        },
        {
          key: 'build-card-gallery',
          kind: 'build',
          title: 'Build a gallery of 9 cards with repeat(auto-fit, minmax(220px, 1fr)) and check it at 3 window widths',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A grid has grid-template-columns: 200px 1fr 2fr in an 800px container with no gap. How wide is the 2fr column?',
          options: ['300px', '533px', '400px', '600px'],
          answer: 2,
          why: '800 − 200 = 600px is left over and split into 3 fr: 1fr is 200px, so 2fr is 400px.',
        },
        {
          q: 'What does grid-column: 1 / -1 do?',
          options: [
            'Places the item in column 1 only',
            'Spans the item from the first to the last explicit grid line',
            'Hides the item',
            'Reverses the column order',
          ],
          answer: 1,
          why: 'Line -1 is the last line of the explicit grid, so the item stretches across every defined column.',
        },
      ],
    },
  ],

  'responsive-design': [
    {
      key: 'responsive-design',
      title: 'Mobile-first layouts and media queries',
      min: 30,
      sum: 'Responsive pages adapt to any screen width. Start with the viewport meta tag, write base styles for the smallest screen, then add `@media (min-width: …)` rules as space grows. Pick breakpoints where your content breaks, not by device names, and keep layouts fluid between breakpoints with %, fr and max-width.',
      pts: [
        'Without the viewport meta tag, phones render a zoomed-out desktop-width page.',
        'Mobile-first means base styles plus min-width queries; desktop-first uses max-width queries.',
        'Set breakpoints where the content needs them; em-based queries respect the user’s font size.',
      ],
      learn: [
        'Viewport meta tag: width=device-width, initial-scale=1; never disable zoom with user-scalable=no',
        'Mobile-first: single-column base styles, then min-width media queries that add columns',
        'Query syntax: @media (min-width: 48em), combining conditions with and, and the range form (width >= 768px)',
        'Choosing breakpoints: widen the window until the layout breaks, and add a query there',
        'Fluid layout: percentages, a max-width container centred with margin-inline: auto, and fr tracks',
        'Other media features: orientation, hover, pointer: coarse, prefers-color-scheme, prefers-reduced-motion',
        'Testing: DevTools device mode at 360, 768 and 1280 px widths, plus 200% browser zoom',
      ],
      tasks: [
        {
          key: 'build-responsive-landing',
          kind: 'build',
          title:
            'Make a landing page mobile-first: one column at 360 px, two columns from 48em and a 3-column feature row from 64em',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'In a mobile-first stylesheet, which query adds a two-column layout on larger screens?',
          options: [
            '@media (max-width: 768px)',
            '@media (orientation: portrait)',
            '@media print',
            '@media (min-width: 768px)',
          ],
          answer: 3,
          why: 'Mobile-first base styles target small screens, and min-width queries add rules once the screen is at least that wide.',
        },
        {
          q: 'What happens on most phones when the viewport meta tag is missing?',
          options: [
            'The page renders at a wide virtual width and appears zoomed out',
            'Media queries throw errors',
            'The browser refuses to load the page',
            'Web fonts fail to load',
          ],
          answer: 0,
          why: 'Mobile browsers assume a desktop-sized layout width and shrink it to fit, so text becomes tiny and media queries misfire.',
        },
      ],
    },
    {
      key: 'responsive-design-fluid',
      title: 'Fluid type, responsive images and container queries',
      depth: 'standard',
      min: 30,
      sum: 'Fluid sizing removes many breakpoints: `clamp(1rem, 0.9rem + 1vw, 1.5rem)` grows text smoothly between a minimum and a maximum. Images need `max-width: 100%` and `height: auto`, and `srcset` with `sizes` (or `<picture>`) lets the browser download the right file. Container queries style a component by its container’s width rather than the viewport, so one card works in a sidebar and in a main column.',
      pts: [
        'In clamp(min, preferred, max), include a rem part in the preferred value so zoom still works.',
        'Always set width and height on images to reserve space and avoid layout shift.',
        'srcset with w descriptors plus sizes lets the browser pick the smallest suitable file.',
        'Container queries need `container-type: inline-size` on an ancestor.',
      ],
      learn: [
        'Fluid type and spacing: clamp(), min() and max(), mixing rem with vw so text still zooms',
        'Flexible media: img { max-width: 100%; height: auto; }, plus aspect-ratio and object-fit: cover',
        'Resolution switching: srcset with width descriptors (480w, 960w) and the sizes attribute',
        'Art direction: <picture> with <source media>, and AVIF or WebP sources with a fallback <img>',
        'Lazy loading: loading="lazy" for images below the fold, never for the main hero image',
        'Container queries: container-type: inline-size, @container (min-width: 400px) and cqi units',
        'Dynamic viewport units: dvh, svh and lvh so mobile address bars do not cut off 100vh sections',
      ],
      tasks: [
        {
          key: 'build-responsive-card',
          kind: 'build',
          title:
            'Build one product card that stacks in a narrow sidebar and sits side by side in a wide column using a container query',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'What does font-size: clamp(1rem, 2.5vw, 2rem) do?',
          options: [
            'Always uses 2.5vw',
            'Uses 2.5vw but never below 1rem or above 2rem',
            'Picks one of the three values at random',
            'Uses 1rem on phones and 2rem on desktops only',
          ],
          answer: 1,
          why: 'clamp() returns the preferred middle value, limited to the minimum and maximum on either side.',
        },
        {
          q: 'An @container rule never applies. What is the most likely missing piece?',
          options: [
            'A viewport meta tag',
            'display: grid on the card',
            'container-type: inline-size on an ancestor',
            'An @media wrapper around it',
          ],
          answer: 2,
          why: 'A container query only matches against an ancestor declared as a query container with container-type.',
        },
      ],
    },
  ],

  accessibility: [
    {
      key: 'accessibility',
      title: 'Semantic HTML, keyboard access and contrast',
      min: 35,
      sum: 'Accessible interfaces work with a keyboard, a screen reader, zoom and low vision. WCAG 2.2 level AA is the usual target, built on four principles: perceivable, operable, understandable and robust. Most of it comes from native HTML: real buttons and links are focusable and keyboard-operable for free, labelled inputs are announced, and good contrast keeps text readable.',
      pts: [
        'Contrast: at least 4.5:1 for normal text and 3:1 for large text and UI components.',
        'Never remove the focus outline without a visible replacement; style `:focus-visible`.',
        'A `<div>` with a click handler is not focusable or announced as a button; use `<button>`.',
        'Do not convey meaning by colour alone; add text or an icon.',
      ],
      learn: [
        'WCAG basics: levels A, AA and AAA, the four POUR principles, and why AA is the usual target',
        'Native semantics: <button>, <a href>, <label>, headings and landmarks give roles, names and keyboard support',
        'Keyboard use: Tab and Shift+Tab move focus, Enter activates links and buttons, Space toggles buttons and checkboxes',
        'Focus order and visibility: DOM order sets tab order; avoid positive tabindex; style :focus-visible clearly',
        'Skip link: a first link that jumps to <main> so keyboard users can bypass the navigation',
        'Contrast: 4.5:1 for body text, 3:1 for large text, icons and input borders; check it in DevTools',
        'Text alternatives: alt text, captions for video, and visible labels that match the accessible name',
        'Zoom and reflow: content must work at 200% zoom and at 320 CSS px wide without horizontal scrolling',
      ],
      tasks: [
        {
          key: 'practice-keyboard-audit',
          kind: 'practice',
          title:
            'Use one of your pages with the keyboard only, list every element you cannot reach, operate or see focus on, then fix them',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'What is the WCAG AA minimum contrast ratio for normal-size body text?',
          options: ['3:1', '7:1', '2:1', '4.5:1'],
          answer: 3,
          why: 'AA requires 4.5:1 for normal text; 3:1 applies to large text and UI components, and 7:1 is the AAA level.',
        },
        {
          q: 'Why is a <div> with an onclick handler worse than a <button> for an action?',
          options: [
            'A div cannot contain text',
            'A div is not focusable, not announced as a button and ignores Enter and Space',
            'Buttons load faster',
            'onclick does not work on a div',
          ],
          answer: 1,
          why: 'A native button is in the tab order, has the button role and fires click on Enter and Space; a div needs all of that rebuilt.',
        },
      ],
    },
    {
      key: 'accessibility-aria',
      title: 'ARIA, focus management and accessibility testing',
      depth: 'standard',
      min: 35,
      sum: 'ARIA adds roles, states and names when HTML has no native element for a widget, but the first rule of ARIA is to use native HTML when you can. Dynamic interfaces must manage focus: a dialog moves focus inside, keeps it there and returns it to the trigger on close, and status messages are announced through live regions. Test with an automated checker, the keyboard and a real screen reader.',
      pts: [
        'No ARIA is better than wrong ARIA: a role promises keyboard behaviour you must then build.',
        'Put `aria-expanded` on a toggle button and update it when the panel opens or closes.',
        'The native `<dialog>` opened with `showModal()` keeps focus inside and closes on Escape.',
        'Automated checkers catch only some issues; manual keyboard and screen reader checks are still needed.',
      ],
      learn: [
        'Accessible name: from visible content or <label> first; aria-labelledby or aria-label only without visible text',
        'Roles, states and properties: role="tab", aria-expanded, aria-selected, aria-controls, aria-describedby',
        'Rules of ARIA: native first, do not override native semantics, keep it operable, no aria-hidden on focusables',
        'Dialogs: <dialog> with showModal(), focus the first control, Escape closes, focus returns to the trigger',
        'Live regions: role="status" or aria-live="polite" for toasts and results; role="alert" for urgent errors',
        'Accessible errors: link error text with aria-describedby, set aria-invalid="true", focus the first error',
        'Accessibility tree: inspect role, name and state of any element in the DevTools Accessibility pane',
        'Testing: the Lighthouse accessibility audit, then keyboard only, then the free NVDA screen reader on Windows',
      ],
      tasks: [
        {
          key: 'build-accessible-modal',
          kind: 'build',
          title:
            'Build a confirm dialog with <dialog> that focuses its first button, closes on Escape and returns focus to the trigger',
          minutes: 40,
        },
        {
          key: 'practice-screen-reader',
          kind: 'practice',
          title:
            'Navigate one of your pages with NVDA by headings, landmarks and form fields, and note anything announced wrongly',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A button toggles a collapsible panel. Which attribute should report whether the panel is open?',
          options: [
            'aria-expanded on the button',
            'aria-hidden on the button',
            'role="panel" on the button',
            'aria-live on the panel',
          ],
          answer: 0,
          why: 'aria-expanded="true" or "false" on the controlling button tells screen readers the current state of the panel.',
        },
        {
          q: 'Where should keyboard focus go when a modal dialog closes?',
          options: [
            'To the top of the page',
            'It stays on the removed dialog',
            'Back to the element that opened the dialog',
            'To the browser address bar',
          ],
          answer: 2,
          why: 'Returning focus to the trigger keeps the user’s place; otherwise keyboard and screen reader users are lost.',
        },
      ],
    },
  ],

  // ---------------------------------------------------------------- dev.javascript
  javascript: [
    {
      key: 'javascript',
      title: 'Values, types, variables and operators',
      min: 40,
      sum: "JavaScript has seven primitive types (string, number, bigint, boolean, undefined, null, symbol) plus objects. Declare with `const` by default and `let` when you must reassign; avoid `var`. Operators can **coerce** types silently, so `'5' + 1` is `'51'` while `'5' - 1` is 4. Compare with `===` and `!==` to avoid coercion.",
      pts: [
        '`const` stops reassignment, not mutation: a const array can still be pushed to.',
        "Falsy values: false, 0, -0, 0n, '', null, undefined and NaN; everything else is truthy.",
        "`typeof null` is 'object' (a historic bug); check for null with `=== null`.",
        'Numbers are 64-bit floats: 0.1 + 0.2 !== 0.3, and integers are exact only up to 2^53 − 1.',
      ],
      learn: [
        'Running code: the browser console, the Node.js REPL, console.log, and <script type="module"> in a page',
        'Variables: const, let and var, block scope, and the temporal dead zone before a let or const line',
        'Primitives: string, number, bigint, boolean, undefined, null and symbol; everything else is an object',
        "typeof: its result for each type, the typeof null === 'object' quirk, and Array.isArray for arrays",
        'Strings: template literals with ${}, length, slice, includes, split, trim; strings are immutable',
        'Numbers: floating-point rounding, NaN and Number.isNaN, Number() vs parseInt, toFixed for display',
        'Coercion: + concatenates when either side is a string, == coerces types, === does not; truthy and falsy',
        'Logical operators: && and || return an operand, ?? falls back only on null or undefined, optional chaining ?.',
      ],
      tasks: [
        {
          key: 'practice-coercion',
          kind: 'practice',
          title:
            "Predict the output of 15 expressions such as [] + {}, '3' * '4' and null ?? 0, then check each in the console",
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: "What do 0 || 'default' and 0 ?? 'default' evaluate to, in that order?",
          options: ["'default' and 0", "0 and 'default'", "'default' and 'default'", '0 and 0'],
          answer: 0,
          why: '|| falls back on any falsy value such as 0, while ?? falls back only on null or undefined, so it keeps 0.',
        },
        {
          q: "What is the result of '5' + 1 in JavaScript?",
          options: ['6', "'51'", 'NaN', 'A TypeError'],
          answer: 1,
          why: 'When either operand of + is a string, the other is converted to a string and the two are concatenated.',
        },
      ],
    },
    {
      key: 'javascript-functions',
      title: 'Functions, control flow and arrow functions',
      min: 40,
      sum: 'Functions are values: you can store them in variables, pass them as arguments and return them from other functions. Learn declarations, expressions and arrow functions, default and rest parameters, and the control-flow statements (if, switch, for, for...of, while) that fill function bodies. Write small functions that take input and return output without changing outside state.',
      pts: [
        'Function declarations are hoisted; function expressions and arrows cannot be called before their line.',
        'Arrow functions have no own `this` or `arguments`, which makes them good callbacks.',
        'Use `for...of` for array values and `for...in` only for object keys.',
        'Return early on invalid input to avoid deeply nested if blocks.',
      ],
      learn: [
        'Defining functions: declaration, function expression and arrow syntax, with implicit return in one-line arrows',
        'Parameters: default values, rest parameters (...args), and calling with fewer or more arguments than declared',
        'Return values: a function without return gives undefined; guard clauses that return early',
        'Conditionals: if/else, the ternary operator, switch with break, and when a lookup object is clearer',
        'Loops: for, while, for...of over arrays and strings, for...in over object keys, break and continue',
        'First-class functions: passing callbacks, returning functions, and higher-order functions',
        'Pure functions: same input gives the same output with no side effects, which makes them easy to test',
      ],
      tasks: [
        {
          key: 'practice-function-drills',
          kind: 'practice',
          title:
            'Write 8 small functions (isPalindrome, fizzBuzz, countVowels, clamp, range, capitalise, digitSum, isPrime) and test them in Node',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Which of these can be called on a line above its definition in the same scope?',
          options: [
            'A const arrow function',
            'A function expression assigned with let',
            'A function declaration',
            'A class',
          ],
          answer: 2,
          why: 'Function declarations are hoisted with their body; const, let and class bindings are in the temporal dead zone until their line.',
        },
        {
          q: 'const f = (a, b = 2) => a * b; What does f(3) return?',
          options: ['NaN', '6', '3', 'undefined'],
          answer: 1,
          why: 'b is not passed, so its default value 2 is used and the arrow implicitly returns 3 * 2.',
        },
      ],
    },
    {
      key: 'javascript-closures',
      title: 'Scope, hoisting and closures',
      min: 40,
      sum: 'Scope decides where a variable is visible: global, module, function or block. Inner functions can read the variables of outer functions, and a **closure** is a function that keeps access to those variables even after the outer function has returned. Closures power private state, function factories, memoisation, and event handlers that remember data.',
      pts: [
        '`let` in a for loop creates a new binding per iteration; `var` shares one binding across all of them.',
        'A closure captures variables, not copies of their values.',
        'Hoisting: var starts as undefined; let and const throw a ReferenceError before their line.',
      ],
      learn: [
        'Scope types: global, module, function and block scope, and the scope chain lookup from inner to outer',
        'Lexical scope: what a function can see is fixed where it is written, not where it is called',
        'Hoisting: function declarations fully hoisted, var hoisted as undefined, let and const in the temporal dead zone',
        'Closures: a returned inner function keeps its outer variables alive; trace makeCounter() step by step',
        'Classic loop bug: setTimeout inside for (var i …) prints the final value; fix it with let',
        'Uses: private state (a counter), function factories (multiplier(3)), once() and memoise()',
        'Memory: closures keep captured variables alive, so remove listeners and timers you no longer need',
        'IIFEs: why immediately invoked functions were used for privacy before ES modules existed',
      ],
      tasks: [
        {
          key: 'practice-closure-utilities',
          kind: 'practice',
          title:
            'Implement makeCounter, once, memoise and debounce with closures, and log calls to prove each one works',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); What is printed?',
          options: ['0 1 2', '0 0 0', 'undefined three times', '3 3 3'],
          answer: 3,
          why: 'var gives one shared i; the callbacks run after the loop ends, when i is 3. With let, each iteration gets its own i.',
        },
        {
          q: 'What happens when code reads a let variable before its declaration line runs?',
          options: [
            'It returns undefined',
            'It returns null',
            'It throws a ReferenceError',
            'It creates a global variable',
          ],
          answer: 2,
          why: 'let and const are hoisted but stay uninitialised in the temporal dead zone, so reading them throws.',
        },
      ],
    },
    {
      key: 'javascript-arrays',
      title: 'Arrays and array methods: map, filter, reduce',
      min: 40,
      sum: 'Arrays are ordered lists with a method for almost every job. `map` transforms each item, `filter` keeps some, `reduce` folds them into one value, and `find`, `some` and `every` search. Know which methods **mutate** the array (`push`, `splice`, `sort`, `reverse`) and which return a new one, because React and most modern code expect you not to mutate.',
      pts: [
        'map, filter and slice return new arrays; push, pop, splice, sort and reverse change the original.',
        'Default sort compares strings: [10, 9, 1].sort() gives [1, 10, 9]; pass (a, b) => a - b for numbers.',
        'toSorted, toReversed and toSpliced return changed copies without mutating the original.',
        'Always give reduce an initial value so it works on empty arrays.',
      ],
      learn: [
        'Basics: creating arrays, length, indexing, at(-1), push/pop, shift/unshift, includes and indexOf',
        'Transform and select: map, filter, find, findIndex, some and every, and chaining them',
        'reduce: accumulator and initial value; sum, maximum, count by key and grouping into an object',
        'Mutating vs copying: splice vs slice, sort vs toSorted, reverse vs toReversed',
        'Sorting: numeric comparators, strings with localeCompare, and sorting objects by a field',
        'Building and flattening: flat, flatMap, Array.from({ length: n }) and Object.groupBy',
        'Iteration choices: for...of vs forEach (you cannot break out of forEach) vs index loops',
      ],
      tasks: [
        {
          key: 'practice-array-methods',
          kind: 'practice',
          title:
            'From an array of 20 student objects, compute average CGPA, top 3 by marks, count per branch and placed names with array methods only',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'What does [10, 9, 1].sort() return?',
          options: ['[1, 9, 10]', '[10, 9, 1]', '[9, 10, 1]', '[1, 10, 9]'],
          answer: 3,
          why: 'Without a comparator, sort converts items to strings and compares them: "1" < "10" < "9".',
        },
        {
          q: 'Which method returns a new array and leaves the original unchanged?',
          options: ['map', 'splice', 'sort', 'push'],
          answer: 0,
          why: 'map builds a new array from the callback results; splice, sort and push all modify the array in place.',
        },
      ],
    },
    {
      key: 'javascript-objects',
      title: 'Objects, destructuring, spread and JSON',
      min: 40,
      sum: 'Objects map keys to values and are passed by reference, so two variables can point to the same object. Destructuring pulls values out of objects and arrays, and spread (`...`) copies them into new ones, which is the usual way to update data immutably. JSON is the text format for sending data over the network: `JSON.stringify` and `JSON.parse` convert between objects and text.',
      pts: [
        'Assigning an object to another variable copies the reference, not the object.',
        'Spread makes a shallow copy; nested objects stay shared. Use structuredClone for a deep copy.',
        'JSON has no functions, undefined, Date objects or comments; dates become strings.',
        '=== on objects checks identity, not equal contents.',
      ],
      learn: [
        'Object basics: literals, dot vs bracket access, computed keys, shorthand properties and methods',
        'References: why two equal-looking objects are not ===, and mutation through a shared reference',
        'Iterating: Object.keys, Object.values, Object.entries, Object.fromEntries and the in operator',
        'Destructuring: renaming, default values, nested patterns and destructuring function parameters',
        'Spread and rest: { ...obj, key: newValue } updates, array spread, and rest to collect remaining fields',
        'Copying: shallow copies with spread or Object.assign vs deep copies with structuredClone',
        'JSON: stringify and parse, pretty printing with an indent argument, and what JSON cannot represent',
        "Safe access: user?.address?.city ?? 'Unknown' for data that may be missing",
      ],
      tasks: [
        {
          key: 'practice-immutable-updates',
          kind: 'practice',
          title:
            'Write functions that return updated copies of a nested profile (change city, add a skill, remove a project) without mutating it',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'const a = { x: { y: 1 } }; const b = { ...a }; b.x.y = 2; What is a.x.y now?',
          options: ['1', 'undefined', '2', 'A TypeError is thrown'],
          answer: 2,
          why: 'Spread copies only the top level, so a.x and b.x are the same nested object and the change shows through both.',
        },
        {
          q: 'What does JSON.stringify({ a: undefined, b: 1 }) return?',
          options: ['\'{"b":1}\'', '\'{"a":undefined,"b":1}\'', '\'{"a":null,"b":1}\'', 'It throws an error'],
          answer: 0,
          why: 'JSON has no undefined, so object properties whose value is undefined are left out of the output.',
        },
      ],
    },
    {
      key: 'javascript-prototypes',
      title: 'this, prototypes and classes',
      depth: 'standard',
      min: 40,
      sum: '`this` is decided by how a function is **called**: a method call sets it to the object before the dot, a plain call leaves it undefined in strict mode, and `call`, `apply` and `bind` set it explicitly. Objects inherit through the **prototype chain**: a missing property is looked up on the prototype, then its prototype, and so on. `class` syntax is a cleaner way to write constructors and prototypes.',
      pts: [
        'Arrow functions take `this` from the surrounding scope, which fixes lost-this bugs in callbacks.',
        'Passing obj.method as a callback loses `this`; use bind or wrap it in an arrow function.',
        'Methods declared in a class live on the prototype and are shared by all instances.',
        'Fields named with # are private to the class and cannot be read from outside.',
      ],
      learn: [
        'this rules: method call, plain call (undefined in strict mode), new, and explicit call, apply and bind',
        'Lost this: passing a method as a callback, and fixing it with bind or an arrow wrapper',
        'Arrow functions and this: lexical this, and why arrows are a poor choice for object methods',
        'Prototype chain: Object.getPrototypeOf, property lookup, Object.hasOwn vs in, and Object.create',
        'new in four steps: create an object, link its prototype, run the constructor with this, return the object',
        'Classes: constructor, methods, getters and setters, static members and private #fields',
        'Inheritance: extends and super(), overriding methods, and instanceof checks',
        'Composition over inheritance: when plain objects and functions are simpler than class hierarchies',
      ],
      tasks: [
        {
          key: 'build-bank-account',
          kind: 'build',
          title:
            'Model a BankAccount class with a private #balance and validated deposit and withdraw methods, plus a SavingsAccount subclass',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'const f = obj.greet; f(); In strict mode, what is this inside greet?',
          options: ['obj', 'undefined', 'The global object', 'f'],
          answer: 1,
          why: 'this depends on the call: f() is a plain call with nothing before the dot, so this is undefined in strict mode.',
        },
        {
          q: 'Where are the methods declared in a class body stored?',
          options: [
            'Copied onto each instance',
            'On the global object',
            'In a hidden closure per instance',
            'On the class’s prototype, shared by all instances',
          ],
          answer: 3,
          why: 'Class methods are defined on ClassName.prototype; instances find them through the prototype chain.',
        },
      ],
    },
    {
      key: 'javascript-modules',
      title: 'Modules, Map, Set and error handling',
      depth: 'standard',
      min: 35,
      sum: 'ES modules split code into files with `export` and `import`; each module has its own scope and runs once. Map and Set are built-in collections: a Map keeps keys of any type in insertion order and a Set stores unique values. Errors are thrown with `throw new Error()` and handled with try...catch...finally, and custom error classes make different failures easy to tell apart.',
      pts: [
        'A file can have many named exports but only one default export.',
        'Use a Map for frequent additions or non-string keys, and plain objects for fixed records.',
        '`[...new Set(array)]` removes duplicates in one line.',
        'Throw Error objects, not strings, so you keep the message and the stack trace.',
      ],
      learn: [
        'ES modules: named exports, a default export, import { a as b }, import * as ns, <script type="module">',
        'Module behaviour: strict mode by default, own scope, runs once, and dynamic import() returns a promise',
        'Node modules: CommonJS require and module.exports vs ESM, and "type": "module" in package.json',
        'Map: set, get, has, delete, size, insertion order and object keys; WeakMap for data attached to objects',
        'Set: add, has, delete, de-duplicating arrays, and the union and intersection methods',
        'Errors: throw, try/catch/finally, error.name, error.message, error.stack and the cause option',
        'Custom errors: class ValidationError extends Error, and checking instanceof inside catch',
      ],
      tasks: [
        {
          key: 'build-module-split',
          kind: 'build',
          title:
            'Split a to-do script into 3 ES modules (store, validation, ui), keeping items in a Map and throwing a custom ValidationError',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Which statement about ES modules is true?',
          options: [
            'They run in strict mode automatically',
            'Their top-level variables become globals',
            'They run again every time they are imported',
            'They can only have a default export',
          ],
          answer: 0,
          why: 'Module code is always strict, has its own top-level scope and is evaluated once however many files import it.',
        },
        {
          q: 'What is [...new Set([1, 2, 2, 3, 1])]?',
          options: ['[1, 2, 2, 3, 1]', '[1, 2, 3]', '[3, 2, 1]', '{1, 2, 3}'],
          answer: 1,
          why: 'A Set keeps one copy of each value in first-insertion order, and spread turns it back into an array.',
        },
      ],
    },
    {
      key: 'javascript-iterators',
      title: 'Iterators, generators and the iteration protocol',
      depth: 'optional',
      min: 30,
      sum: 'Anything with a `[Symbol.iterator]` method is **iterable**, which is why for...of, spread and destructuring work on arrays, strings, Maps and Sets alike. An iterator is an object whose `next()` returns `{ value, done }`. Generator functions (`function*`) write iterators the easy way: `yield` pauses the function and the next call resumes it, which suits lazy sequences and paged data.',
      pts: [
        'Plain objects are not iterable; loop over Object.entries(obj) with for...of instead.',
        'A generator runs only up to the next yield, so an infinite sequence is safe if you stop consuming.',
        'Async generators with for await...of read streams and paged APIs one chunk at a time.',
      ],
      learn: [
        'Iterable protocol: [Symbol.iterator]() returns an iterator; arrays, strings, Map, Set and NodeList are iterable',
        'Iterator protocol: next() returns { value, done }; drive one by hand to see how for...of works',
        'Custom iterables: make a Range class iterable so for...of and spread work on it',
        'Generators: function*, yield, the generator object, and return() to stop early',
        'Lazy sequences: an infinite id generator, a take(n) helper, and why laziness saves work',
        'yield*: delegate to another iterable, for example to walk a nested tree',
        'Async iteration: async function*, for await...of, and reading paged API results',
        'Iterator helpers: .map(), .filter(), .take() and .toArray() called directly on iterators',
      ],
      tasks: [
        {
          key: 'practice-generators',
          kind: 'practice',
          title:
            'Write a generator range(start, end, step), a lazy take(n, iterable) and an in-order tree walker using yield*',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'What does next() return on an iterator that has finished?',
          options: ['null', '{ value: undefined, done: true }', 'It throws a RangeError', '{ done: false }'],
          answer: 1,
          why: 'A finished iterator keeps returning a result object with done: true, which tells for...of to stop.',
        },
        {
          q: 'Why does for (const x of { a: 1 }) throw a TypeError?',
          options: [
            'for...of needs numeric indexes',
            'Object literals are frozen',
            'Plain objects do not implement Symbol.iterator',
            'x must be declared with let',
          ],
          answer: 2,
          why: 'for...of calls obj[Symbol.iterator](); plain objects do not have that method, so they are not iterable.',
        },
      ],
    },
  ],

  'dom-apis': [
    {
      key: 'dom-apis',
      title: 'DOM tree: selecting, creating and updating nodes',
      min: 35,
      sum: 'The DOM is the browser’s live tree of objects built from your HTML; changing it changes the page. Select nodes with `querySelector` and `querySelectorAll`, change text with `textContent`, classes with `classList`, and attributes with `setAttribute` or `dataset`. Create elements with `document.createElement` and insert them with `append`, `prepend`, `before`, `after`, and take them out with `remove`.',
      pts: [
        'Prefer textContent to innerHTML for user data; innerHTML with untrusted input enables XSS.',
        'querySelectorAll returns a static NodeList; getElementsByClassName returns a live collection.',
        'Toggle a CSS class instead of setting many inline styles from JavaScript.',
        'Load scripts with `defer` or `type="module"` so the DOM exists before your code runs.',
      ],
      learn: [
        'DOM tree: document, element and text nodes, parent, children and siblings, seen in the Elements panel',
        'Running scripts: <script defer>, type="module" and DOMContentLoaded, so elements exist when queried',
        'Selecting: querySelector, querySelectorAll, closest() and matches(), and live vs static collections',
        'Content: textContent vs innerHTML, and why innerHTML with user input is unsafe',
        'Attributes and classes: getAttribute, setAttribute, dataset for data-* attributes, classList add/remove/toggle',
        'Creating and inserting: createElement, append, prepend, before, after, replaceWith, remove, <template> clones',
        'Performance: insert many nodes with a DocumentFragment or one append; avoid reading layout after each write',
      ],
      tasks: [
        {
          key: 'build-dynamic-list',
          kind: 'build',
          title:
            'Render 10 job listings from a JavaScript array with createElement, plus buttons that sort them by date and by company name',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Why is el.innerHTML = userComment risky?',
          options: [
            'It is always slower than textContent',
            'Markup in the comment is parsed, so injected elements and handlers can run script',
            'It deletes the element',
            'It works only on <div> elements',
          ],
          answer: 1,
          why: 'innerHTML parses its input as HTML, so an attacker’s markup such as an <img onerror> can run code (XSS).',
        },
        {
          q: 'Which method returns the nearest ancestor, or the element itself, that matches a selector?',
          options: ['parentElement()', 'querySelector()', 'closest()', 'matches()'],
          answer: 2,
          why: 'closest() walks up from the element through its ancestors and returns the first match, or null.',
        },
      ],
    },
    {
      key: 'dom-apis-events',
      title: 'Events, delegation, forms and browser storage',
      min: 40,
      sum: '`addEventListener` runs a handler when an event fires. Events travel in three phases: **capture** down from the window, the **target**, then **bubble** back up, which enables **event delegation**: one listener on a parent handles clicks on any child via `event.target.closest()`. Forms are handled with the `submit` event, `preventDefault()` and `FormData`, and small data can be kept between visits in `localStorage`.',
      pts: [
        'event.target is where the event started; event.currentTarget is the element whose listener is running.',
        'Delegation works for children added later and needs one listener instead of hundreds.',
        'localStorage is synchronous, per origin and stores strings only: use JSON.stringify and JSON.parse.',
        'Never store tokens or secrets in localStorage; any script on the page can read it.',
      ],
      learn: [
        'Listening: addEventListener(type, handler, options), removeEventListener, and the once, passive and signal options',
        'Event object: type, target, currentTarget, key for keyboard events, and preventDefault()',
        'Propagation: capture, target and bubble phases, and stopPropagation used sparingly',
        "Delegation: one listener on a list, event.target.closest('li') to find the item, works for new items",
        'Common events: click, input vs change, submit, keydown, focus and blur (focusin and focusout bubble)',
        'Forms in JavaScript: a submit handler, preventDefault, new FormData(form) and Object.fromEntries',
        'Storage: localStorage and sessionStorage get, set and remove, JSON for objects, the storage event across tabs',
        'Observers: IntersectionObserver for lazy loading and infinite scroll instead of scroll listeners',
      ],
      tasks: [
        {
          key: 'build-todo-app',
          kind: 'build',
          title:
            'Build a to-do app with add, toggle done and delete using one delegated listener on the list, saved to localStorage',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'A click listener is on a <ul>. You click an <li> inside it. What is event.currentTarget?',
          options: ['The <ul>', 'The <li>', 'The document', 'null'],
          answer: 0,
          why: 'currentTarget is the element whose listener is running (the ul); target is where the click started (the li).',
        },
        {
          q: 'Which event fires on every keystroke that changes a text input’s value?',
          options: ['change', 'submit', 'input', 'blur'],
          answer: 2,
          why: 'input fires each time the value changes; change fires for a text field only when it loses focus after a change.',
        },
      ],
    },
  ],

  'async-javascript': [
    {
      key: 'async-javascript',
      title: 'Callbacks, the event loop and task queues',
      min: 35,
      sum: 'JavaScript runs on one thread, so slow work such as network requests and timers is handed to the browser or Node, and a callback runs later. The **event loop** takes one task at a time from the task queue, and after each task it empties the **microtask queue** (promise callbacks, queueMicrotask) before rendering or running the next task. That is why a resolved promise’s `.then` runs before a `setTimeout(fn, 0)`.',
      pts: [
        'Synchronous code always finishes before any queued callback runs.',
        'Order: the current script, then every microtask, then the next task such as a timer.',
        'setTimeout(fn, 0) means "after at least 0 ms, when the stack is clear", never immediately.',
        'A long synchronous loop blocks clicks, rendering and timers.',
      ],
      learn: [
        'Single thread: the call stack, and why a long loop freezes the page',
        'Callbacks: passing a function to setTimeout, addEventListener or a Node API to run later',
        'Callback problems: deep nesting, Node’s error-first callbacks, and errors that are easy to lose',
        'Event loop parts: call stack, browser or Node APIs, the task (macrotask) queue and the microtask queue',
        'Ordering: predict the output of a script mixing console.log, setTimeout and Promise.resolve().then',
        'Rendering: the browser paints only between tasks; requestAnimationFrame runs just before the next paint',
        'Staying responsive: split heavy work into chunks with setTimeout, or move it to a Web Worker',
      ],
      tasks: [
        {
          key: 'practice-event-loop-order',
          kind: 'practice',
          title:
            'Write 5 snippets mixing setTimeout, promises and queueMicrotask, predict each log order on paper, then run them',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: "console.log('A'); setTimeout(() => console.log('B')); Promise.resolve().then(() => console.log('C')); console.log('D'); What is the order?",
          options: ['A B C D', 'A D C B', 'A C D B', 'A D B C'],
          answer: 1,
          why: 'Synchronous logs run first (A, D), then the promise microtask (C), then the timer task (B).',
        },
        {
          q: 'A user clicks a button while a synchronous loop runs for 3 seconds. What happens?',
          options: [
            'The click handler interrupts the loop',
            'The click is thrown away',
            'The handler runs in parallel on another thread',
            'The click is queued and handled after the loop finishes',
          ],
          answer: 3,
          why: 'The event loop cannot start a new task until the call stack is empty, so the click waits in the task queue.',
        },
      ],
    },
    {
      key: 'async-javascript-promises',
      title: 'Promises and async/await',
      min: 40,
      sum: 'A promise stands for a value that arrives later; it is pending, then fulfilled or rejected, and settles only once. Chain work with `.then`, handle failures with `.catch` and clean up with `.finally`. `async` functions always return a promise, and `await` pauses that function until a promise settles, so asynchronous code reads like synchronous code with ordinary try/catch.',
      pts: [
        'Return the inner promise from a .then callback, or the chain will not wait for it.',
        'await pauses only the current async function; the rest of the program keeps running.',
        'An unhandled rejection is a bug: catch it, or let the caller handle it.',
        'Awaiting inside a loop runs the steps one after another; start independent work together.',
      ],
      learn: [
        'Promise states: pending, fulfilled and rejected; a promise settles once and never changes again',
        'Creating promises: new Promise((resolve, reject) => …), and a delay(ms) helper that wraps setTimeout',
        'Chaining: then returns a new promise, returning values vs returning promises, catch and finally',
        'async functions: always return a promise; a return value fulfils it and a throw rejects it',
        'await: pauses the async function, unwraps the value, and throws on rejection, so use try/catch',
        'Common mistakes: a missing await, a missing return in .then, and async callbacks inside forEach',
        'Top-level await in ES modules, and turning callback APIs into promises with util.promisify in Node',
      ],
      tasks: [
        {
          key: 'practice-promisify',
          kind: 'practice',
          title:
            'Rewrite a 3-level nested callback script (read config, load user, save report) with promises, then with async/await',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'An async function runs return 5. What does calling it give you?',
          options: ['5', 'undefined', 'A promise that fulfils with 5', 'A generator object'],
          answer: 2,
          why: 'An async function always returns a promise; its return value becomes the fulfilled value.',
        },
        {
          q: "items.forEach(async (x) => { await save(x); }); console.log('done'); When does done print?",
          options: [
            'Before the saves finish, because forEach does not wait for async callbacks',
            'After all the saves finish',
            'Never, because forEach throws',
            'After the first save only',
          ],
          answer: 0,
          why: 'forEach ignores the promises the callbacks return; use for...of with await, or Promise.all over map.',
        },
      ],
    },
    {
      key: 'async-javascript-fetch',
      title: 'Fetch, Promise combinators and cancellation',
      depth: 'standard',
      min: 40,
      sum: '`fetch` returns a promise for a Response; it rejects only on network failure, so check `response.ok` for HTTP errors such as 404 or 500. Run independent requests together with `Promise.all` (fails fast), `Promise.allSettled` (waits for all), `Promise.race` or `Promise.any`. Cancel slow or outdated requests with an `AbortController`, and retry temporary failures with backoff.',
      pts: [
        'fetch does not reject on 404 or 500; check response.ok or response.status.',
        'Promise.all rejects on the first failure; Promise.allSettled reports every result.',
        '`AbortSignal.timeout(5000)` cancels a request that takes longer than 5 seconds.',
        'Abort stale search requests so an older response cannot overwrite a newer one.',
      ],
      learn: [
        'fetch basics: a GET request, response.ok, response.status, await response.json() and headers',
        'Sending data: method POST, a Content-Type: application/json header and body: JSON.stringify(data)',
        'Errors: network failures reject, HTTP errors resolve, so throw your own error when !response.ok',
        'Combinators: Promise.all, allSettled, race and any, and which one fits which job',
        'Cancellation: AbortController, passing its signal to fetch, handling AbortError, AbortSignal.timeout(ms)',
        'Race conditions: abort or ignore outdated responses in search-as-you-type',
        'Retries: retry only idempotent requests, with exponential backoff and a maximum number of attempts',
        'Concurrency limits: process 100 URLs at most 5 at a time instead of all at once',
      ],
      tasks: [
        {
          key: 'build-search-box',
          kind: 'build',
          title:
            'Build a search-as-you-type box that debounces by 300 ms, aborts the previous fetch and shows loading, empty and error states',
          minutes: 50,
        },
        {
          key: 'practice-concurrency-limit',
          kind: 'practice',
          title:
            'Write mapWithLimit(items, limit, fn) that runs an async function over a list with at most N calls in flight',
          minutes: 40,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A fetch request gets an HTTP 404 response. What happens to the promise fetch returned?',
          options: [
            'It rejects with a 404 error',
            'It never settles',
            'It fulfils with null',
            'It fulfils, and response.ok is false',
          ],
          answer: 3,
          why: 'fetch rejects only when no response arrives; any HTTP status fulfils it, and ok is true only for 200 to 299.',
        },
        {
          q: 'You need the results of 5 requests even if some of them fail. Which method fits?',
          options: ['Promise.all', 'Promise.allSettled', 'Promise.race', 'Promise.any'],
          answer: 1,
          why: 'allSettled waits for every promise and reports each as fulfilled or rejected; all stops at the first rejection.',
        },
      ],
    },
  ],

  typescript: [
    {
      key: 'typescript',
      title: 'TypeScript basics: types, inference and tsconfig',
      min: 40,
      sum: 'TypeScript adds a compile-time type checker to JavaScript; the types are erased when the code runs. Annotate function parameters and public boundaries, and let **inference** handle the rest. Describe object shapes with `interface` or `type`, and turn on `strict` in tsconfig.json so null checks and implicit-any errors catch real bugs.',
      pts: [
        'Types do not exist at runtime: validate API and form data with code, not just a type.',
        'Prefer `unknown` to `any` for values you have not checked yet.',
        'Turn on strict mode from day one; adding it to a large codebase later is much harder.',
        'Optional properties (`name?: string`) may be undefined, so handle that case.',
      ],
      learn: [
        'Setup: npm i -D typescript, npx tsc --init, tsc --noEmit to type-check, and running .ts files with tsx',
        'Basic types: string, number, boolean, arrays (string[]), tuples, literal types, null and undefined',
        'Inference: annotate parameters and exported return types; let TypeScript infer local variables',
        'Object shapes: interface vs type alias, optional (?) and readonly properties, index signatures',
        'Functions: parameter and return types, optional and default parameters, void and never',
        'any vs unknown: any switches checking off; unknown must be narrowed before you use it',
        'tsconfig.json: strict, target, module, moduleResolution, noUncheckedIndexedAccess and include',
        'Reading errors: start from the last line of a long error, and hover in the editor to see inferred types',
      ],
      tasks: [
        {
          key: 'practice-convert-js',
          kind: 'practice',
          title:
            'Convert a 100-line JavaScript file to TypeScript with strict on, fixing every error without using any',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'What happens to TypeScript type annotations when the program runs?',
          options: [
            'They are checked at runtime',
            'They are erased; only plain JavaScript runs',
            'They slow down every function call',
            'They become runtime assertions',
          ],
          answer: 1,
          why: 'TypeScript checks types at compile time and emits JavaScript without them, so runtime data must be validated separately.',
        },
        {
          q: 'Why prefer unknown over any for the result of JSON.parse?',
          options: [
            'unknown is faster at runtime',
            'any is not allowed in strict mode',
            'unknown converts the value to a string',
            'unknown forces you to check the value before using it',
          ],
          answer: 3,
          why: 'With unknown the compiler blocks property access until you narrow the value; any silently allows everything.',
        },
      ],
    },
    {
      key: 'typescript-narrowing',
      title: 'Unions, narrowing and discriminated unions',
      min: 40,
      sum: 'A union type (`string | number`) says a value can be one of several types, and **narrowing** lets TypeScript work out which one inside a branch. Narrow with `typeof`, `instanceof`, `in`, equality checks and custom type guards. A **discriminated union** gives each variant a literal field such as `kind` or `status`, so a switch on it is fully type-safe, and a `never` check flags any case you forgot.',
      pts: [
        'Model states as a discriminated union instead of one object with many optional fields.',
        'Exhaustive switch: assign the value to a variable of type never in the default branch.',
        'A type guard `(x): x is User` is only as correct as the check inside it.',
      ],
      learn: [
        "Union and literal types: string | number, 'idle' | 'loading' | 'error', and why literals beat plain string",
        "typeof and truthiness narrowing, including the typeof null === 'object' trap",
        'instanceof and in narrowing for classes and object shapes',
        'Discriminated unions: a shared literal field (kind, status, type) and a switch on it',
        'Exhaustiveness: const unreachable: never = value in the default branch, so new variants fail to compile',
        'Custom type guards: function isUser(x: unknown): x is User, and assertion functions (asserts x is User)',
        'Intersection types: A & B to combine shapes, and when interface extends reads more clearly',
        'Avoiding as: type assertions skip checks; prefer narrowing or a runtime validation library such as zod',
      ],
      tasks: [
        {
          key: 'practice-request-state',
          kind: 'practice',
          title:
            'Type a fetch state as a discriminated union (idle, loading, success with data, error with message) and handle each case in a switch',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: "type Shape = { kind: 'circle'; r: number } | { kind: 'square'; side: number }. Inside if (s.kind === 'circle'), what is the type of s?",
          options: ["{ kind: 'circle'; r: number }", 'Shape', 'never', "{ kind: 'square'; side: number }"],
          answer: 0,
          why: "Checking the literal kind field narrows the union to the one variant whose kind is 'circle'.",
        },
        {
          q: 'What does value as User do?',
          options: [
            'Converts the value at runtime',
            'Validates the value against User',
            'Tells the compiler to treat it as User with no runtime check',
            'Creates a new User object',
          ],
          answer: 2,
          why: 'A type assertion only changes what the compiler believes; if the data is wrong, the bug appears later at runtime.',
        },
      ],
    },
    {
      key: 'typescript-generics',
      title: 'Generics, constraints and keyof',
      depth: 'standard',
      min: 40,
      sum: 'Generics are type parameters: `function first<T>(items: T[]): T | undefined` works for any array and still returns the right type. Constraints (`T extends { id: string }`) say what a type parameter must have, and `keyof` with indexed access types (`T[K]`) links keys to their values. Generic types are everywhere: `Array<T>`, `Promise<T>`, `Map<K, V>` and React’s `useState<T>`.',
      pts: [
        'A generic should relate input and output types; if it does not, you probably do not need one.',
        'Let TypeScript infer type arguments, and write them only when inference cannot.',
        '`K extends keyof T` makes `getProp(obj, key)` return the exact property type.',
      ],
      learn: [
        'Why generics: identity<T> and first<T>(items: T[]) keep types where any would lose them',
        'Type argument inference from the call, and explicit type arguments when inference fails',
        'Generic types and interfaces: ApiResponse<T>, Result<T, E> and Box<T>',
        'Constraints: T extends { id: string }, and default type parameters such as <T = string>',
        'keyof and indexed access: K extends keyof T with the return type T[K]',
        'Built-in generics: Array<T>, Promise<T>, Record<K, V>, Map<K, V> and ReturnType<typeof fn>',
        'Generic functions with callbacks and generic classes, such as a typed groupBy<T, K>',
      ],
      tasks: [
        {
          key: 'practice-typed-utilities',
          kind: 'practice',
          title:
            'Write typed groupBy, pluck(obj, key) and fetchJson<T>(url) helpers, and confirm the inferred types by hovering',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'function getProp<T, K extends keyof T>(o: T, k: K) { return o[k]; } What is the inferred return type?',
          options: ['any', 'T[K]', 'keyof T', 'unknown'],
          answer: 1,
          why: "Indexing a T with a key K gives the indexed access type T[K], so getProp(user, 'age') returns number.",
        },
        {
          q: 'A function is declared as <T extends { length: number }>(x: T). What can you pass to it?',
          options: [
            'Only arrays',
            'Only strings',
            'Any value with a numeric length, such as a string or an array',
            'Only numbers',
          ],
          answer: 2,
          why: 'The constraint requires a length property of type number; strings, arrays and custom objects with length all qualify.',
        },
      ],
    },
    {
      key: 'typescript-advanced-types',
      title: 'Utility, mapped and conditional types',
      depth: 'optional',
      min: 35,
      sum: 'Utility types derive new types from existing ones instead of copying them: `Partial`, `Required`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType` and `Awaited`. They are built from **mapped types** (`{ [K in keyof T]: … }`) and **conditional types** (`T extends U ? X : Y`) with `infer`. Template literal types build string patterns such as event names, and `satisfies` checks a value against a type without widening it.',
      pts: [
        'Derive types from one source of truth instead of duplicating shapes.',
        "`Omit<User, 'password'>` is the type of a user object sent to the client.",
        '`satisfies` checks a value against a type but keeps the narrower inferred type.',
        'Keep type-level code readable; a clear simple type beats a clever one.',
      ],
      learn: [
        'Everyday utility types: Partial, Required, Readonly, Pick, Omit, Record and NonNullable',
        'Function helpers: ReturnType, Parameters, and Awaited to unwrap a promise’s result',
        'Types from values: keyof typeof CONFIG for a union of keys, and typeof for a value’s type',
        'as const: freeze literals into readonly tuples, so ROLES[number] becomes a union of strings',
        'Mapped types: { [K in keyof T]?: T[K] }, the readonly and ? modifiers, and key remapping with as',
        'Conditional types: T extends U ? X : Y, infer to extract a type, and distribution over unions',
        'Template literal types: `on${Capitalize<Name>}` to type event handler names',
        'satisfies: const config = { … } satisfies Config keeps literal types while checking the shape',
      ],
      tasks: [
        {
          key: 'practice-derive-types',
          kind: 'practice',
          title:
            'Define one User type and derive CreateUserInput, PublicUser, UserPatch and a role union from it using utility types only',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'type U = { id: number; name: string; email: string }. Which type has only id and name?',
          options: ["Omit<U, 'id' | 'name'>", 'Partial<U>', "Pick<U, 'id' | 'name'>", "Record<'id' | 'name', U>"],
          answer: 2,
          why: 'Pick keeps only the listed keys; Omit would remove them and leave email.',
        },
        {
          q: 'What does Awaited<Promise<string[]>> resolve to?',
          options: ['Promise<string[]>', 'string[]', 'string', 'unknown'],
          answer: 1,
          why: 'Awaited unwraps the promise (recursively) to the type that await would produce, here string[].',
        },
      ],
    },
  ],
};
