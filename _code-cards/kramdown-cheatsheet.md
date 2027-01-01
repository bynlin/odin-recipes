---
title: "Kramdown Cheatsheet"
description: "Markdown and Kramdown shortcuts for styling text in Jekyll"
date_label: "1 January 2027"
---

1. **Headings:** Start a line with `###` for `<h3>` (or `##` for `<h2>`).
2. **Bold & Italics:** Wrap text in `**` to **bold**, or `*` for *italics*.
3. **Inline code:** Wrap short snippets in single backticks `` ` `` so code renders inline.
4. **Code blocks:** Wrap multi-line code in triple backticks ```` ``` ```` (add a language like ```` ```css ```` for syntax tokens) so it appears in a scrollable box.
5. **Collapsible sections:** Use `<details markdown="1">` and `<summary>` so Kramdown still parses Markdown inside collapsible HTML blocks.
6. **Horizontal dividers:** Put `---` on its own blank line to create an `<hr>`, or add `{: .dotted}` on the next line for a dotted divider.
7. **Links & inline attributes (IALs):** Wrap link text in `[brackets]` and the URL in `(parentheses)`, then attach `{: ... }` immediately after with **no space** to add styles, classes, or attributes:
   - Underline a link: `[link text](https://example.com){: style="text-decoration: underline;"}`
   - Reuse a CSS class: `[link text](https://example.com){: .txt-link}`
   - Open in new tab: `[link text](https://example.com){: target="_blank"}`
8. **Block attributes:** Put `{: .your-class}` or `{: #custom-id}` on the line *immediately after* a paragraph, heading, or list to style the whole block.
9. **Hard line breaks:** End a line with two spaces or `\\` to force a `<br>` without starting a new paragraph.
10. **Footnotes:** Add `[^1]` in your text and define `[^1]: Your note` at the bottom—Kramdown numbers and links them automatically.
11. **Reference:** Here is a list of [all available structural elements that can be used in a kramdown text](https://kramdown.gettalong.org/quickref.html){: style="text-decoration: underline;"}.
