---
layout: page
title: work in progress
heading: Work in progress
permalink: /work-in-progress/
lede: "My current projects build on longstanding interests in political behavior and collective decision-making while taking me in some new directions, particularly toward questions of knowledge, justice, and moral reasoning."
description: "My current projects build on longstanding interests in political behavior and collective decision-making while taking me in some new directions, particularly toward questions of knowledge, justice, and moral reasoning."
title_links:
  - label: Explore my research themes
    url: /research/
  - label: See all publications
    url: /publications/
links:
  - label: Read about my current research directions ↓
    url: /work-in-progress/#research-directions
---
<div class="work-groups" id="current-projects">
  {% for section in site.data.working.sections %}
  <details class="work-group"{% if forloop.first %} open{% endif %}>
    <summary>
      <h2>{{ section.title }}</h2>
      <span class="mk" aria-hidden="true"></span>
    </summary>
    <div class="pub-list">
      {% for paper in site.data.wip_records %}
      {% assign listed = false %}
      {% for item in site.data.working.papers %}
        {% if item.slug == paper.slug and item.list == section.id %}{% assign listed = true %}{% endif %}
      {% endfor %}
      {% if listed %}
      <article class="pub-row work-row" data-card>
        <div class="pub-main">
          <a class="pub-title" href="{{ paper.url | relative_url }}">{{ paper.title }}</a>
          <div class="pub-line">
            <span class="pub-authors" data-summary>{% if paper.with != empty %}<em class="with">With {{ paper.with }}.</em> {% endif %}{{ paper.summary | default: paper.question }}</span>
            <span class="pub-links">
              {% if paper.abstract != empty %}<button type="button" data-abstract-toggle data-open-label="Abstract +" data-close-label="Abstract −" aria-expanded="false">Abstract +</button>{% endif %}
              {% if paper.pdf != empty %}<a href="{{ paper.pdf | relative_url }}">PDF ↓</a>{% endif %}
            </span>
          </div>
          {% if paper.abstract != empty %}<p class="abstract" hidden data-abstract>{{ paper.abstract }}</p>{% endif %}
        </div>
      </article>
      {% endif %}
      {% endfor %}
    </div>
  </details>
  {% endfor %}
</div>
<div class="two-col" id="research-directions">
  <section id="why-this-direction">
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
