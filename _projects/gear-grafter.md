---
layout: project
title: "Gear Grafter"
summary: "C++ game engine primarily focused on making 2.5D games created as a capstone project."
thumbnail: /assets/img/projects/gear-grafter/BigLogo.png

# Project Info
studio: "Mania Makers"
platform: [PC]
tools: [C++, OpenGL, Lua]
duration: August 2025 - April 2026
team_size: 6
role: "Graphics, Physics, & General Systems Programmer"
links:
  - label: View Source Code
    url: https://github.com/ShadowDev-M/Project2-Capstone

# Image/Carousel Galleries
screenshots:
  - src: /assets/img/projects/gear-grafter/Screenshot1.png
    width: 1920
    height: 1080
    caption: "Collider Gizmo"
    alt: "I created a little gizmo which shows the outlines of a collider on a selected entity."
  - src: /assets/img/projects/gear-grafter/Screenshot2.png
    width: 1920
    height: 1080
    caption: "Adding a Component"
    alt: "I tried to mimic some other engines when designing the user interface for the editor to make it more familiar."
  - src: /assets/img/projects/gear-grafter/Screenshot3.jpg
    width: 1920
    height: 1080
    caption: "Game Window Debug Stats"
    alt: "Showcasing the separate windows for the scene and game (works off of the scene/game cameras)."
  - src: /assets/img/projects/gear-grafter/Screenshot4.png
    width: 1920
    height: 1080
    caption: "Scene Window Draw Modes"
    alt: "While working on the engine I tried to add as many quality of life features as I could."

levelup_images:
  - src: /assets/img/projects/gear-grafter/LevelUp1.jpg
    width: 4080
    height: 3072
    alt: "Photo of our booth at Level Up."
  - src: /assets/img/projects/gear-grafter/LevelUp2.jpg
    width: 800
    height: 824
    alt: "Photo of me (left), Joel (right), and Curtis (middle) at our booth."

# Video Gallery
engine_videos:
  - id: "cKFz8zlVx1c"
    title: "Engine Game Demo."
  - id: "Q_QM2gq9QXk"
    title: "Engine Showcase."

order: 1
---

## Overview

Gear Grafter is a C++ ECS game engine that was created in around 8 months as a capstone project for the [Humber Polytechnic Game Programming](https://humber.ca/explore-programs/programs/game-programming){:target="_blank" rel="noopener noreferrer"} course. The team for this project was composed of 3 programmers, myself, [Joel Di Marco](https://www.linkedin.com/in/joel-di-marco-29a9852b2/){:target="_blank" rel="noopener noreferrer"}, and [Curtis Houston](https://www.linkedin.com/in/curtis-houston-72200b402/){:target="_blank" rel="noopener noreferrer"}. As well as 3 artists, [Natalie Mota](https://www.linkedin.com/in/mota-natalie/){:target="_blank" rel="noopener noreferrer"}, [Kaz Hansen](https://www.linkedin.com/in/kaz-hansen-3dartist/){:target="_blank" rel="noopener noreferrer"}, and [Clara Cao](https://www.linkedin.com/in/claracao05/){:target="_blank" rel="noopener noreferrer"}. The engine was built around the idea of allowing people to easily and freely create their own levels/games using the tools we created. We took inspiration from games like Little Big Planet, Little Nightmares, and Portal, throughout the course of development on the engine’s user creation aspects and visual style for the game we would create using the engine.

{% include embeds/video-grid.html columns=2 videos=page.engine_videos %}

## Contributions

My main role for this project was working on the graphics and physics for the engine, though my role expanded to a general systems programmer as I worked on numerous features the engine needed throughout its development.

Here is a list of the main things I worked on for the engine:
- Created the base Entity Component System the engine would use
- Implemented OpenGL as the engine’s renderer
- Programmed an entire physics and collision engine for the game with support for discrete and continuous detection for AABB, OBB, Sphere, and Capsule colliders
- Designed and programmed several of the ImGui windows for the engine’s editor (Hierarchy, Inspector, Project, Scene/Game Views)
- Various other features that helped better the overall feel of the engine

NOTE: All screenshots and images represent the work done by the entire team.

{% include embeds/carousel.html type="gallery" images=page.screenshots label="Project Screenshots" %}

## Post-Mortem

This was such a rewarding project for me to work on and I learned a lot from it. The main takeaway for me was learning how much truly goes into creating a game engine. From the intricacies of the graphics pipeline, to learning all about physics calculations, and even the user experience when it comes to the engine’s editor. I learned how intertwined it all is and how important proper planning is before building upon new features.

Overall, this was a very rewarding project for all of us. We put all our full effort into creating an engine we would actually want to use as well as something we would be proud to show other people. A highlight for us was being selected to show our engine at the [Level Up Showcase 2026](https://levelupshowcase.com/){:target="_blank" rel="noopener noreferrer"}. It proved to me that all of this effort and time dedicated to creating this engine was worth it and being able to meet other people in the industry and talk to them about the engine was an amazing experience.

{% include embeds/image-grid.html columns=2 images=page.levelup_images %}