---
week: 4
day: 5
title: "AI-native building"
status: drafting
owner: "Director of Education"
reading_time: "20 min"
sources:
  - name: "ethereum.org — Smart contract security"
    url: "https://ethereum.org/developers/docs/smart-contracts/security/"
    label: "Reuse"
  - name: "GitHub Docs — About READMEs"
    url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
    label: "Reuse"
---

# Week 4 · Part 5 — AI-native building

You may use AI to produce your Proof of Work — code, research, data or product
work. AI-assisted work is increasingly common, and it is explicitly allowed in
the Academy. ==The responsibility for checking the result remains yours.==

::: important The Academy's principle
> **==AI-native building, not blind AI generation.==**

The difference is not how much AI you use. It is whether **you can explain what
it produced and why you agree with it.**
:::

## Learning objectives

- Apply a working loop for producing work with AI rather than prompting and hoping
- Identify where AI output must be verified before it is trusted
- Explain what to check in generated code that touches keys, funds or contracts
- Document AI assistance honestly

## Core

### The loop

The failure mode is asking for the whole thing at once, getting something
plausible, and having no idea whether it works.

```mermaid
flowchart TD
  A["<b>Problem</b><br/>what am I solving?"] --> B["<b>Scope</b><br/>what is in, what is out"]
  B --> C["<b>Spec</b><br/>what does done look like?"]
  C --> D["<b>Break into small tasks</b>"]
  D --> E["<b>Ask AI to explain</b><br/><i>or help produce one piece</i>"]
  E --> F["<b>Produce one small part</b>"]
  F --> G["<b>Verify and inspect</b>"]
  G --> H["<b>Compare with evidence</b><br/><i>or expected behaviour</i>"]
  H --> I{"Does it meet<br/>the specification?"}
  I -->|No| E
  I -->|Yes| J["<b>Commit or document</b>"]
  J --> K{"More tasks?"}
  K -->|Yes| F
  K -->|No| L["<b>Document AI assistance</b>"]
```

Two steps carry most of the value.

**"Ask AI to explain before asking it to produce."** If you cannot describe what
you want in enough detail to check the answer, you are not ready to accept the
result. Asking for an explanation first surfaces your own gaps.

**"Verify and compare."** A result that has not been checked against expected
behaviour or reliable evidence is a guess. AI is fluent, which makes wrong
answers *read* exactly like right ones.

::: chat title="A bounded AI request"
{.}
I need one small change: add a read-only Sepolia balance lookup to this dashboard. Keep the existing layout, show an error when the RPC request fails, and explain which files you would touch before editing.

{AI assistant}
I would first inspect the current data-fetching component and its RPC helper. I would change only the smallest relevant piece, then run the app and test a valid address, an invalid address and an RPC failure. I would not invent a contract address or claim the result is correct without checking it.

{.}
Before accepting it, I will inspect the diff, run those cases and verify the network and RPC details against the project documentation.
:::

The loop works across both tracks. The kind of evidence changes, but
the responsibility to inspect the result does not:

| Direction | What verification looks like |
|---|---|
| **Builder** | Generate or build → run → test → inspect the code and output |
| **Researcher** | Draft a claim → trace the source → use primary evidence → cross-check |

### What AI is genuinely good and bad at

| Good at | Unreliable at |
|---|---|
| Explaining unfamiliar code | Current facts without a live, trustworthy source |
| Boilerplate and scaffolding | Current addresses, APIs, prices, versions |
| Translating between languages | Whether a library is still maintained |
| Suggesting what to test | Security-critical logic |
| Rubber-ducking a design | Knowing what it does not know |

::: danger The specific failure mode that matters here
**==AI can confidently produce a plausible contract address, API endpoint,
package name or configuration value that does not exist or is wrong.==**

It reads exactly like the correct answer. In this field, a wrong address can send
funds to the wrong place and may be irreversible.

**Verify every address, endpoint and version against a primary source.** Current
facts need a live, trustworthy source; do not rely on a model's assumed knowledge
alone.
[Part 3](./part-3-research-tool-map.md) is that skill.
:::

::: warning This handbook is an example
The first draft of Week 1 contained a SHA-256 hash that looked completely
convincing and was **fabricated**. It sat on the page that specifically teaches
*"anyone can independently verify a hash."*

It was caught by a reviewer, and confirmed in one second by running `shasum`.

That is the whole lesson: **==plausible is not verified==**, and the check was
trivial once someone thought to run it.
:::

### Where you must inspect and test

For most code, the standard is *"can you explain what it does?"*

For **security-critical logic, do not use generated code blindly**:

| Category | Why |
|---|---|
| Wallet interactions | Can move funds |
| Signatures and approvals | Can grant standing permission — [Week 3 Part 5](../week-3/part-5-security-and-approvals.md) |
| Transactions | Irreversible |
| Contract state changes | Irreversible |
| Network and address configuration | A wrong network or address can send funds to the wrong place and may be irreversible |
| Anything touching secrets | Committed keys are compromised keys |

::: important A simple rule
**==If code can move funds, grant permissions, use secrets, or choose a network or
contract address, do not use it blindly.==**

1. Understand what that small section is supposed to do.
2. Verify addresses and configuration against primary sources.
3. Test it on testnet.
4. Ask a peer or mentor if available. If not, return to the source documentation
   and test one small part at a time.

Use established libraries instead of asking a beginner to audit cryptography.

Everything else, explain-and-move-on is fine.
:::

### Documenting AI assistance

Not a confession. A normal part of a README, and it takes three lines.

::: tip A sufficient AI disclosure
```markdown
## AI assistance

Used Claude to scaffold the data-fetching module and to explain the
Etherscan API response format. I wrote the filtering logic myself and
tested all contract interactions on Sepolia. All contract addresses were
verified against the official docs.
```
:::

That tells someone inspecting your work what was generated, what was written, what was verified,
and what was tested. It takes a minute and it makes the rest of your work more
credible, not less.

::: warning What does not work
"Built with AI" tells a reader nothing.

Neither does hiding it: anyone reading your work may ask you to explain it, and
[not being able to](../week-3/anchor-mission.md) is the actual failure, whether
or not AI was involved.
:::

::: tip Want to try vibe coding for real?
If you want a guided first build rather than starting from a blank editor,
[BuildAnything's Freshman track](https://buildanything.so/tracks/freshman) takes
complete beginners from an idea to a working decentralised app using AI as a
coding partner. It is a low-friction way to experience the full
idea → prompt → build → test → deploy loop.

It can support either track: prototype a contract or app for Builder, or turn
research into an interactive tool for Researcher. Data querying and product
thinking can support either kind of work.

**A note on Monad:** BuildAnything uses Monad as its example blockchain. Monad
is EVM-compatible, so the Solidity, wallet and smart-contract concepts you
learned in the Academy still carry over. You do not need to learn Monad first;
the track introduces it along the way.

This is optional practice, not an Academy requirement or a replacement for
Week 3.
:::

## Landscape

- **Hallucination** — confidently generating something false. The output can look plausible, so tests and source checks matter
- **Knowledge freshness** — model answers may be stale unless grounded in current, reliable sources or live tools. This matters for addresses, APIs, versions and protocol facts
- **Prompt injection** — instructions hidden in content the model reads. If your project ingests external data, hostile text may try to redirect the assistant
- **Code assistants** — Copilot, Cursor, Claude Code and similar tools. They can explain or generate code, but you still own the testing and verification
- **Agentic workflows** — AI running multi-step tasks. They can save time, but an early unverified error can be repeated through every later step
- **AI × Web3** — the sector from [Part 1](./part-1-industry-map.md). The useful question is what the chain is load-bearing for, not whether a project simply mentions AI

## Worked example

Same task, two approaches.

::: tabs
@tab Blind generation

> "Write me a Python script that tracks Uniswap trades and alerts me on large
> swaps."

You get 80 lines that look professional. Then:

- it references a package version that no longer exists
- the Uniswap contract address is **plausible and wrong**
- the event signature is from an older version of the protocol
- it has never been run

You do not know which of these is the problem, because you cannot read the code
well enough to tell. So you paste the error back, get a rewrite, and repeat.

**You end up with something you cannot debug and cannot explain.**

@tab AI-native

**Scope.** "Alert me when a swap over $100k happens in one Uniswap pool. Console
output only. Sepolia first."

**Spec.** Connect to an RPC. Watch one pool. Decode `Swap` events. Compare
against a threshold. Print.

**Explain first.** *"Explain the Uniswap V3 Swap event and what its fields
mean."* Read it. Cross-check the event definition against
[Uniswap's official documentation](https://docs.uniswap.org/).
[Part 3](./part-3-research-tool-map.md) explains why primary-source checking
matters.

**Build one piece.** Just the RPC connection. **Run it.** It works.

**Next piece.** Fetch one event. **Run it.** It fails — wrong address. You catch
it because you only changed one thing.

**Verify the address** against [Uniswap's official documentation](https://docs.uniswap.org/). Fix. Run.
Works. **Commit.**

Continue: decode, threshold, output. Each one built, run, committed.

**Document.** Three lines saying what AI produced and what you verified.
:::

::: important The difference is not AI usage — it is loop size
**==Both used AI heavily. The second person shipped something they can explain,==**
extend and debug.

The first has 80 lines they are afraid to touch.
:::

::: tip Where this actually pays off
the Deep Dive and later Proof of Work, when something breaks and you have to fix
it. Small verified steps leave you able to. A large unverified block leaves you starting
over.
:::

::: details Further exploration — optional, not assessed
- Take code AI wrote for you and ask a *different* model to review it. Disagreements are where the interesting problems are
- Practise writing the spec before prompting. Most bad output is a bad spec, not a bad model
- Read [ethereum.org — Smart contract security](https://ethereum.org/developers/docs/smart-contracts/security/) before accepting any AI-generated contract code
:::

::: details Sources and attribution
- [ethereum.org — Smart contract security](https://ethereum.org/developers/docs/smart-contracts/security/) — Reuse (CC BY 4.0), adapted
- [GitHub Docs — About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) — Reuse (CC BY 4.0), adapted
:::

## Self-check

An AI tool suggests an unfamiliar command that writes to a contract. What would you verify before using it?

::: details Answer
Look up what the command does before running it. Check that it names the Sepolia network and the contract address you expect, then identify which function it calls and what should change. Try it in a simulated environment first if you can observe the same behaviour there.
:::
