---
title: CSS Units
description: When to use what
date_label: 31 December 2026
---

1. ### Use `em` for internal component spacing:
   `em` scales based on the font size of the element itself. Use it for button padding or icon margins so that if you make a "Large Button" by increasing its font-size, the padding automatically scales up proportionally.

2. ### Use `px` for borders, shadows, and hairlines:
   Things like a 1px border or a subtle box-shadow shouldn't get thick and clunky just because a user increased their font size. Keep these fixed.

3. ### Use `rem` for font sizes and global page spacing:
   `rem` scales based on the user's browser's root font size (usually 16px). Using `rem` ensures the site respects the accessibility settings of users who zoom in or set larger default text sizes.

<details markdown="1">
<summary>Global page spacing</summary>

Refers to the structural whitespace that stays consistent across the entire site regardless of local font sizes.

Using `rem` for this ensures the whole layout scales proportionately together even if a user changes their browser's default font size.

- **Space between major page sections**: Pushing a "Testimonials" section away from a "Pricing" section so the page doesn't feel cramped. 

  ```css
  section {
    margin-bottom: 4rem;
  }
  ```

- **Page wrapper padding**: Keeping your website's content from touching the left and right edges of a mobile screen.

  ```css
  .page-container {
    padding-inline: 1.5rem; 
  }
  ```

- **[Grid gaps](https://www.w3schools.com/css/css_grid_gap.asp){: style="text-decoration: underline;"}** for page layouts: Controlling the space between major columns, like a main article and a sidebar.

  ```css
  .main-layout {
    display: grid;
    grid-template-columns: 3fr 1fr;
    gap: 2rem; /* gap between main content and sidebar */
  }
  ```

- **Header and footer breathing room**: Giving the top navigation bar or bottom footer consistent height and padding across every page.

  ```css
  header {
    padding-block: 1.25rem; /* 20px top and bottom padding */
  }
  ```

</details>
