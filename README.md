# Solar Background

A reusable animated solar-system background component that works in vanilla JS, React, Next.js, and any framework supporting Web Components.

## Install

```bash
npm install solar-background
```

## Usage

### Vanilla JS

```js
import 'solar-background'

const background = document.createElement('solar-background')
document.body.appendChild(background)
```

### CDN

Include the UMD bundle directly from a CDN and use the custom element or global API:

```html
<script src="https://unpkg.com/solar-background@0.1.0/dist/solar-background.umd.js"></script>
<script>
  const background = document.createElement('solar-background')
  document.body.appendChild(background)

  // or programmatic API from the global UMD export
  // SolarBackground.createSolarBackground(document.body)
</script>
```

You can also use jsDelivr:

```html
<script src="https://cdn.jsdelivr.net/npm/solar-background@0.1.0/dist/solar-background.umd.js"></script>
```

### React / Next.js

```jsx
import 'solar-background'

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <solar-background />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Your page content */}
      </div>
    </div>
  )
}
```

### Programmatic use

```js
import { createSolarBackground, destroySolarBackground } from 'solar-background'

const root = createSolarBackground(document.body)
// later
destroySolarBackground(root)
```

## Customizing cards and styles

You can override the visual style of the pattern cards in three ways:

- CSS variables (recommended): set variables on the page root or on the element itself. Example:

```css
solar-background {
  --solar-card-bg: transparent; /* make cards transparent */
  --pattern-pair-bottom: 4.5rem; /* space from bottom */
  --pattern-subtitle-bottom: 1rem;
}
```

- Options when creating programmatically: pass an options object to `createSolarBackground()`:

```js
createSolarBackground(document.body, { transparentCards: true, patternPairBottom: '4.5rem' })
```

- Direct DOM editing: after the background is created you can modify card nodes directly. Example:

```js
const root = createSolarBackground(document.body)
// modify the next card title when it appears
setTimeout(() => {
  const card = root.querySelector('.zodiac-sign')
  if (card) card.querySelector('.pattern-title').textContent = 'Custom Title'
}, 1000)
```

These methods let users fully control card backgrounds, spacing, sizes and text so the component can blend into any app design.

## Build

```bash
npm run build
```

## Notes

- The package defines a custom element `<solar-background>`.
- Place it inside a `position: relative` container to make it act as a full background.
- For smooth scrolling libraries such as Lenis or Locomotive Scroll, mount the background inside the same scroll container or its wrapper so it stays aligned with your page.
- The background is non-interactive by design (`pointer-events: none`), so it will not interfere with GSAP, Framer Motion, or other animation frameworks that animate your content.
