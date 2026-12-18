---
permalink: /
title: "About me"
excerpt: "About me"
author_profile: true
news_roles:
  first: "First or co-first author"
  corresponding: "Corresponding author"
  coauthor: "Co-author"
redirect_from: 
  - /about/
  - /about.html
---

I'm Jiaxing Zhang, a Senior Research Scientist at TikTok in Bellevue, WA.

I received my PhD in Informatics from New Jersey Institute of Technology in May 2025, where I was advised by [Prof. Hua Wei](https://www.public.asu.edu/~hwei27/) and [Prof. Michael Lee](https://people.njit.edu/profile/mjlee). I obtained my bachelor's degree in Computer Science (Honored Science Program) from Xi'an Jiaotong University in 2020.

## Research

My research goal is to build **reliable and efficient foundation models** that preserve and exploit decision-critical information across multimodal and structured data, from training and adaptation through deployment.

- **Trustworthy AI for Graph Learning and Structured Reasoning:** developing faithful and reliable explanations, diagnostics, and reasoning methods for graph and structured models, with an emphasis on explanation fidelity, confidence awareness, and robustness under distribution shift.
- **Efficient Multimodal Training, Adaptation, and Deployment:** building efficient multimodal foundation models for content understanding through representation learning, model and data optimization, task adaptation, and scalable deployment.

I actively welcome research collaborations in trustworthy graph learning, GNN/LLM/VLM explainability, multimodal and video understanding, model architecture and training optimization, and scalable ML systems. I’m also open to working with motivated, well-prepared interns.

<article class="collection-card collection-card--collaboration" id="research-collaboration" aria-labelledby="collaboration-label">
  <div class="collection-card__accent" id="collaboration-label">RESEARCH COLLABORATION</div>
  <div class="collection-card__body">
    <div class="collection-card__meta">
      <span class="collection-card__tag">Collaboration Proposal</span>
      <time datetime="2026-10-18">Oct 18, 2026</time>
    </div>
    <h2 class="collection-card__title" lang="en"><a href="{{ '/files/sii-collaboration-proposal.html' | relative_url }}">SII · Continual Learning and Discovery for Scientific Intelligence</a></h2>
    <div class="collection-card__excerpt" lang="en"><p>Turning real scientific problems into environments for continual AI learning and discovery. We invite domain researchers, dataset maintainers, research engineers, and AI researchers to build with us.</p></div>
    <div class="collection-card__actions">
      <a class="collection-card__link" href="{{ '/files/sii-collaboration-proposal.html' | relative_url }}">Read proposal <span aria-hidden="true">→</span></a>
    </div>
  </div>
</article>

{% assign selected_works = site.publications | where: "selected_work", true | sort: "date" | reverse %}
{% if selected_works.size > 0 %}
<section class="selected-works" aria-labelledby="selected-works">
  <h2 id="selected-works">Selected Works</h2>
  <div class="collection-grid">
    {% for work in selected_works %}
      {% assign banner = work.banner %}
      <a class="collection-card collection-card--project{% if banner.wide %} collection-card--wide{% endif %}" href="{{ work.projecturl | default: work.paperurl | relative_url | escape }}" aria-labelledby="work-{{ forloop.index }}">
        {% assign teaser = work.header.teaser | default: work.teaser %}
        {% if banner.src or teaser %}
          <picture class="selected-works__banner">
            {% if banner.mobile.src %}
              <source media="(max-width: 760px)" srcset="{{ banner.mobile.src | relative_url | escape }}"
                width="{{ banner.mobile.width }}" height="{{ banner.mobile.height }}">
            {% endif %}
            {% if banner.src %}
              <img src="{{ banner.src | relative_url | escape }}" width="{{ banner.width }}" height="{{ banner.height }}"
                alt="{{ banner.alt | escape }}" loading="lazy" decoding="async">
            {% else %}
              <img src="{% if teaser contains '://' %}{{ teaser | escape }}{% else %}{{ teaser | prepend: '/images/' | relative_url | escape }}{% endif %}"
                alt="" loading="lazy" decoding="async">
            {% endif %}
          </picture>
        {% endif %}
        <div class="collection-card__body">
          <div class="collection-card__meta">
            {% if work.project_name %}
              <span class="collection-card__tag">{{ work.project_name | escape }}</span>
              <strong>{{ work.short_venue | default: work.venue | escape }}</strong>
            {% else %}
              <span class="collection-card__tag">{{ work.venue | escape }}</span>
              <time datetime="{{ work.date | date: '%Y-%m' }}">{{ work.date | date: "%b %Y" }}</time>
            {% endif %}
          </div>
          <h3 class="collection-card__title" id="work-{{ forloop.index }}">{{ work.title | escape }}</h3>
          <div class="collection-card__detail">{% include paper-authors.html paper=work selected=true %}</div>
          <div class="collection-card__excerpt">{{ work.summary | default: work.excerpt | strip_html | escape }}</div>
          <div class="collection-card__actions">
            <span class="collection-card__link">{% if work.projecturl %}View project{% elsif work.paperurl contains 'openreview.net/' %}View on OpenReview{% else %}View paper{% endif %} <span aria-hidden="true">↗</span></span>
            <span class="collection-card__secondary">
              {% if work.corresponding %}† Corresponding author
              {% elsif work.co_first %}* Co-first author
              {% elsif work.news_role == 'first' %}* First author
              {% else %}Co-author{% endif %}
            </span>
          </div>
        </div>
      </a>
    {% endfor %}
  </div>
</section>
{% endif %}

<section class="home-news" aria-labelledby="news">
  <h2 id="news">News</h2>
  {% include conference-news.html %}
</section>
