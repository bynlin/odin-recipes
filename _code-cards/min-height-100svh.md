---
overline: "Notes"
title: "min-height: 100svh;"
date_label: "28 October 2026"
---

1. What happens when we set `min-height: 100svh;` on `body`?

2. `min-height` sets the minimum height of an element. No matter what else happens, this `body` cannot shrink smaller than the `min-height` set. We're telling the browser: "Even if `body` is empty or that `height` is set to 50px, this `body` must be at least 100svh tall."

3. Common use cases:

    1. **Sticky footers:** Even on a nearly empty page, your footer gets pushed down to the absolute bottom of the screen.

    2. **Full-screen Hero Sections:** Ideal for landing page hero sections or splash pages that fill the screen completely, like a billboard image. On mobile, where the phone screen is too narrow and the text or content gets too long, the section can stretch downward to fit all the words.

    3. **Centered Authentication Pages:** Commonly used for login, sign-up and password-reset screens that typically feature a single, isolated form card centered horizontally and vertically on the screen. Set `min-height: 100svh;` paired with `display: grid; place-items: center;` on the `body` to center the card in the visible window. If the user rotates their phone horizontally and the form overflows, `min-height` safely lets the page grow and become scrollable.
