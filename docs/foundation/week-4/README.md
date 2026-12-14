# Week 4 — Web3 industry, research and contribution

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="56" height="56" class="academy-week-mark" role="img" aria-labelledby="t4 d4">
  <title id="t4">A compass rose</title><desc id="d4">A four-pointed compass, representing choosing a direction.</desc>
  <g fill="none" stroke="#37a4e3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25 Z" fill="#9aeaf6"/>
    <circle cx="32" cy="32" r="4" fill="none"/>
  </g>
</svg>

<Badge type="info" text="6 parts" /> <Badge type="tip" text="100 points" /> <Badge type="warning" text="No wallet work" />

> **Core question — what does the Web3 world actually look like, and how do I
> investigate something I do not understand?**

Weeks 1–3 built the machine: state, consensus, incentives, assets, wallets,
contracts. This week is about the **industry built around it**, and about the one
skill that outlasts every specific fact in this handbook — knowing how to find
out.

| Part | Page | Reading |
|---|---|---|
| 1 | [The Web3 industry map](./part-1-industry-map.md) | 25 min |
| 2 | [Who is who, and what kind of thing is it](./part-2-who-is-who.md) | 25 min |
| 3 | [Which tool answers which question](./part-3-research-tool-map.md) | 25 min |
| 4 | [GitHub in practice](./part-4-github-in-practice.md) | 30 min |
| 5 | [AI-native building](./part-5-ai-native-building.md) | 20 min |
| 6 | [Track selection card](./part-6-direction-card.md) | 25 min |

**Anchor Mission:** [Week 4 mission](./anchor-mission.md) · 100 points

## Essential learning path

Choose tools that fit a Web3 question and explain which track capability you want to practise.

Use the tool map and the optional track previews, then complete the Track Selection Card in the Anchor Mission. Use the industry map as a reference as you encounter new actors.

## Try both tracks

Both previews are optional. Use a Registry record, a short message an account can store on chain, to see how each track approaches the same system.

- **Builder** (about 10–20 minutes once your workspace opens). Open the [Builder starter](https://github.com/Blockchain-NTU-SG/academy-builder-starter), follow its workspace setup, then find the contract in `contracts/src/Registry.sol` and the screen in `src/App.tsx`. Run `npm run dev`, open the app, and change the heading in `src/App.tsx`. Save and check which part of the screen changed. The heading edit changes the interface while the Registry keeps its on-chain records.
- **Researcher** (about 10 minutes). Consider three event observations from a fictional Registry. Account A set a record at 09:00 UTC, B set one at 09:10, and A cleared its record at 09:20. How many accounts interacted, and what additional evidence would you need to say how many currently have records?

::: details Check your reasoning
Two distinct accounts appear. To count current records, check current state or reconstruct it from a complete event history up to a specified block. Three observed events alone do not establish current state or the number of people involved.
:::

## The arc

```mermaid
flowchart TD
  P1["<b>1 · Industry map</b><br/><i>what sectors exist?</i>"]
  P2["<b>2 · Who is who</b><br/><i>what kind of thing is this?</i>"]
  P3["<b>3 · Research tools</b><br/><i>how do I check a claim?</i>"]
  P4["<b>4 · GitHub</b><br/><i>how do I show my work?</i>"]
  P5["<b>5 · AI-native building</b><br/><i>how do I build with AI, not blindly?</i>"]
  P6["<b>6 · Track selection</b><br/><i>what could I build or investigate next?</i>"]
  P1 --> P2 --> P3 --> P4 --> P5 --> P6
```

## What this week is for

Week 4 has two jobs, and they meet in the Anchor Mission.

**Recognition.** By the end you should be able to hear an unfamiliar protocol
named and place it — what sector, what kind of entity, what problem it claims to
solve — without knowing anything specific about it.

**Track selection.** Part 6 and the mission help you choose Builder or Researcher,
record the domains that interest you and identify your gaps. At the end of
Week 4, learners select Builder or Researcher for the W5–W8 Deep Dive. W9–W10
Project Work applies the capability developed in that path. The domain,
question and project idea may evolve during the Deep Dive; W9 is where the
learner scopes the Project Brief after feedback.

::: important The most transferable page in the handbook
[Part 3](./part-3-research-tool-map.md) teaches which source answers which kind of
question. Every fact in this handbook will age. That skill will not.
:::
