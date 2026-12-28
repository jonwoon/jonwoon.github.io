---
layout: page
title: bio
heading: Bio
permalink: /bio/
lede_html: I’m a professor of political science at the <a href="https://www.pitt.edu/">University of Pittsburgh</a>.
description: I study human behavior and democratic decision-making. Mostly, I am fascinated by the way information, beliefs, and incentives interact to shape individual and collective choices, how electoral and legislative institutions shape those choices, and how behavioral models and experiments structure our inquiry.
---
<div class="bio-grid">
  <div class="bio-side">
    <img src="{{ site.data.bio.portrait | relative_url }}" alt="{{ site.data.bio.portrait_alt }}">
    <dl class="facts">
      <dt>Appointments</dt><dd>{{ site.data.bio.appointments }}</dd>
      <dt>Education</dt><dd>{{ site.data.bio.education }}</dd>
      <dt>Editorial</dt><dd>{{ site.data.bio.editorial }}</dd>
    </dl>
  </div>
  <div class="bio-copy">
    {% for paragraph in site.data.bio.paragraphs %}
    {% assign bio_paragraph = paragraph
      | replace: "my recent work", "<a href='/work-in-progress/'>my recent work</a>"
      | replace: "Department of Political Science", "<a href='https://www.polisci.pitt.edu/'>Department of Political Science</a>"
      | replace: "the nature of leadership", "<a href='/leadership/'>the nature of leadership</a>"
      | replace: "essays for a wider audience", "<a href='/writing/'>essays for a wider audience</a>"
    %}
    <p class="body">{{ bio_paragraph }}</p>
    {% endfor %}
  </div>
</div>
