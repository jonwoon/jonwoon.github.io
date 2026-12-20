---
layout: page
title: research
heading: Research
permalink: /research/
lede: "My work is organized around two broad areas of emphasis: how rules shape outcomes and behavior, and how people navigate informational and fairness demands."
links:
  - label: See what I’m working on now
    url: /work-in-progress/
  - label: See all publications
    url: /publications/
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
      <h2>{{ a.title }}</h2>
      <span class="card-q">{{ a.question }}</span>
    </a>
    <a class="pcard" href="{{ b_slug | relative_url }}">
      <h2>{{ b.title }}</h2>
      <span class="card-q">{{ b.question }}</span>
    </a>
  {% endfor %}
</div>
