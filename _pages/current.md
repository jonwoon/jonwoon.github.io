---
layout: page
title: work in progress
heading: Work in progress
permalink: /work-in-progress/
lede: "My current projects carry forward the idea that runs through all of my research: institutions and evidence matter through how people understand them."
links:
  - label: Research areas
    url: /research/
  - label: All publications
    url: /publications/
---
<div class="cards">
  {% for paper in site.data.wip_records %}
  <article class="work-card" data-card>
    <a class="card-title clamp2" data-clamp="clamp2" href="{{ paper.url | relative_url }}">{{ paper.title }}</a>
    <span class="card-cap clamp3" data-clamp="clamp3">{{ paper.summary | default: paper.question }}{% if paper.with != empty %} <em class="with">With {{ paper.with }}.</em>{% endif %}</span>
    <div class="card-foot">
      <span class="prog-label">{{ paper.program_title }}</span>
      <button type="button" class="more-btn-card" data-expand data-open-label="more" data-close-label="less" aria-expanded="false">more</button>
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
