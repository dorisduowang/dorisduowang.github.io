---
layout: page
title: Calculation Tools and Supply Chain Performance
description: Do AI suppliers and retailers earn more together when both can use calculation tools?
img:
importance: 4
category: research
---

_Research Collaborator with Prof. Ozan Candogan · Agentic Supply Chain Laboratory, University of Chicago Booth School of Business · October 2026–present_

A supplier offers a contract and a retailer decides whether to accept it. Both can benefit from a deal, but a tool that helps either side evaluate a contract can also change which offers reach the table.

## Where joint profit went

I ran **60 matched pairs of sessions** with DeepSeek V4.1 Flash acting as both supplier and retailer. I matched the contract type and trading schedule across sessions. In one session per pair, both sides had access to calculation tools. In the other, neither did. I checked the settled payoffs on all 7,920 offers.

| Contract outcome                     | Without tools | With tools |
| ------------------------------------ | ------------: | ---------: |
| Offers rejected out of 3,960         |            81 |        161 |
| Share of maximum joint profit earned |         97.9% |      95.9% |

Rejections rose under both quantity discounts and two-part tariffs. I separated the shortfall from maximum joint profit into trades that never took place and trades that earned less than the maximum. Valuing each missed trade at its maximum possible joint profit, the 80 additional rejections accounted for **97% of the difference**.

This calculation measures where the shortfall occurred. Because both sides received the tools, suppliers could change what they proposed and retailers could change what they accepted. The comparison cannot isolate how a retailer would respond to an identical offer.

## Building and checking the tools

I built a solver for pricing and contracting games, implemented decision methods from 49 papers and matched published numerical examples in 31. One airline inventory calculation recommended 100 seats in one currency unit and 92 after rescaling the same monetary inputs. I traced the discrepancy to numerical precision and corrected the calculation.

In a separate set of 240 baseline sessions across five studies, I compared AI decisions with published human benchmarks. I added checks for missing rounds and incomplete trading schedules before scoring sessions.

## Earlier work on inventory coordination

I also studied how firms coordinate orders across a four-tier supply chain. I translated each firm's information and operating constraints into a decision policy. In a pilot, I varied the instructions for consulting an ordering tool while holding access fixed. Total holding and backlog costs fell on both demand paths, although the factory sometimes incurred higher costs. I therefore report what firms earn together alongside their individual decisions.
