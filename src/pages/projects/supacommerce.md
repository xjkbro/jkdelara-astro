---
title: SupaCommerce
description: "An e-commerce platform and admin portal for a 2000+ product catalog, rebuilt on infrastructure I host myself."
date: 2026-12-05T00:00:00.000Z
image: /project/supacommerce/cover.png
feature: true
technologies:
    - NextJS
    - Prisma
    - MySQL
    - MinIO
    - Docker
    - Stripe
    - TailwindCSS
    - DaisyUI
layout: ../../layouts/ProjectsLayout.astro
type: project
github: https://github.com/xjkbro/supacommerce
live: https://supacommerce.jkbro.dev
hosting: "Self-hosted on Dokploy, with MySQL and MinIO"
---

A full e-commerce platform with an admin portal, built as a proposal to modernize a catalog of more than 2000 products.

**2023:** I'd been helping maintain a PHP storefront, and I wanted to know what a modern replacement could look like. I spent weeks researching stacks and built a working prototype in about three weeks, on Next.js 13 and Supabase. It wasn't adopted, but I'm proud of the work. I got to put myself out there for something I believed in. It grew out of an earlier four-day experiment, [QuickCommerce](/projects/quick-commerce).

**2026:** the Supabase project and all of its data were deleted, and the site went down with it. I rebuilt it on services I run myself, so it can't disappear that way again:

- MySQL with Prisma, with versioned migrations that run before each deploy
- MinIO for S3-compatible file storage
- My own authentication, with bcrypt password hashing, httpOnly session cookies and server-side role checks on every change
- Docker Compose on Dokploy
- A seed script that loads the product catalog from CSV, so the database can be recreated from the repository

What it does:

- Storefront with categories, product search, a cart and Stripe checkout
- Admin portal for products, orders, posts, webinars and downloads, with a rich-text editor and dashboard charts
- Product specifications stored as JSON, so every product renders its own clean specification table
- A downloads library. Each download keeps its files in its own folder, one file is marked as current, and a single download can be attached to many products
