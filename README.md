# ARC Raiders Field Guide

A lightweight multi-file static site ready for GitHub + Netlify deployment.

## Folder Structure
- `index.html` — Page shell, tabs, search bar, and verification legend
- `styles.css` — Dark theme styling and status badges
- `app.js` — Loads `data/*.json` and renders searchable tables
- `data/stations.json` — Workshop, Outpost, and Scrappy tiers
- `data/blueprints.json` — Crafting bench recipes and status flags
- `data/loot.json` — Confirmed Speranza recycle yields and trinket exceptions

## Netlify Deploy (No Build)
1. Upload this folder to a GitHub repository.
2. In Netlify, import the repository.
3. Leave the **Build command** blank and set **Publish directory** to `.` (or repo root).
