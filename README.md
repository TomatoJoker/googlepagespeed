<a href="https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing?utm_source=lighthouse&utm_medium=lr#avoid-forced-synchronous-layouts">Optimize reflow page</a>
<br/>
<a href="https://web.dev/articles/optimize-long-tasks?utm_source=devtools&utm_campaign=stable">Optimize long tasks</a>

## Accessibility

- Use semantic Html
- for `<button>...</button>` and `<a>...</a>`, `<frame/>` use data-label, if you haven't text or img with alt into this tags 
- burger-menu: use aria-expanded, aria-control="${id}" for button and id for menu

## Painting
### FCP (First Contentful Paint)

- for img use width and height attrs
- for font: you need test all including font, it can be local with preconnect, google font with html instead css
- large css slice on partials for page and use critical css, after that slice on media
- you need neglect reflow if it possibly
- optimization long task in js, use setTimeout or yielding API

### LCP (Large Contentful Paint)
- use img width src-set and picture tag