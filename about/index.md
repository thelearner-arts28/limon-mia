---
layout: page
title: আমার গল্প
description: শিক্ষার্থী, লেখক হতে চাওয়া একজন মানুষ, আর নতুন জায়গা দেখতে ভালোবাসি।
permalink: /about/
---
<div class="about-profile">
  <img src="{{ site.author.image | relative_url }}" alt="মোঃ লিমন মিয়ার প্রোফাইল ছবি" loading="lazy">
  <div>
    <p class="eyebrow">নমস্কার, আমি</p>
    <h2>মোঃ লিমন মিয়া</h2>
    <p>অনলাইনে অনেকে আমাকে <strong>Limon Chachchu</strong> নামে চেনেন। আমি একজন শিক্ষার্থী। নতুন কিছু শেখা, ঘুরে বেড়ানো আর নিজের ভাবনা লিখে রাখতে ভালো লাগে।</p>
    <p>এই ওয়েবসাইট আমার ছোট্ট ডিজিটাল ঠিকানা—এখানে থাকবে আমার দেখা, শেখা ও অনুভব করা মুহূর্তগুলোর গল্প।</p>
  </div>
</div>
<h2>সংক্ষেপে</h2>
<dl class="profile-facts">
  <div><dt>নাম</dt><dd>{{ site.author.name }}</dd></div>
  <div><dt>পেশা</dt><dd>{{ site.author.role }}</dd></div>
  <div><dt>অনলাইন পরিচিতি</dt><dd>{{ site.author.username }}</dd></div>
  <div><dt>শখ ও আগ্রহ</dt><dd>{{ site.author.interests | join: " · " }}</dd></div>
</dl>
<section class="about-social" aria-labelledby="about-social-title">
  <p class="eyebrow">অনলাইনে যুক্ত হোন</p>
  <h2 id="about-social-title">আমার সামাজিক প্রোফাইল</h2>
  {% include social-icons.html class="social-icon-links--about" label="আমার সামাজিক প্রোফাইল" %}
</section>
<div class="notice-box"><strong>একটি কথা:</strong> ব্যক্তিগত নিরাপত্তার জন্য এখানে সংবেদনশীল ব্যক্তিগত তথ্য প্রকাশ করা হয়নি।</div>
