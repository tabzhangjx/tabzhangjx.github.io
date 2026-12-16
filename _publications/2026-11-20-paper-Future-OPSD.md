---
title: "Learning Video Foresight Reasoning from Unlabeled Videos via On-Policy Self-Distillation"
collection: publications
research_track: multimodal
permalink: /publication/2026-11-20-paper-Future-OPSD
excerpt: "Future-OPSD trains vision-language models to anticipate future events from unlabeled video by distilling supervision from later frames."
date: 2026-11-20
venue: "arXiv preprint"
selected_work: true
project_name: Future-OPSD
short_venue: "arXiv 2026"
authors: [Jingchen Sun, Jiaxing Zhang, Qingqiao Hu, Dingqiang Ye, Yuqi Jia, Yijun Liang, Di Fu, Yunjie Tian, Dongdi Zhao, Changyou Chen]
co_first: true
summary: "What happens next in a video? Future-OPSD compares the actual next clip with an unrelated one to teach vision-language models which cues predict the next action, without human labels."
# Original figures from https://jingchensun.github.io/future-opsd/
banner:
  wide: true
  src: /images/selected-works/future-opsd-overview.png
  width: 2400
  height: 1148
  alt: "Future-OPSD uses later video frames during training to distinguish the next action from background details."
  mobile:
    src: /images/selected-works/future-opsd-teaser.png
    width: 1174
    height: 712
paperurl: "https://arxiv.org/abs/2611.26954"
projecturl: "https://jingchensun.github.io/future-opsd/"
citation: "Jingchen Sun, Jiaxing Zhang, Qingqiao Hu, Dingqiang Ye, Yuqi Jia, Yijun Liang, Di Fu, Yunjie Tian, Dongdi Zhao, Changyou Chen. 2026. Learning Video Foresight Reasoning from Unlabeled Videos via On-Policy Self-Distillation. arXiv:2611.26954."
---
Future-OPSD trains a model to reason about what happens next using only unlabeled videos. During training, a teacher sees both the observed clip and its true continuation, while the student sees only the observed clip. Comparing the true continuation with an unrelated one helps the student focus on cues relevant to the prediction.

[Access paper]({{ page.paperurl }}){:target="_blank" rel="noopener"} · [Project page]({{ page.projecturl }}){:target="_blank" rel="noopener"}
