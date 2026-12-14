# Week 1 — Web3, blockchain, crypto assets and wallets

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="56" height="56" class="academy-week-mark" role="img" aria-labelledby="t1 d1">
  <title id="t1">Three linked blocks</title><desc id="d1">Three blocks joined in a chain, representing the blockchain.</desc>
  <g fill="none" stroke="#37a4e3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="25" width="13" height="15" rx="3.5" fill="#9aeaf6"/>
    <rect x="25.5" y="25" width="13" height="15" rx="3.5" fill="#9aeaf6"/>
    <rect x="47" y="25" width="13" height="15" rx="3.5" fill="#9aeaf6"/>
    <path d="M17 32.5 H25.5 M38.5 32.5 H47"/>
  </g>
</svg>

<Badge type="info" text="8 parts" /> <Badge type="tip" text="100 points" /> <Badge type="warning" text="Testnet only" />

> **Core question — why does Web3 exist, and how do blockchain assets and
> accounts actually work?**

This is where Week 0's vocabulary turns into a working mental model, and the
week you first touch a wallet. It ends with you having sent a real transaction
on a test network and being able to explain what happened.

| Part | Page | Reading |
|---|---|---|
| 1 | [Why blockchain exists](./part-1-why-blockchain-exists.md) | 20 min |
| 2 | [How shared state works](./part-2-how-shared-state-works.md) | 20 min |
| 3 | [Consensus, and how chains agree](./part-3-consensus.md) | 25 min |
| 4 | [Why anyone runs the network](./part-4-incentives.md) | 20 min |
| 5 | [What crypto assets actually are](./part-5-crypto-asset-map.md) | 25 min |
| 6 | [Wallets, accounts and keys](./part-6-wallets-and-accounts.md) | 25 min |
| 7 | [Your first transaction](./part-7-your-first-transaction.md) | 45 min hands-on |
| 8 | [How it all connects: one user journey](./part-8-the-user-journey.md) | 20 min |

**Anchor Mission:** [Week 1 mission](./anchor-mission.md) · 100 points

## Essential learning path

Protect a disposable wallet and follow one transaction from confirmation to its Sepolia explorer receipt.

Use the wallet and transaction walkthroughs, then complete the Anchor Mission. Use Landscape to recognise the wider asset map.

## The arc

Each part answers the question the previous one leaves open.

```mermaid
flowchart TD
  P1["<b>1 · Why blockchain exists</b><br/><i>what problem is this solving?</i>"]
  P2["<b>2 · How shared state works</b><br/><i>what is the record made of?</i>"]
  P3["<b>3 · Consensus</b><br/><i>who decides what gets added?</i>"]
  P4["<b>4 · Why anyone runs it</b><br/><i>who pays for all this?</i>"]
  P5["<b>5 · Crypto asset map</b><br/><i>what is being tracked?</i>"]
  P6["<b>6 · Wallets and keys</b><br/><i>how do I control any of it?</i>"]
  P7["<b>7 · Your first transaction</b><br/><i>do it for real, on testnet</i>"]
  P8["<b>8 · The user journey</b><br/><i>how does this fit together?</i>"]
  P1 --> P2 --> P3 --> P4 --> P5 --> P6 --> P7 --> P8
```

## Before you start

::: warning Part 7 needs a wallet — but not yet
You install one **during** that page, and it will be a fresh wallet holding
testnet assets only. If you have not read
[Week 0 Part 4](../../getting-started/safety.md), read it before Part 6.
:::
