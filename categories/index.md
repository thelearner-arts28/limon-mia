---
layout: page
title: বিষয়ভিত্তিক লেখা
description: যে বিষয়ের গল্প খুঁজছেন, সেখান থেকেই শুরু করুন।
permalink: /categories/
---
<div class="category-list">
{% for category in site.data.categories %}
  {% assign category_posts = site.posts | where: "category", category.name %}
  <section class="category-group" id="{{ category.slug }}">
    <div class="category-group-heading">
      <div><p class="eyebrow">বিষয় {{ forloop.index | prepend: '0' | slice: -2, 2 }}</p><h2>{{ category.name }}</h2></div>
      <span>{{ category_posts.size }}টি লেখা</span>
    </div>
    {% if category_posts.size > 0 %}
    <div class="post-grid">{% for post in category_posts %}{% include post-card.html post=post %}{% endfor %}</div>
    {% else %}
    <p class="category-empty">এই বিষয়ের লেখা শিগগিরই যোগ হবে।</p>
    {% endif %}
  </section>
{% endfor %}
</div>
