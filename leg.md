# Claude Implementation Prompt — Curved Architecture Gallery Section

You are building a high-end architecture/interior design website section.

Create a responsive React/Next.js + Tailwind component that recreates this style:

## Component Name

`CurvedImageGallerySection`

## Visual Style

A luxury editorial architecture portfolio section with:

- White background
- Centered headline text above the gallery
- A wide horizontal gallery strip across the middle
- Gallery clipped/masked with a smooth curved arc on the top and bottom
- Tall vertical image panels separated by thin white dividers
- Premium minimalist typography
- Centered paragraph text below the gallery
- Clean, calm, architectural/luxury feeling

## Layout Description

The section should look like this:

1. Top centered headline:
   “The dwellings of tomorrow, envisioned today. Built to belong.”

2. Middle gallery:

   - Full-width or near-full-width image strip
   - Around 520px–620px tall on desktop
   - The top and bottom edges of the image strip are curved, like a soft wave/arc
   - Use 4 or 5 image panels
   - Panels have different widths:
     - Left: modern glass living room
     - Middle-left: minimalist concrete staircase
     - Middle-right: glass room facing nature
     - Right: waterfall / stone texture
   - Images should use `object-cover`
   - Add thin white gaps/dividers between images

3. Bottom centered copy:
   “We design private residences and commercial spaces from a blank canvas. With intention, we shape places that inspire, endure, and elevate.”

## Important Implementation Notes

Use CSS to create the curved mask.

Preferred approach:

- Wrap the image row in a `relative overflow-hidden` container.
- Add two large white curved overlay shapes:
  - One absolute white shape at the top
  - One absolute white shape at the bottom
- These overlays should create the illusion that the image gallery is clipped by smooth curves.
- Use `border-radius: 0 0 50% 50%` or SVG/clip-path if needed.
- Do not make the gallery look like a normal rectangle.

Alternative approach:

- Use an SVG mask or CSS `clip-path` to curve the top and bottom edges.

## Tailwind/React Requirements

- Use a reusable array of image objects.
- Use semantic markup.
- Use responsive design.
- On mobile, the gallery can become a horizontal scroll strip or stacked image cards.
- Keep the desktop version closest to the reference.
- Use placeholder image URLs if no assets are provided.
- Do not use heavy animation.
- Do not add buttons unless necessary.
- Do not over-design it with shadows, gradients, or borders.

## Suggested Structure

```tsx
<section className="bg-white py-16 overflow-hidden">
  <div className="text-center max-w-3xl mx-auto px-6">
    <h2>...</h2>
  </div>

  <div className="relative mt-10 h-[560px] overflow-hidden">
    {/* curved white overlay top */}
    {/* image panels row */}
    {/* curved white overlay bottom */}
  </div>

  <div className="text-center max-w-3xl mx-auto px-6 mt-10">
    <p>...</p>
  </div>
</section>
```

## Image Panel Behavior

Desktop:

- Use CSS grid or flex.
- Example panel widths:
  - `1.1fr`
  - `1.6fr`
  - `1.5fr`
  - `1fr`
- Height should be consistent.
- Every image fills its panel.

Mobile:

- Use horizontal scroll with tall cards, or stack the images vertically.
- Keep the curved effect only on tablet/desktop if mobile becomes difficult.

## Final Output Needed

Please provide:

1. A complete React/Next.js component.
2. Tailwind classes included directly.
3. A short explanation of how the curved top/bottom mask works.
4. Optional: a version using CSS module if Tailwind alone is not enough.

## Design Keywords

Curved image gallery, arched image carousel, wave mask gallery, editorial architecture collage, luxury portfolio section, minimalist interior design website.
