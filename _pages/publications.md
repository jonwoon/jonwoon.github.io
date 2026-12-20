---
layout: page
title: publications
heading: Publications
permalink: /publications/
lede_html: Published articles. Work that is still in progress is on <a href="/work-in-progress/">what I’m working on now</a>.
links:
  - label: Google Scholar ↗
    url: https://scholar.google.com/citations?user=Y9JZ9egAAAAJ
---
<div data-pubs>
  <div class="tools">
    <button type="button" class="text-btn" data-sort>Sort oldest first</button>
    <button type="button" class="text-btn" data-group>Group by program</button>
  </div>
  <div class="filters" data-filters hidden>
    <button type="button" data-program="" aria-pressed="true">All</button>
    <button type="button" data-program="rules" aria-pressed="false">Democracy's Rules</button>
    <button type="button" data-program="power" aria-pressed="false">Power, Contested</button>
    <button type="button" data-program="truth" aria-pressed="false">Truth, Mediated</button>
    <button type="button" data-program="justice" aria-pressed="false">The Scope of Justice</button>
  </div>
  <div class="cards" data-pub-list>
    {% for paper in site.data.published %}
    <article class="pub-card" data-card data-pub data-year="{{ paper.year }}" data-title="{{ paper.title | escape }}" data-program="{{ paper.program }}" data-secondary="{{ paper.secondary }}">
      <a class="card-title clamp2" data-clamp="clamp2" href="{{ paper.url | relative_url }}">{{ paper.title }}</a>
      <span class="pub-meta clamp1" data-clamp="clamp1">{{ paper.authors }}</span>
      <span class="pub-meta clamp1" data-clamp="clamp1">{{ paper.year }} · <i>{{ paper.journal }}</i>{% if paper.secondary_title != empty %} · also {{ paper.secondary_title }}{% endif %}</span>
      <p class="abstract" hidden data-abstract>{{ paper.abstract }}</p>
      <div class="pub-foot">
        <button type="button" data-expand data-open-label="Abstract +" data-close-label="Abstract −" aria-expanded="false">Abstract +</button>
        <span>
          {% if paper.publisher_url != empty %}<a href="{{ paper.publisher_url }}">Publisher ↗</a>{% endif %}
          {% if paper.pdf != empty %}<a href="{{ paper.pdf | relative_url }}">PDF ↓</a>{% endif %}
        </span>
      </div>
    </article>
    {% endfor %}
  </div>
</div>
