---
layout: page
title: Projects
permalink: /projects/
description: Research on strategic interaction under incomplete information and institutional design.
nav: true
nav_order: 1
display_categories: [research, coursework]
horizontal: false
---

I study how information and incentives affect decisions in teams and markets. In my [working paper](/projects/buying-information/), I vary what an AI buyer sees before it pays for information. In related projects, I change who evaluates the same evidence and whether calculation tools help suppliers and retailers reach agreements.

[Research portfolio](/portfolio/#research) · [Earlier public goods experiments](/pgg-feasibility/research.html)

<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}"><h2 class="category">{{ category }}</h2></a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}{% include projects.liquid %}{% endfor %}
  </div>
  {% endfor %}
{% else %}
  {% assign sorted_projects = site.projects | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}{% include projects.liquid %}{% endfor %}
  </div>
{% endif %}
</div>
