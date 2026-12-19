---
name: pr-description
description: Guidelines for writing PR description. Covers required content, formatting, and examples. Use when the user asks to summarize changes for a PR or create a PR description.
---

When writing a PR description:

1. Run `git diff main...HEAD` to see all changes on this branch
2. Write the description to a file named `pr-description.md` in the repository root (or `docs/` if root is not writable), so the user can copy and paste it directly. Always output the full content of this markdown file at the end of your response.
3. Use the following format, in markdown:

## What

One sentence explaining what this PR does.

## Why

Brief context on why this change is needed

## Changes

- Bullet points of specific changes made
- Group related changes together
- Mention any files deleted or renamed
- Add some examples of before/after code where helpful

## New Props

- List any new props added to exposed components in a table:
  name | type | required | description | default value

## Deprecated Props

- List any deprecated props in a table:
  name | type | description | related Component

## Deleted Props

- List any deleted props in a table:
  name | type | description | related Component
