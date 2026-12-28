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
    <div class="area-label">{{ umbrella.title }}</div>
  {% endfor %}
  {% assign left = site.data.research.umbrellas[0].programs %}
  {% assign right = site.data.research.umbrellas[1].programs %}
  {% for i in (0..1) %}
    {% assign a = left[i] %}
    {% assign b = right[i] %}
    {% assign a_slug = '' %}
    {% assign b_slug = '' %}
    {% for program in site.data.program_pages %}
      {% if program.id == a.id %}{% assign a_slug = program.url %}{% endif %}
      {% if program.id == b.id %}{% assign b_slug = program.url %}{% endif %}
    {% endfor %}
    <a class="pcard" href="{{ a_slug | relative_url }}">
      <h2>{{ a.title }} <span class="pcard-arrow" aria-hidden="true">→</span></h2>
      <span class="card-q">{{ a.question }}</span>
    </a>
    <a class="pcard" href="{{ b_slug | relative_url }}">
      <h2>{{ b.title }} <span class="pcard-arrow" aria-hidden="true">→</span></h2>
      <span class="card-q">{{ b.question }}</span>
    </a>
  {% endfor %}
</div>
{% if page.links %}
<nav class="research-links" aria-label="Research lists">
  {% for link in page.links %}
    <a href="{% if link.url contains '://' or link.url contains '#' %}{{ link.url }}{% else %}{{ link.url | relative_url }}{% endif %}">{{ link.label }} →</a>
  {% endfor %}
</nav>
{% endif %}
