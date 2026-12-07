---
# ── GUIDE TEMPLATE (evergreen, regularly updated) ───────────────────
# Save the finished file to:  src/content/guides/<your-slug>.md
# The filename (without .md) becomes the URL: my-guide.md -> /writing/guides/my-guide/
# Lines starting with # are comments — delete or keep, they're ignored.
#
# Guides are living pages. EVERY time you revise one:
#   1. set updatedDate to today (the build fails without it), and
#   2. optionally add a line at the TOP of changelog saying what changed.
title: "Guide title"
description: "One-line summary (shown on cards and link previews)."
pubDate: 2026-01-01              # first published, YYYY-MM-DD — leave this alone later
updatedDate: 2026-01-01          # REQUIRED — bump on every revision
tags: ["tag1", "tag2"]
# cover: "/images/guides/<slug>/cover.jpg"   # optional hero image
# coverAlt: "Describe the cover image"        # optional, for screen readers
changelog:                       # optional, newest first
  - date: 2026-01-01
    note: "First published."
draft: false                     # true = hidden from the live site
---

Write the guide here in normal Markdown. Use `##` headings for sections so
readers can jump around, and keep it skimmable — people come back to guides.
