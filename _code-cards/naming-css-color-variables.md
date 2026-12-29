---
title: "Naming CSS Color Variables"
description: "Separate what a color looks like from where it is used."
date_label: "30 December 2026"
---

Use a two-tier token system in `:root`:

1. **Tier 1 — Palette Tokens (Primitives/What the color is):**
   Name variables after their actual visual hue and lightness scale (`100` = lightest, `500` = base, `900` = darkest). Never use `primary` or `secondary` here.

   ```css
   --cream-200: #f9f1e2;
   --brown-500: #a98572;
   --blue-500: cornflowerblue;
   ```

2. **Tier 2 — Semantic Tokens (Role/Where it is used):**
   Point role-based names to your palette tokens (`--bg-card`, `--text-main`, `--accent-blue`).

   ```css
   --bg-card: var(--cream-200);
   --text-main: var(--brown-500);
   ```

* **Rule of thumb:** Only reference Tier 2 semantic variables in component CSS. If you change a brand color later, you only update one line in `:root`.
