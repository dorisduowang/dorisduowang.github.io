---
layout: page
title: Team Composition and Information Aggregation
description: Do teams with the same evidence but different members agree on a host city?
img:
importance: 2
category: research
---

_Research Assistant to Prof. David Holtz · Columbia Business School · June–September 2026_

Before discussion, all four teams favored the same city. After pooling their evidence, they chose different winners in **four of five assignments of the private reports**. I compared the votes before and after discussion to see when teams diverged.

## Holding the evidence fixed

I adapted a host city selection task for teams of five Claude Haiku 4.5 agents. Each member saw a different private report. I used human survey responses to vary the members' profiles and kept those profiles separate from the evidence about the cities.

I assigned the reports to five seats in five different ways. For each assignment I ran all four teams with the same report at each seat. I recorded each member's vote before discussion, the conversation and the final vote. In all 20 pilot discussions, the final majority favored a different city from the initial majority. Repeating each team under the same assignment would help distinguish membership effects from variation across model responses.

## Measuring when a team is ready to stop

In 15 of the 20 discussions, the simulator reached its 30-message limit. A short transcript could therefore reflect the software limit even if members still had information to share. I raised the limit and ran a second pilot with teams formed from similar, diverse or randomly grouped survey profiles. All 12 teams ended discussion voluntarily.

I built a separate program to identify facts in the transcripts and reconstructed nine comparable measures for 70 human groups that also worked without a facilitator. The 12 follow-up AI teams mentioned 26.8 distinct facts per discussion on average, compared with 13.0 for the human groups. This comparison describes the two samples. It does not establish whether sharing more facts improves the decision.

[Read the experimental protocol](https://github.com/dorisduowang/group_ai_lab/blob/feature/no-facilitator-agent-study/docs/TWIN2K_GRAIL_PROTOCOL.md)
