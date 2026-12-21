---
layout: page
title: যোগাযোগ
description: কথা বলতে বা কোনো লেখা নিয়ে জানাতে, আপনার পছন্দের মাধ্যমে যোগাযোগ করুন।
permalink: /contact/
---
<p>সামাজিক যোগাযোগমাধ্যমের প্রকৃত প্রোফাইল লিংকগুলো নিশ্চিত হলে এখানে যুক্ত করা হবে। আপাতত কোনো অনুমান করা লিংক দেখানো হচ্ছে না।</p>
<div class="social-list">
{% assign platforms = "tiktok,youtube,instagram,facebook" | split: "," %}
{% for platform in platforms %}
  {% assign profile_url = site.social[platform] %}
  {% if profile_url != "" %}
  <a class="social-link" href="{{ profile_url | escape }}" target="_blank" rel="me noopener noreferrer">
    <span>{{ platform | capitalize }}</span><span aria-hidden="true">↗</span>
  </a>
  {% endif %}
{% endfor %}
</div>
