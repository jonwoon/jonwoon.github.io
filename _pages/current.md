---
layout: page
title: work in progress
heading: Work in progress
permalink: /work-in-progress/
lede: "My current projects build on longstanding interests in political behavior and collective decision-making while taking me in some new directions, particularly toward questions of knowledge, justice, and moral reasoning."
links:
  - label: Research areas
    url: /research/
  - label: All publications
    url: /publications/
---
<div class="pub-list">
  {% for paper in site.data.wip_records %}
  <article class="pub-row work-row" data-card>
    <div class="pub-year">{{ paper.draft_date }}</div>
    <div class="pub-main">
      <a class="pub-title" href="{{ paper.url | relative_url }}">{{ paper.title }}</a>
      <div class="pub-line">
        <span class="pub-authors clamp1" data-summary data-clamp="clamp1">{% if paper.with != empty %}<em class="with">With {{ paper.with }}.</em> {% endif %}{{ paper.summary | default: paper.question }}</span>
        <span class="pub-links">
          {% if paper.abstract != empty %}<button type="button" data-abstract-toggle data-open-label="Abstract +" data-close-label="Abstract −" aria-expanded="false">Abstract +</button>{% endif %}
          {% if paper.pdf != empty %}<a href="{{ paper.pdf | relative_url }}">PDF ↓</a>{% endif %}
          <button type="button" data-more-toggle data-open-label="More +" data-close-label="More −" aria-expanded="false">More +</button>
        </span>
      </div>
      {% if paper.abstract != empty %}<p class="abstract" hidden data-abstract>{{ paper.abstract }}</p>{% endif %}
    </div>
  </article>
  {% endfor %}
</div>
<div class="two-col">
  <section>
    <h2>Why this direction</h2>
    {% for paragraph in site.data.working.why %}
    <p class="body">{{ paragraph }}</p>
    {% endfor %}
  </section>
  <section>
    <h2>Where it’s going</h2>
    {% for paragraph in site.data.working.going %}
    <p class="body">{{ paragraph }}</p>
    {% endfor %}
  </section>
</div>
