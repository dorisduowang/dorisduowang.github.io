---
layout: page
title: Group Stability, Punishment, and Cooperation
description: How much do people contribute when they keep the same partners or face penalties?
img:
importance: 6
category: research
---

_B.Sc. dissertation in Political Economy · King's College London · September 2024–May 2025_

In a repeated public goods game, each player can keep part of an endowment and contribute the rest to a shared fund. I asked whether people contributed more when they expected to meet the same partners again, when other players could penalize them, or when an institution enforced a rule.

## Comparing two settings

I combined online game records with laboratory data in Stata. Because the studies used different scales, I expressed each contribution as a percentage of that player's endowment. This gave me 12,059 observations to compare across settings.

I estimated a pooled regression with separate indicators for fixed partners, peer punishment and institutional enforcement, controlling for group size and round. I also checked how the estimates changed when I rescaled contributions and limited the influence of extreme values.

## Differences in the share contributed

<figure class="kcl-effects" aria-label="Adjusted differences in the share contributed, in percentage points">
  <style>
    .kcl-effects {max-width:44rem;margin:1.4rem 0 1.8rem;color:var(--global-text-color)}
    .kcl-effects .estimate-label {display:flex;align-items:baseline;justify-content:space-between;gap:.25rem 1rem;flex-wrap:wrap;font-size:.97rem}
    .kcl-effects .estimate-value {font-variant-numeric:tabular-nums;font-size:.9rem}
    .kcl-effects .estimate-row {margin:.95rem 0 0}
    .kcl-effects svg {display:block;width:100%;height:1.7rem}
    .kcl-effects .estimate-axis {position:relative;height:1.45rem;font-size:.85rem}
    .kcl-effects .estimate-axis span {position:absolute;transform:translateX(-50%)}
    .kcl-effects figcaption {font-size:.9rem}
  </style>
  <div class="estimate-row">
    <div class="estimate-label"><strong>Fixed vs. rotating partners</strong><span class="estimate-value">29.25 [27.21, 31.29]</span></div>
    <svg aria-hidden="true">
      <path d="M0 13.5H1000" stroke="currentColor" opacity=".16"/>
      <line x1="10.526%" x2="10.526%" y1="0" y2="27" stroke="currentColor" opacity=".65"/>
      <line x1="82.144%" x2="92.872%" y1="13.5" y2="13.5" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="87.508%" cy="13.5" r="5" fill="var(--global-theme-color)" stroke="var(--global-bg-color)" stroke-width="1"/>
    </svg>
  </div>
  <div class="estimate-row">
    <div class="estimate-label"><strong>Institutional penalties vs. none</strong><span class="estimate-value">1.55 [0.54, 2.56]</span></div>
    <svg aria-hidden="true">
      <path d="M0 13.5H1000" stroke="currentColor" opacity=".16"/>
      <line x1="10.526%" x2="10.526%" y1="0" y2="27" stroke="currentColor" opacity=".65"/>
      <line x1="11.951%" x2="17.254%" y1="13.5" y2="13.5" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="14.603%" cy="13.5" r="5" fill="var(--global-theme-color)" stroke="var(--global-bg-color)" stroke-width="1"/>
    </svg>
  </div>
  <div class="estimate-row">
    <div class="estimate-label"><strong>Peer penalties vs. none</strong><span class="estimate-value">−0.21 [−1.15, 0.72]</span></div>
    <svg aria-hidden="true">
      <path d="M0 13.5H1000" stroke="currentColor" opacity=".16"/>
      <line x1="10.526%" x2="10.526%" y1="0" y2="27" stroke="currentColor" opacity=".65"/>
      <line x1="7.493%" x2="12.434%" y1="13.5" y2="13.5" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="9.963%" cy="13.5" r="5" fill="var(--global-theme-color)" stroke="var(--global-bg-color)" stroke-width="1"/>
    </svg>
  </div>
  <div class="estimate-axis" aria-hidden="true"><span style="left:10.526%">0</span><span style="left:36.842%">10</span><span style="left:63.158%">20</span><span style="left:89.474%">30</span></div>
  <figcaption>Adjusted differences in percentage points. Dots mark pooled OLS estimates. Lines show approximate 95% confidence intervals using the standard errors from Table 4, column 2 of my dissertation.</figcaption>
</figure>

The largest adjusted difference was between players with fixed and rotating partners. The estimate for peer punishment was statistically indistinguishable from zero. Some combinations of group structure and penalties were rare, which limited how precisely I could estimate whether penalties worked differently in stable groups. These comparisons describe associations in the pooled sample.
