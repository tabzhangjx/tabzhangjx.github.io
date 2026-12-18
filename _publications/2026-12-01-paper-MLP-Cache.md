---
title: "MLP Cache: A Post-Hoc Memory-Compute Trade-off for Transformer Inference"
collection: publications
research_track: multimodal
permalink: /publication/2026-12-01-paper-MLP-Cache
excerpt: "MLP Cache reuses computation for recurring Transformer inputs by caching compact local predictors of frozen MLP layers, without retraining the model."
date: 2026-12-01
venue: "arXiv preprint"
short_venue: "arXiv 2026"
news_role: corresponding
selected_work: true
# Figure 1 and its narrow layout from https://huzeyann.github.io/mlp-cache.html
banner:
  wide: true
  src: /images/selected-works/mlp-cache-overview.webp
  width: 2870
  height: 853
  alt: "MLP Cache routes cache hits to local functions in host memory and sends misses to the original MLP."
  mobile:
    src: /images/selected-works/mlp-cache-routing.webp
    width: 1470
    height: 853
authors: [Huzheng Yang, Yiqiao Huang, Qingqiao Hu, Dongdi Zhao, Jiaxing Zhang, Di Fu]
corresponding: true
paperurl: "https://arxiv.org/abs/2612.02874"
projecturl: "https://huzeyann.github.io/mlp-cache.html"
citation: "Huzheng Yang, Yiqiao Huang, Qingqiao Hu, Dongdi Zhao, Jiaxing Zhang, Di Fu. 2026. MLP Cache: A Post-Hoc Memory-Compute Trade-off for Transformer Inference. arXiv:2612.02874."
---
MLP Cache uses compact predictors for regions of the MLP input space that recur during inference. It selects predictors within memory and approximation-error budgets and falls back to the original MLP on cache misses.

[Access paper]({{ page.paperurl }}){:target="_blank" rel="noopener"} · [Project page]({{ page.projecturl }}){:target="_blank" rel="noopener"}
