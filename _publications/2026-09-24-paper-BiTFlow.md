---
title: "BiTFlow: Efficient Coreset Selection for Instruction Tuning via Balanced Token Flow Matching"
collection: publications
research_track: multimodal
permalink: /publication/2026-09-24-paper-BiTFlow
excerpt: "BiTFlow selects instruction-tuning examples by matching how token representations change across model layers, without warmup training or backpropagation."
date: 2026-09-24
venue: "ICLR 2027"
accepted: true
news_role: corresponding
corresponding: true
selected_work: true
project_name: BiTFlow
authors: [Qingqiao Hu, Jingchen Sun, Dingqiang Ye, Huzheng Yang, Dongdi Zhao, Mengyu Zhao, Klaus Mueller, Jiaxing Zhang, Di Fu]
summary: "Two instructions can look alike in a model’s final layer even when the model processes them differently. BiTFlow tracks how token representations change across layers to select examples that match a target task."
# Figure 1 of BiTFlow
banner:
  src: /images/selected-works/bitflow.png
  width: 1440
  height: 600
  alt: "Relevant and irrelevant examples end with similar hidden states, but only the relevant example follows the target through intermediate layers."
paperurl: "https://openreview.net/forum?id=QFIRgU2Gex"
citation: "Qingqiao Hu, Jingchen Sun, Dingqiang Ye, Huzheng Yang, Dongdi Zhao, Mengyu Zhao, Klaus Mueller, Jiaxing Zhang, Di Fu. 2027. BiTFlow: Efficient Coreset Selection for Instruction Tuning via Balanced Token Flow Matching. International Conference on Learning Representations (ICLR 2027)."
---
**Corresponding author** · {{ site.author.name }}

BiTFlow selects a subset of instruction-tuning data by comparing candidate examples with a small set of target examples. It matches tokens by how their representations change across layers and scores each example on both match quality and coverage of distinct target tokens. Selection requires only forward passes.

[OpenReview]({{ page.paperurl }}){:target="_blank" rel="noopener"}
