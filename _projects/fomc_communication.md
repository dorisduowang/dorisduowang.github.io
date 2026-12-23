---
layout: page
title: News Coverage, FOMC Minutes, and Stock Market Volatility
description: Does the link between news and volatility hold up when the return window starts after the meeting?
img:
importance: 5
category: research
github: https://github.com/dorisduowang/fomc-media-alignment
---

_Joint research with Yuzhao (Jerry) Jin_

Across 33 Federal Open Market Committee meetings, the correlation between news similarity and stock market volatility fell **from 0.56 to 0.37** when I excluded returns from before the meeting. The articles, meeting dates and text scores stayed the same.

## Constructing the comparison

I built a Spark pipeline to process 2.4 million GDELT news records. I used TF-IDF weights and cosine similarity to compare the topics, people and organizations in news coverage with the minutes the Federal Reserve later published. Because those minutes were unavailable on the meeting date, this is a retrospective measure of how closely the news matched the discussion.

I checked the dates behind each volatility estimate and found that averaging rolling standard deviations carried earlier returns into the outcome. I rebuilt annualized S&P 500 volatility using the first five daily log returns dated strictly after each meeting. The comparison covers March 2015 through March 2019.

## How much did the choice of date matter?

The strongest correlation occurred for news two calendar days before the meeting. I compared that correlation with the largest absolute correlation across seven news dates in 20,000 permutations. The resulting p-value was 0.125. Choosing the strongest date after inspecting the data makes the apparent peak less persuasive.

For that date, a one-standard-deviation increase in similarity was associated with 3.92 percentage points higher annualized volatility. After controlling for prior volatility and the VIX, the estimate was −1.12 points (95% confidence interval −6.75 to 4.51). The estimate is too imprecise to establish an association beyond prior market risk.

The broader project calendar contains 88 meetings. The estimates above use the 33 exploratory meetings only. Later meetings are reserved for a separate validation exercise.

[Compare both windows on all seven dates](/portfolio/#fomc) · [Analysis and replication files](https://github.com/dorisduowang/fomc-media-alignment/tree/main/paper)
