---
layout: page
title: research
heading: Research
permalink: /research/
lede: "My research has two broad areas of emphasis: how political rules shape behavior and collective outcomes, and how people navigate questions concerning information and fairness. I’ve organized my work into four overlapping themes that bring out connections across individual studies."
description: "My research has two broad areas of emphasis: how political rules shape behavior and collective outcomes, and how people navigate questions concerning information and fairness. I’ve organized my work into four overlapping themes that bring out connections across individual studies."
links:
  - label: See what I’m working on now
    url: /work-in-progress/
  - label: See all publications
    url: /publications/
links_after: true
---
<div class="areas">
  {% for umbrella in site.data.research.umbrellas %}
  <section class="area">
    <div class="area-label">{{ umbrella.title }}</div>
    {% for program in umbrella.programs %}
    {% assign slug = '' %}
    {% for page_program in site.data.program_pages %}
      {% if page_program.id == program.id %}{% assign slug = page_program.url %}{% endif %}
    {% endfor %}
    <a class="pcard" href="{{ slug | relative_url }}">
      <h2>{{ program.title }} <span class="pcard-arrow" aria-hidden="true">→</span></h2>
      <span class="card-q">{{ program.question }}</span>
    </a>
    {% endfor %}
  </section>
  {% endfor %}
</div>
{% if page.links %}
<nav class="research-links" aria-label="Research lists">
  {% for link in page.links %}
    <a href="{% if link.url contains '://' or link.url contains '#' %}{{ link.url }}{% else %}{{ link.url | relative_url }}{% endif %}">{{ link.label }} →</a>
  {% endfor %}
</nav>
{% endif %}
