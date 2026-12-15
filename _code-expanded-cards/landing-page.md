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

### Part 1

1. Study layout design to identify, in order, sections first, then sub-sections, then contents.
2. Hierarchically add elements to HTML, starting from container sections down to subsections and inline content.
3. Set up CSS resets.
4. Set up base styles on body.
5. Set up image defaults.
6. Set up Variables (Typography, Shape and Depth, Layout, Motion, Layering, Semantic color roles).
7. Tip for step 1: When studying the design, note which values repeat. If the same gap or radius show up many times, it earns a variable. If something appears once, hardcode it and skip the variable. This keeps `.root` from getting bloated.

### Part 2

1. Use 'layout constraints' method to size and position sections.
2. Use 2 layout containers: `.container {max-width: 64rem; margin-inline: auto; padding-inline: 1rem;}` `.container-narrow {margin-block: 5rem; padding-block: 3rem}`
3. It only hit home for me at this point that `.container.bubble` means the element will take in declarations from both `.container` and `.bubble` and if I add declarations to `.container.bubble`, the element will take them in too.

### Part 3

1. Sort through the wrapping.
2. 1st wrapper: Full-width background color wrapper.
3. 2nd wrapper: Centered Layout Container.
4. 3rd wrapper: Flec Parent Component.
5. Individual children wrapper.

### Part 4

1. Deciphering how I should add classes & write selectors to target the elements:
2. There are a lot of times I was writing declarations correctly, e.g. applying styles or flex properties, but it wasn't reflecting. So I thought I was writing them wrong. But then I realise I was targeting wrongly instead, like, img nested deeply in .card should be `.card img` but I tried stuff like, `.card.img` or `.book.img`, etc.

### Part 5

1. Deciphering how I should write so that the landing page flexes:
2. I have the most difficulty with flexing images.
3. -Problem: telling an image to flex so that it does not overspill its container and so that it fill its container as the container flexes accordingly to viewport changes. max-width min-width width height height-auto.

### Part 6

1. Reviewing and refining user experience like making 'go to section' scroll instead of smack
