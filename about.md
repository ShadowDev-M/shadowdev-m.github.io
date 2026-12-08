---
layout: about
title: About
permalink: /about/
---

Hello, I’m Massimo.

I’m a game programmer who’s just starting out in the industry. However, what I might lack in experience I make up for in ambition and the drive to create unforgettable games.

Ever since I was a kid I've loved video games. Playing them of course, but I also love the work that goes into creating them. Video games are the culmination of hours upon hours of work all put into a single project by people who hope that others will experience and enjoy what they’ve made. Even with the ever evolving nature of this industry, I still believe that the most memorable games are made by those who put in the work and truly care about what they are making.

I’ve worked on both large and small scale projects as a gameplay systems programmer and designer. I also have experience working with Entity Component Systems, the graphics pipeline, and other modern game engine architectures while working on my own C++ game engines.

I’m always open to learning more and broadening my skill set, so if you have any opportunities and are looking for people to join, or just want to talk about video games and the industry, feel free to email me or reach me on any of my socials:

{% include social.html show_username=true vertical=true %}

You can also check out some of the projects I've worked on below by clicking on the slides or going to the projects page:

{% include embeds/carousel.html type="home" label="Projects" %}

<div class="text-center">
  {%- assign page = site.pages | where: 'path', 'projects.md' | first -%}
  <a class="button button--transparent" href="{{ page.url | default: '/projects/' | relative_url }}">Go to Projects Page</a>
</div>