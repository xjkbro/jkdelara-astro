---
title: Cangrid
description: "A photo-sharing platform for photographers, first built in 2021 and rebuilt in 2026 on infrastructure I host myself."
date: 2026-09-12T00:00:00.000Z
image: /project/cangrid/cover.png
feature: true
technologies:
    - NextJS
    - Prisma
    - MariaDB
    - MinIO
    - NextAuth
    - Docker
    - Styled Components
    - Framer Motion
layout: ../../layouts/ProjectsLayout.astro
type: project
github: https://github.com/xjkbro/galleryio-next
live: https://cangrid.jkbro.dev
hosting: "Self-hosted on Dokploy, with MariaDB and MinIO"
---

A photo-sharing platform. Photographers upload to a shared gallery, like and comment on each other's work, and read the EXIF data and tags on every photo.

**2021:** Next.js on Firebase, with Google sign-in.

**2026:** I rebuilt the backend on a stack I can redeploy anywhere. When a hosted service changes its terms, cuts an account or deletes data, an app built on it dies and is hard to bring back. Cangrid now runs on:

- MariaDB with Prisma for data
- MinIO for S3-compatible image storage, with presigned uploads
- Email and password accounts, with email verification and password reset
- Docker, so the whole app deploys the same way every time

Recent additions include avatar uploads, and deleting images and editing captions from the photo view.
