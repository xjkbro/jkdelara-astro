---
title: QuickCommerce
description: "A four-day spike to test whether a large B2B catalog could move from PHP to Next.js."
date: 2023-03-13T04:24:56.080Z
image: /project/quickcommerce/cover.webp
feature: false
technologies:
    - NextJS
    - Prisma
    - MySQL
    - Stripe
    - NextAuth
    - TailwindCSS
layout: ../../layouts/ProjectsLayout.astro
type: project
github: https://github.com/xjkbro/quickcommerce
live: https://quickcommerce.jkbro.dev/
---

A working online store, built in four days to answer one question: could a large B2B catalog move from PHP, HTML and jQuery to a modern stack?

The company site I maintained was PHP, and before proposing a rebuild I wanted proof, so I built the store first and then judged the result.

- Storefront with product pages, a cart and Stripe checkout
- Admin area for adding, editing and searching products
- GitHub sign-in with NextAuth, with user roles stored through Prisma
- MySQL schema managed with Prisma migrations, plus a seed script

It proved the approach, and I developed it into a full proposal as [SupaCommerce](/projects/supacommerce).
