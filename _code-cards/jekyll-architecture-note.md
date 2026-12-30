---
title: "How Jekyll Assembles Pages"
description: "Separating data, layouts, reusable UI components, and Liquid assembly."
date_label: "30 December 2026"
---

Jekyll separates what your content is from how it looks, then uses Liquid to stitch them together into static HTML pages.

1. Data (Content) → Collections (`.md` / `.html`)

• Where it lives: Underscore folders like `_food-recipes/`, `_food-cards/`, `_code-cards/`.
• What it holds: Raw content and structured YAML front matter (`title`, `overline`, `image`, `description`). It knows nothing about card styling or grid layouts.

2. Presentation (Page Shell) → `_layouts/` (`.html`)

• Where it lives: `_layouts/default.html`, `_layouts/food-recipe.html`, `_layouts/code-recipe.html`.
• What it holds: The outer page wrapper (`<head>`, `<header>`, `<nav>`, `<footer>`) and a {% raw %}`{{ content }}`{% endraw %} placeholder where page content gets injected.

3. Presentation (UI Components) → `_includes/` (`.html`)

• Where it lives: `_includes/food-card.html`, `_includes/food-recipe-card.html`, `_includes/code-card.html`.
• What it holds: Small, reusable HTML building blocks (like a single card).
• How it reads data: Prefix variables with `include.` (e.g., {% raw %}`{{ include.food_recipe_card.title }}`{% endraw %}) so the component stays decoupled from any specific loop.

4. Assembly (Orchestration) → Listing Pages (`index.html`, `code.html`)

• Where it lives: Top-level pages that bring data and UI templates together using Liquid:
	1. Fetch & Sort (Invisible): {% raw %}`{% assign food_recipes = site['food-recipes'] | sort: 'title' %}`{% endraw %} grabs a collection from `site` and organizes it in memory.
	2. Loop & Stamp (Builds HTML): {% raw %}`{% for item in collection %}`{% endraw %} steps through each item and feeds it into an `_includes` template ({% raw %}`{% include food-recipe-card.html food_recipe_card=item %}`{% endraw %}).

Quick Rules of Thumb

• Avoid inline HTML in loops: Extract repeated multi-line HTML into `_includes/` so listing pages stay readable and DRY.
• Use underscores in Liquid variables: Write `food_recipe_card`, not `food-recipe-card` (Liquid reads hyphens as minus signs).
• Don't put Liquid tags inside HTML comments: Liquid still parses {% raw %}`{% ... %}`{% endraw %} inside `<!-- ... -->` and will throw a syntax error if incomplete.
