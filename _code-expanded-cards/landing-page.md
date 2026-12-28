---
overline: "Tutorial"
title: "Landing Page"
description: "Create a responsive landing page referencing a provided image."
date_label: "30 October 2026"
---

<div class="ext-links">
    <a
        href="https://bynlin.github.io/odin-landing-page"
        target="_blank"
        rel="noopener noreferrer"
        class="btn light"
    >View</a>
    <a
        href="https://github.com/bynlin/odin-landing-page"
        target="_blank"
        rel="noopener noreferrer"
        class="txt-link"
    >Github Repo</a>
</div>

<hr>

<details markdown="1">
<summary><h3>I) Study and Structure HTML</h3></summary>
1. Study the layout and design to identify, organise and structure contents:
    1. Major page landmarks like:
        - `<header>` (logo, site title, search bar), `<nav>`, `<main>`, `<aside>`, `<footer>`
    2. Sectioning and grouping content like `<article>`, `<section>`, `<div>`
    3. Heading and content hierarchy like
        - `<h1>` (one per page)
        - `<h2>` to `<h6>` (nested subheadings in strict descending order without skipping levels)
        - Block-level content like `<p>`, `<ul>`, `<ol>`, `<dl>`, `<blockquote>`, `<table>`, `<figures>`, `<form>`;
        - In-line/phrasing content like `<a>`, `<strong>`, `<em>`, `<code>`, `<span>`, `<img>`
2. Add elements to HTML hierarchically, starting from container sections to subsections then to inline content.
3. **Tip:** When studying the design, note which values repeat. If the same gap or radius show up many times, it earns a variable. If something appears once, hardcode it and skip the variable. This keeps `:root` from getting bloated.
</details>

<details markdown="1">
<summary><h3>II) Set up CSS</h3></summary>
1. Set up CSS resets.
2. Set up base styles on body.
3. Set up image defaults.
4. Set up variables (Typography, Shape and Depth, Layout, Motion, Layering, Semantic color roles).
</details>

<details markdown="1">
<summary><h3>III) Page Layout</h3></summary>
1. Use 'layout constraints' method to size and position sections.
2. Use 2 layout containers:

```
.container {
    max-width: 64rem;
    margin-inline: auto; 
    padding-inline: 1rem;
}
```
```
.container-narrow {
    margin-block: 5rem; 
    padding-block: 3rem
}
```
3. It only hit home for me at this point that `.container.bubble` means the element will take in declarations from both `.container` and `.bubble` and if I add declarations to `.container.bubble`, the element will take them in too!

</details>

<details markdown="1">
<summary><h3>IV) Decipher Wrapping</h3></summary>
1. Sort through the wrapping.
2. 1st wrapper: Full-width background color wrapper.
3. 2nd wrapper: Centered Layout Container.
4. 3rd wrapper: Flex Parent Component.
5. Individual children wrapper.
</details>

<details markdown="1">
<summary><h3>V) Decipher Targetting</h3></summary>
1. Deciphering how I should add classes & write selectors to target the elements:
2. There are a lot of times I was writing declarations correctly, e.g. applying styles or flex properties, but it wasn't reflecting. So I thought I was writing them wrong. But then I realise I was targeting wrongly instead, like, img nested deeply in .card should be `.card img` but I tried stuff like, `.card.img` or `.book.img`, etc.
</details>

<details markdown="1">
<summary><h3>VI) Make Responsive</h3></summary>
1. Deciphering how I should write so that the landing page flexes:
2. I have the most difficulty with flexing images.
3. Problem: telling an image to flex so that it does not overspill its container and so that it fill its container as the container flexes accordingly to viewport changes. max-width min-width width height height-auto.
</details>

<details markdown="1">
<summary><h3>VII) Optimize</h3></summary>
1. Reviewing and refining user experience like making 'go to section' scroll instead of smack
</details>
