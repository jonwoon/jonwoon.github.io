---
layout: page
title: publications
heading: Publications
permalink: /publications/
description: Published papers by Jonathan Woon.
title_links:
  - label: Explore my research themes
    url: /research/
  - label: See my work in progress
    url: /work-in-progress/
---
<div data-pubs>
  <div class="tools">
    <button type="button" class="text-btn" data-sort>Sort oldest first</button>
    <button type="button" class="text-btn" data-group>Group by program</button>
  </div>
  <div class="filters" data-filters hidden>
    <button type="button" data-program="" aria-pressed="true">All</button>
    <button type="button" data-program="rules" aria-pressed="false">Democracy’s Rules</button>
    <button type="button" data-program="power" aria-pressed="false">Power, Contested</button>
    <button type="button" data-program="truth" aria-pressed="false">Truth, Mediated</button>
    <button type="button" data-program="justice" aria-pressed="false">The Scope of Justice</button>
  </div>
  <div class="pub-list" data-pub-list>
    {% for paper in site.data.published %}
    <article class="pub-row" data-card data-pub data-year="{{ paper.year }}" data-title="{{ paper.title | escape }}" data-program="{{ paper.program }}" data-secondary="{{ paper.secondary }}">
      <div class="pub-year">{{ paper.year }}</div>
      <div class="pub-venue"><i>{{ paper.journal }}</i></div>
      <div class="pub-main">
        <a class="pub-title" href="{{ paper.url | relative_url }}">{{ paper.title }}</a>
        <div class="pub-line">
          <span class="pub-authors">{{ paper.authors }}</span>
          <span class="pub-links">
            <button type="button" data-expand data-open-label="Abstract +" data-close-label="Abstract −" aria-expanded="false">Abstract +</button>
            {% if paper.publisher_url != empty %}<a href="{{ paper.publisher_url }}">Publisher ↗</a>{% endif %}
            {% if paper.pdf != empty %}<a href="{{ paper.pdf | relative_url }}">PDF ↓</a>{% endif %}
          </span>
        </div>
        <p class="abstract" hidden data-abstract>{{ paper.abstract }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
</div>
