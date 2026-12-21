# LIMON MIA

Personal blog for মোঃ লিমন মিয়া, built with Jekyll and deployed to GitHub Pages.

## Preview locally

Install Jekyll with the GitHub Pages dependencies as described in the [GitHub Pages documentation](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll), then run:

```sh
jekyll serve --baseurl /limon-mia
```

Open `http://127.0.0.1:4000/limon-mia/`.

## Add a post

Create a Markdown file in `_posts/` named `YYYY-MM-DD-your-post-title.md`:

```yaml
---
title: "আপনার লেখার শিরোনাম"
description: "সংক্ষিপ্ত পরিচিতি"
category: "ভ্রমণ ও অ্যাডভেঞ্চার"
---

আপনার লেখা এখানে লিখুন।
```

Posts are published automatically when pushed to `main`. Categories are listed in `_data/categories.yml`.

## Personalize

- Replace `assets/images/profile-placeholder.svg` with your own profile photo and update `author.image` in `_config.yml`.
- Add only verified social profile URLs under `social` in `_config.yml`.
- Cover images can be stored in `assets/images/` and referenced from post front matter.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site on every push to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

GitHub Pages serves static files; it cannot safely host a password-protected admin dashboard by itself. Posts are managed as Markdown in the repository. A secure web CMS needs a separately configured authentication provider and secrets, and is intentionally not simulated with a client-side password.
