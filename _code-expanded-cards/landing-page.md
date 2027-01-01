---
title: "Landing Page"
description: "Create a responsive landing page referencing a provided image."
created_at: 2026-10-30
updated_at: 2027-01-01
---

[View](https://bynlin.github.io/odin-landing-page){: .btn .light}
[Github Repo](https://github.com/bynlin/odin-landing-page){: .txt-link}
{: .ext-links}

---
{: .dotted}

<details markdown="1">
<summary>I) Study and Structure HTML</summary>

1. **Audit the layout** to map out semantic HTML before writing CSS:
    * **Landmarks:** `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`
    * **Sectioning:** `<article>`, `<section>`, `<div>`
    * **Headings:** One `<h1>` per page; `<h2>`–`<h6>` in strict descending order without skipping levels.
    * **Content:** Block (`<p>`, `<ul>`, `<ol>`, `<dl>`, `<blockquote>`, `<table>`, `<figure>`, `<form>`) vs. inline (`<a>`, `<strong>`, `<em>`, `<code>`, `<span>`, `<img>`).
2. **Build top-down:** Add outer container sections first, then subsections, then inline content.
3. **Spot repeating values:** If a gap, radius, or color repeats across sections, make it a CSS variable in `:root`. If it appears once, hardcode it to avoid bloating `:root`.
</details>

<details markdown="1">
<summary>II) Set Up CSS</summary>

1. **Resets:** `box-sizing: border-box;` and zero out default margins/paddings.
2. **Base defaults:** Set `font-family`, `font-size`, `line-height`, and default colors on `body`.
3. **Media defaults:** Make images responsive by default (`max-width: 100%; height: auto; display: block;`).
4. **Variables:** Define tokens in `:root` (Typography, Shape/Radius, Layout, Motion, Layering, Semantic colors).

[CSS Resets by Josh W Comeau](https://www.joshwcomeau.com/css/custom-css-reset/){: style="text-decoration: underline;"}
[CSS Resets by CSS Tricks](https://css-tricks.com/notes-on-josh-comeaus-custom-css-reset/){: style="text-decoration: underline;"}

</details>

<details markdown="1">
<summary>III) Page Layout & Containers</summary>

1. Use reusable layout constraint classes to size and center sections consistently:

   ```css
   .container {
       max-width: 64rem;
       margin-inline: auto; 
       padding-inline: 1rem;
   }

   .container-narrow {
       margin-block: 5rem; 
       padding-block: 3rem;
   }
   ```

2. **Chained classes (`.container.bubble`):** Writing selectors without a space targets an element that has **both** classes (`class="container bubble"`). **It inherits styles from `.container`, `.bubble`, and any rules specific to `.container.bubble`**.
</details>

<details markdown="1">
<summary>IV) Wrapper Hierarchy</summary>

Structure full-bleed sections from outside in using four distinct layers:
1. **Background wrapper:** Full-width (`100%`) container for background colors or images.
2. **Layout container (`.container`):** Constrains `max-width` and centers content horizontally (`margin-inline: auto`).
3. **Flex/Grid parent:** Controls alignment and `gap` between items.
4. **Child items:** Individual cards, text blocks, or media elements.
</details>

<details markdown="1">
<summary>V) Targeting Elements</summary>

When valid CSS declarations don't show up, check the selector's space:
* **Descendant selector (`.card img` — with a space):** Targets an `<img>` nested anywhere *inside* `.card`.
* **Chained selector (`.card.img` — no space):** Targets a single element that has *both* `.card` and `.img` classes (which won't match a nested `<img>`).
</details>

<details markdown="1">
<summary>VI) Responsive Images</summary>

* **Prevent overflow while keeping aspect ratio:**
  ```css
  img {
      max-width: 100%;
      height: auto;
      display: block; /* removes baseline gap */
  }
  ```
* **Fill a fixed-size container without stretching:** Set `width: 100%; height: 100%; object-fit: cover;` on the `<img>` inside a sized parent.
</details>

<details markdown="1">
<summary>VII) UX Polish</summary>

* **Smooth anchor scrolling:** Add `scroll-behavior: smooth;` on `html` so in-page links glide smoothly instead of jumping abruptly.
* **Sticky header offset:** Add `scroll-margin-top` to target sections so sticky headers don't cover the section heading after scrolling.
</details>