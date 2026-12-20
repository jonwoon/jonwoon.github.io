---
layout: page
title: bio
heading: Bio
permalink: /bio/
lede: "I'm a professor of political science at the University of Pittsburgh. My work asks how people make decisions together and how they make sense of politics, drawing on economics, philosophy, and psychology, with experiments, formal models, surveys, and observational data."
---
<div class="bio-grid">
  <img src="{{ site.data.bio.portrait | relative_url }}" alt="{{ site.data.bio.portrait_alt }}">
  <div class="bio-copy">
    {% for paragraph in site.data.bio.paragraphs %}
    <p class="body">{{ paragraph }}</p>
    {% endfor %}
    <dl class="facts">
      <dt>Appointments</dt><dd>{{ site.data.bio.appointments }}</dd>
      <dt>Education</dt><dd>{{ site.data.bio.education }}</dd>
      <dt>Editorial</dt><dd>{{ site.data.bio.editorial }}</dd>
    </dl>
  </div>
</div>
