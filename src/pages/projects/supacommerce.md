---
title: SupaCommerce
description: "An e-commerce platform and admin portal, built as a proposal to modernize a 2000+ product catalog."
date: 2023-05-06T21:56:09.587Z
image: /project/supacommerce/cover.png
feature: true
technologies:
    - NextJS
    - Supabase
    - Stripe
    - TailwindCSS
    - DaisyUI
    - Upstash Redis
layout: ../../layouts/ProjectsLayout.astro
type: project
github: https://github.com/xjkbro/supacommerce
---

A full e-commerce platform with an admin portal, built as a proposal to modernize a catalog of more than 2000 products.

I'd been helping maintain a PHP storefront, and I wanted to know what a modern replacement could look like. I spent weeks researching stacks, and built a working prototype in about three weeks: Next.js 13 for the app, Supabase for the database, authentication and file storage, Stripe for payments, and TailwindCSS with DaisyUI for the interface. I chose Supabase's storage buckets on purpose, to avoid AWS entirely. It wasn't adopted, but I'm proud of the work. I got to put myself out there for something I believed in. It grew out of an earlier four-day experiment, [QuickCommerce](/projects/quick-commerce).

What it does:

- Storefront with categories, title search, a cart and Stripe checkout
- Admin portal, restricted to admin accounts, for products, orders, posts, webinars and downloads, with a rich-text editor and dashboard charts
- Product specifications stored as JSON, so every product renders its own clean specification table
- A downloads library. Files from the corporate site are uploaded through the portal. Each download keeps its files in its own folder, one file is marked as current, and a single download can be attached to many products
- Rate limiting at the edge with Upstash Redis

**Status:** the live demo is offline. The hosting account was suspended and the Supabase project, with all its data, was deleted. The source is on GitHub, and I'm planning to bring it back on infrastructure I host myself, so it can't disappear again.
