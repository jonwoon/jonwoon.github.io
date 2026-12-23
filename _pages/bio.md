---
layout: page
title: bio
heading: Bio
permalink: /bio/
lede: "I’m a professor of political science at the University of Pittsburgh. I’m interested in how people make decisions together and how they make sense of the political world. My work draws on economics, psychology, and philosophy, with an emphasis on modeling, experimentation, and the study of political behavior and institutions."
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
