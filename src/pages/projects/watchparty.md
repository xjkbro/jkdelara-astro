---
title: watchparty
description: Shared watchlists for you and the people you watch with.
date: 2026-12-02T00:00:00.000Z
image: /project/watchparty/cover.png
feature: true
technologies:
    - NextJS
    - React
    - TypeScript
    - TailwindCSS
    - Prisma
    - MySQL
    - TMDB API
    - AniList API
    - Docker
layout: ../../layouts/ProjectsLayout.astro
type: project
github: https://github.com/xjkbro/watchparty
demo: https://watchparty.jsondelara.com
---

Watchparty is a shared watchlist for you and the people you watch with. Create a group, invite people with a link, search for movies, shows, and anime, and mark what you've already seen.

When my girlfriend and I finish a show, or can't think of a movie to watch, we end up wasting the night and landing on TikTok or Instagram. On top of that, I had a pile of browser tabs of things I wanted to watch. I wanted a single place to collect all of it. There are plenty of apps that do this, but building my own meant it fits exactly how we watch.

Watchparty is now used by a small group of friends and family.

Highlights:

    - Search movies, TV shows, and anime in one place using TMDB and AniList, with trailers and where-to-watch info
    - Groups you join by invite link, each with its own shared list
    - Seen status is shared per group, while ratings stay personal
    - Installable as a PWA with push notifications
    - Profile photos stored in S3-compatible storage
    - Dockerized and self-hosted on Dokploy, with health checks and migrations on every deploy

![Watchparty](/project/watchparty/list-view.png)
![Watchparty](/project/watchparty/search-view.png)
