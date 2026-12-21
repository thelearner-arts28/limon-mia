---
layout: page
title: ভ্রমণ ডায়েরি
description: নতুন পথ, অচেনা জায়গা আর মনে থেকে যাওয়া মুহূর্তের গল্প।
permalink: /travel/
---
{% assign travel_posts = site.posts | where: "category", "ভ্রমণ ও অ্যাডভেঞ্চার" %}
{% if travel_posts.size > 0 %}
<div class="post-grid">{% for post in travel_posts %}{% include post-card.html post=post %}{% endfor %}</div>
{% else %}
<div class="empty-state">
  <span class="empty-icon" aria-hidden="true">⌁</span>
  <h2>পরের গন্তব্যের অপেক্ষায়</h2>
  <p>ভ্রমণের স্মৃতি আর পথের গল্প এখানে জমা হবে।</p>
</div>
{% endif %}
