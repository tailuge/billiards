# HTML and CSS simplification plan

Scope: `dist/index.html` and the CSS files that it loads. No visual change on `index.html`. No behaviour change, no JavaScript change, no SEO change. `embed.html` may change in the score text size (item 7). `dist/*.html` and `dist/css/*.css` are tracked source files, not build output.

## Checks done before making this plan

- `dist/index.html` loads CSS in this order: `fonts.css`, `index.css`, `aiminputs.css`, `powerinput.css`, `notification.css`, `tray.css`, `chat.css`, `lobby.css`, `menu.css`, `wood.css`.
- `dist/embed.html` loads only `index.css`. `dist/2p.html` loads `index.css` and has iframes to `index.html`. No other page loads `tray.css`, `menu.css`, `notification.css` or `lobby.css`.
- A CSS rule can affect another page if that page loads the same file. Rules in files loaded only by `index.html` cannot affect `embed.html` or `2p.html`.
- All IDs, classes and data attributes that scripts use stay the same. Do not rename anything.

## Step 1: safe changes, low risk

1. **`dist/index.html`**: remove the single-child `<div>` inside `#botDebugOverlay header` that wraps `#botDebugClear`.
   - The header is already a flex row with centered items and space between.
   - `gap: 8px` on that `<div>` does nothing with one child.
   - `Logger` in `src/network/bot/logger.ts` finds the button by ID only. Tests also use the ID only (`test/network/bot/logger.spec.ts`).
   - Then delete the now unused `#botDebugOverlay header div` rule in `dist/css/index.css`.
   - Check: open bot debug overlay, compare expanded and compact views.

2. **`dist/css/menu.css`**: delete `.menuButton:active { transform: scale(0.97); }`.
   - `dist/css/index.css` already has `.toggleButton:active, .menuButton:active` with the same declaration.
   - `index.html` loads `index.css` before `menu.css`. No page loads `menu.css` alone.
   - Check: press the menu button and a menu item; they must still shrink slightly.

3. **`dist/css/menu.css`**: delete `.menuItems .menuButton[hidden] { display: none; }`.
   - `.menuButton[hidden] { display: none; }` already covers it. No other rule sets `display` on `.menuItems .menuButton`.
   - Check: the menu stays closed on load, and hidden items do not show.

4. **`dist/css/index.css`**: in `#botDebugOverlay header`, remove the no-op resets `margin-bottom: 0`, `padding-bottom: 0` and `border-bottom: none`.
   - No other rule sets these properties on that header. The browser defaults are already zero or none.
   - Do this together with item 1.

5. **`dist/css/notification.css`**: merge the identical custom properties of `#notification.is-winner` and `#notification.is-loser` into one selector list.
   - Shared properties: `--notification-border-clr`, `--notification-text-clr-main`, `--notification-text-clr-sub`, `--notification-score-bg`, `--notification-score-border`, `--notification-score-label-clr`, `--notification-score-value-clr`.
   - Keep only the gradient and background values per state.
   - Check: win and lose notification banners keep the same colours.

6. **`dist/css/notification.css`**: remove unused custom properties from `:root`: `--notification-size-s`, `--notification-size-xl`, `--notification-radius-l`, `--notification-radius-full`, `--notification-shadow-glow`, `--notification-dur-main`, `--notification-bg`, and `--notification-space-5`, `-8`, `-10`, `-12`.
   - Search finds no reader for them in CSS, HTML or scripts.
   - Also remove `--notification-bg` assignments inside `#notification.is-winner` and `#notification.is-loser`; they are never read.
   - `--notification-bg-gradient` stays.

7. **`dist/css/index.css`**: delete the duplicate `.p1Score, .p2Score, .hudMiddle` block.
   - `tray.css` loads after `index.css` on `index.html` and repeats every declaration, with `font-size: inherit` instead of `12px`.
   - `embed.html` loads only `index.css`. Its score text will change from 12px to the inherited size. This is accepted; `embed.html` is not important.
   - Keep the `tray.css` rule. Do not delete that one.
   - Check: score size and layout on `index.html`.

## Step 2: optional changes, need a visual check

8. **`dist/css/index.css`**: simplify `.about-panel .help-row`.
   - Every `.help-row` in the project is inside `.input-grid`, where `.about-panel .input-grid .help-row { display: contents; }` wins.
   - With `display: contents`, `display: flex`, `align-items`, `justify-content`, `gap` and `margin-bottom` on `.help-row` do nothing.
   - Keep `font-size` and `color`, because they inherit to the children.
   - Risk: a future `.help-row` placed outside `.input-grid` would lose its row layout.
   - Check: every line in the Controls grid keeps the same spacing and alignment.

9. **`dist/css/lobby.css` and `dist/css/index.css`**: share the glass glint styles.
   - `.challenge-pill::after` repeats the same block as `.about-close::after, .mode-nav a::after`.
   - Group the shared base declarations once. Keep the `animation` differences per selector: the challenge pill plays on load, the about controls play on hover only, and reduced-motion rules stay.
   - Check: challenge glint still plays, and close/mode buttons glint only on hover.

## Step 3: do not change

- **`.hudMiddle` rule**: keep it. `src/view/hud.ts` creates the element with `className = "hudMiddle"` at runtime.
- **`.analysis-toolbar` and `.analysis-toolbar button.secondary`**: keep them. The markup is generated by `src/view/analysisrender.ts`. The container is hidden on purpose. Removing the button styling gives no visible gain and can break if the toolbar is shown later.
- **`.about-more`, `.about-panel`, `.about-scroll` wrappers**: keep. Each one has a layout or scroll role.
- **`.chatarea`, `.chatoutput`, `.aimingArea`, `.ballContainerWrapper`, `.menuItems`, `.challenge-row` wrappers**: keep. Scripts use them or CSS needs them for layout.
- **Inline `@font-face` in `<head>`**: keep. Moving it to `fonts.css` delays font discovery.
- **Vendor slider pseudo-elements** (`::-webkit-slider-*` and `::-moz-range-*`): keep separate. They cannot share one selector.
- **Meta tags, Open Graph, Twitter tags and JSON-LD**: keep. They are SEO content.
- **Media queries, transitions, hover and focus states**: keep unless an item above explicitly says to change them.

## Verification before committing

1. Make edits only in `dist/index.html` and the named CSS files.
2. Run `yarn lint`, `yarn lint:css`, `yarn lint:html` and `yarn prettify`.
3. Check manually:
   - Menu open and close, button press state.
   - Bot debug overlay expanded and compact.
   - Win and lose notifications.
   - Controls grid in the Help/About panel.
   - Challenge glint on load and about button glint on hover.
   - Score size and layout on `index.html`.
4. If any check fails, revert the related step with git. The steps are independent, so they can be reverted one by one.
