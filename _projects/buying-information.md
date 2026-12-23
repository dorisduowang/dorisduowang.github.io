---
layout: paper
title: Buying Information When Its Use Is Delegated
permalink: /projects/buying-information/
description: When does helping an AI buyer choose which information to buy benefit its team? An experiment in a public goods game.
importance: 0
category: research
---

An AI agent pays for information. A program uses it to make the best decision for that agent. Does the agent know when the information is worth buying? And who else benefits when it chooses well?

[**Draft PDF**](/assets/pdf/Duo-Wang-Buying-Information.pdf) · 38 pages

## The experiment

I study these questions in a four-player public goods game. A warning can trigger penalties for all four players. One player can apply for a scarce resource that a teammate would otherwise receive. The report tells the program how losing that resource would change the teammate’s probability of triggering a warning. The buyer pays for information and a successful application. Everyone shares the consequences.

I fixed the program’s decision rule so that it always maximized the buyer’s expected earnings with the information available. I then varied what the buyer saw before ordering. Unaided buyers saw the rules and prices. A second group also saw two example totals from an unrelated problem. The gross display showed expected earnings before the report fee. The net display deducted the fee. None of these displays revealed the report itself.

I ran 624 requests each with **OpenAI GPT-6.1 Sol** (`gpt-6.1-sol`) and **Anthropic Claude Sonnet 5.5** (`claude-sonnet-5-5`). The 1,248 requests included purchase decisions and separate numerical valuations. Each of eight core problems appeared in 16 layouts per display. I compared matched choices using paired randomization tests with a Holm adjustment.

The [homepage figures](/#left-model) count both profitable reports bought and unprofitable reports declined. Claude Sonnet 5.5 returned 13 invalid answers, one unaided, one with the unrelated example and 11 with gross payoffs. GPT-6.1 Sol returned a valid choice in every case.

## Who benefited?

| Buyer             |  Unaided | Net payoffs shown |
| :---------------- | -------: | ----------------: |
| Claude Sonnet 5.5 |  9 of 64 |          64 of 64 |
| GPT-6.1 Sol       | 64 of 64 |          64 of 64 |

_Purchases in the 64 profitable assignments per buyer and display. These assignments cover four distinct profitable problems._

Claude Sonnet 5.5 made 58 better choices for itself across 127 valid pairs. It bought 55 profitable reports it had previously skipped and avoided three unprofitable purchases. **The team gained overall, but 13 of the 58 changes lowered team earnings** when both fees left the group. Information sometimes helped the buyer avoid paying for an action that would have protected its teammates.

GPT-6.1 Sol made all 192 unaided choices correctly, including those on four additional problems. It also reported the correct value in 48 separate requests. A rule that ignores price can reproduce the observed purchase choices, so the choices alone do not identify the calculation used.

## Pricing and delegation

I compare a common subsidy, report-specific prices and direct control over selected purchases. In the model, the best common subsidy induces seven purchases across eight problems. The team earns more by buying five. The reason is that the buyer and the team rank reports differently.

A platform can make the choice easier by using the price itself to indicate which reports to buy. If even that comparison takes scarce effort, the platform may gain by taking over a few decisions. These policy comparisons are theoretical. Neither model faced the proposed prices in the experiment.

[Earlier public goods experiments](/pgg-feasibility/research.html) · [Research portfolio](/portfolio/#research)
