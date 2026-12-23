---
layout: page
title: writing
heading: Writing
permalink: /writing/
lede: Beyond my academic research, I write reflective essays on higher education, leadership, faith, and everyday life. Writing for a wider audience gives me room to explore questions that don’t always fit within the boundaries of academic scholarship.
links:
  - label: Subscribe on Substack ↗
    url: https://reflectivewren.substack.com/subscribe
  - label: All essays ↗
    url: https://reflectivewren.substack.com
---
<div class="shelf">
  {% for essay in site.data.writing.essays %}
  <a class="essay" href="{{ essay.url }}">
    <img src="{{ essay.image | relative_url }}" alt="">
    <strong>{{ essay.title }}</strong>
    <span>{{ essay.sub }}</span>
  </a>
  {% endfor %}
</div>
