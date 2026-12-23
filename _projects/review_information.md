---
layout: page
title: Review Preferences and Judgment Accuracy
description: Do readers prefer the reviews that best help them judge quality?
img:
importance: 3
category: research
---

_Research Assistant to Prof. Ayelet Fishbach · University of Chicago Booth School of Business · June 2026–present_

If a platform shows readers the reviews they ask for, will it help them choose the better product? I compared evidence on the reviews people chose with evidence on how accurately readers judged pairs of videos.

| Decision               | Evidence                                                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Which review to read   | 194 of 294 readers (66%) chose a positive review.                                                                                |
| Which video was better | In a separate study, 449 readers averaged 3.10 correct choices out of five with negative reviews and 2.85 with positive reviews. |

The studies compare two groups of readers. The results cannot tell us whether the particular people who preferred positive reviews would have benefited most from seeing negative ones.

## Checking the comparison

I reconstructed the samples for three preregistered studies with 977 participants in Python and independently audited **19 reported results** in R using the raw data and study materials. I worked without the authors' analysis scripts.

The accuracy experiment gave each reader two scores, one for each kind of review. I noticed that the reported test treated these scores as independent. I paired the scores by reader and ran an additional test. The advantage for negative reviews persisted, with a mean difference of 0.25 correct choices out of five (paired t = 3.56, 448 degrees of freedom).

## Checking the text measures

I also rescored 468 reviews with VADER and estimated multilevel models. The rounded sentiment averages agreed with the manuscript, but several test statistics differed. I documented which discrepancies affected the interpretation and which required more information about scoring or estimation.
