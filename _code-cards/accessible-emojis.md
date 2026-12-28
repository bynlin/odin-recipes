---
title: "Accessible Emojis"
description: "Prevent screen readers from reading out repetitive emoji descriptions."
date_label: "29 December 2026"
---

When pairing an emoji with a text label, wrap the emoji in `<span aria-hidden="true">` so screen readers skip its Unicode name and only read the text:

```html
<p class="overline"><span aria-hidden="true">📝</span> Exercise</p> 
```

* **With text label:** Use `aria-hidden="true"` so a screen reader announces *"Exercise"* instead of *"Memo Exercise"*.
* **Standalone (no text label):** Use `role="img"` and `aria-label="Exercise"` instead so screen readers still announce its meaning.