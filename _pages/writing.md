---
layout: page
title: writing
heading: Writing
permalink: /writing/
lede: Essays for a general audience at The Reflective Wren, on universities, leadership, faith, and how we decide things together.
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
