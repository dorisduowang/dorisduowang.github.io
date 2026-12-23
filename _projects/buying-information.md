---
layout: paper
title: The Private and Team Value of a Forecast
permalink: /projects/buying-information/
description: When can helping an AI buyer value a forecast reduce the team’s expected earnings?
importance: 0
category: research
---

Four divisions share backup capacity, but one pays the entire reservation fee. A forecast can tell the paying division when the backup is unlikely to help. Cancelling saves that division money. The other three lose protection. **When can helping an AI buyer value a forecast reduce the team’s expected earnings?**

[**One-page summary**](/assets/pdf/Duo-Wang-Forecast-Overview.pdf) · [**Full paper (16 pages)**](/assets/pdf/Duo-Wang-Buying-Information.pdf)

## The experiment

I adapted the last two rounds of a public goods game into a token lottery with the same payoffs as the reservation problem. An AI buyer decides whether to pay for information. A fixed program uses it to maximize the buyer’s expected earnings. I calculate expected team earnings by adding the four divisions’ payoffs. There are no live teammates.

I ran 624 requests each for **GPT-6.1 Sol** (`gpt-6.1-sol`) and **Claude Sonnet 5.5** (`claude-sonnet-5-5`). I analyzed the 1,248 purchase and valuation requests in Python. The main comparison uses eight problems in 16 layouts each. I varied what the buyer saw, keeping prices and payoffs fixed within each problem.

The unaided display gives the inputs. The example adds two numbers from an unrelated problem. The gross display shows the expected earnings from buying and skipping, leaving the buyer to deduct the forecast price. A fourth display deducts the price as well. The [full results by display](/#left-model) count both correct purchases and correct skips.

## Which forecasts did the buyers purchase?

| Display           | Claude Sonnet 5.5 | GPT-6.1 Sol |
| :---------------- | ----------------: | ----------: |
| Unaided           |                 7 |          56 |
| Unrelated example |                 2 |          56 |
| Gross display     |                38 |          56 |

_Purchases in the same 56 cases where buying benefits the buyer and all three replies are valid for both models. Each case is one problem in one layout._

GPT-6.1 Sol chose correctly throughout, although a rule that ignores price also fits its choices. Claude Sonnet 5.5 reached the output limit 13 times, including 11 times with the gross display. I ran each prompt once and matched valid replies separately for each comparison. These comparisons are exploratory.

## Who gains from a better purchase?

To measure earnings, I matched the example and gross displays for the same problem and layout. Here I include both profitable and unprofitable forecasts and require valid replies only under these two displays. This gives 116 pairs for Claude Sonnet 5.5.

Replacing the example with the gross display raised the buyer’s expected earnings in 37 pairs, lowered them in two and left them unchanged in 77. The team gained 0.027 tokens per pair on average. Of the 37 changes that benefited the buyer, 28 helped the team and **nine reduced expected team earnings**. All nine involved the same forecast.

The reason is visible in two forecasts that each cost 0.07 tokens. One can prompt a new reservation when backup is especially effective. The other can cancel a reservation that still matters to the other divisions.

| What the forecast can change | Buyer gain | Team gain |
| :--------------------------- | ---------: | --------: |
| Add a reservation            |    −0.0294 |    +0.443 |
| Cancel a reservation         |    +0.0498 |    −0.108 |

_Expected gains in tokens from buying the forecast instead of skipping it. All nine conflicts involve the second forecast._

## Who should choose the forecasts?

A uniform subsidy changes how much the buyer pays for both forecasts by the same amount. It cannot reverse their ranking. In the model, an optimizing buyer purchases seven forecasts under the best uniform subsidy when the eight problems are equally likely. The firm would buy five, including the first forecast above and excluding the second.

Choosing forecasts directly beats the best uniform subsidy if it costs the firm less than 0.0258 extra tokens per order. If the firm can set a different price for each forecast and the buyer responds optimally, prices alone can implement the same five purchases.

[Earlier public goods experiments](/pgg-feasibility/research.html) · [Research portfolio](/portfolio/#research)
