---
track: builder
week: 7
day: 3
title: "Security engineering"
status: drafting
owner: "Education Team"
reading_time: "45 min hands-on"
points: 100
sources:
  - name: "Solidity documentation — Security considerations"
    url: "https://docs.soliditylang.org/en/latest/security-considerations.html"
    label: "Link"
  - name: "OpenZeppelin Contracts — ReentrancyGuard"
    url: "https://docs.openzeppelin.com/contracts/5.x/api/utils#ReentrancyGuard"
    label: "Link"
  - name: "OpenZeppelin Contracts — Ownable"
    url: "https://docs.openzeppelin.com/contracts/5.x/api/access#Ownable"
    label: "Link"
  - name: "Foundry Book — prank cheatcode"
    url: "https://getfoundry.sh/reference/cheatcodes/prank"
    label: "Link"
  - name: "Blockchain@NTU Academy Builder starter"
    url: "https://github.com/Blockchain-NTU-SG/academy-builder-starter"
    label: "Reuse"
---

# Week 7 · Part 3 — Security engineering

Imagine your club posts its next meeting time on a noticeboard. Anyone
should be able to read the notice. Only the designated editor should be
able to change it. If an ordinary reader tries to change the time, the
notice should stay as it was.

This is an **access control** rule. In [Part 1](./part-1-testing-contract-behaviour.md)
you tested how a function behaves. Here you will also vary who calls it.
Write tests that distinguish a permitted change from one that should be
rejected, then make the contract enforce that distinction.

## The hard skill

**Turn a security property into a test you can run again after a change.**
You will read the starting implementation, observe where it falls short of
the expected behaviour, then make a focused change and check the rest of
the tests. The same approach helps when you review approvals, admin
permissions or calls to other contracts.

## Core / reference material

### Five questions for every function

Go through the contract one function at a time and ask:

1. **Who can call this?** Anyone, only the owner, only one account? Is that
   check actually in the code, or only in the comment?
2. **What does it change?** Which state, and whose?
3. **Does it send ETH or call another contract?** If so, what has already
   changed when that call happens, and what has not changed yet?
4. **What does it trust?** An input, a caller, another contract, a price?
5. **What if it runs twice, or in the middle of itself?**

Most beginner-level weaknesses fail one of these questions.

### Common weaknesses

| Weakness | What goes wrong | Usual defence |
|---|---|---|
| Missing access control | A function meant for the owner, or for one account, can be called by anyone | Check `msg.sender` before doing anything; an `Ownable`-style pattern |
| Unsafe external call (reentrancy) | The contract sends ETH or calls out *before* updating its own state, so the receiver can call back in while the old state is still there | Checks-effects-interactions; a reentrancy guard |
| Approval and permission misuse | A contract can move more than the user meant, or keeps a permission after it should end | Approve exact amounts; revoke when done ([Week 3 Part 5](../../../foundation/week-3/part-5-security-and-approvals.md)) |
| Missing input validation | Zero amounts, empty values, the zero address or huge numbers are accepted | Reject bad input at the top of the function |
| Over-powered admin functions | The owner can do far more than users expect, such as move everyone's funds | Keep admin powers small, visible and documented |

### Reentrancy and execution order

**Reentrancy** happens when a contract calls external code before finishing its
own state update, and that external code calls back into the original function
while the old state is still visible. The callback can repeat an action that
the first invocation has not yet marked as complete.

```mermaid
flowchart LR
  accTitle: Checks-effects-interactions and reentrancy
  accDescr: The unsafe order makes an external callback see old state and repeat an action; the safer order checks inputs, updates state, and only then calls external code.
  subgraph U["Unsafe order"]
    U1["check"] --> U2["external call"] --> U3["callback re-enters"] --> U4["old state still valid"] --> U5["repeated action"] --> U6["state update too late"]
  end
  subgraph S["Safer pattern"]
    S1["checks"] --> S2["effects"] --> S3["interactions"]
  end
```

### Checks, effects, interactions

A function that sends ETH or calls another contract should do things in this
order:

1. **Checks:** validate the caller and the inputs.
2. **Effects:** update your own state.
3. **Interactions:** only then send ETH or call another contract.

Why the order matters: sending ETH to a contract runs that contract's code.
If your state is not updated yet, that code can call your function again, and
your function still sees the old state. Checks-effects-interactions reduces
this class of reentrancy risk; it does not solve every reentrancy or external-
call risk automatically.

Picture a cash machine that hands out the money first and only then updates
your balance. If you could press "withdraw" again while the notes are still
coming out, it would pay you again from the same balance. Where that picture
stops: a person cannot do this at a real machine, but a contract can call back
within the same transaction, in a fraction of a second.

### Assumptions are not guarantees

A comment saying `/// only the owner can call this` is an assumption. A line
that reverts when `msg.sender != owner` is a guarantee. Reviewers trust the
second, not the first. The same goes for "users will only send small amounts"
or "nobody will call this from a contract".

### Checking permitted and rejected behaviour in Foundry

A security test should describe the rule you want the contract to enforce.
For example, suppose a membership form accepts names up to 40 characters.
Test that a 40-character name is stored and a 41-character name is rejected.
Check that the rejected attempt leaves the previous name intact. A function
that rejects every name would pass the second test alone.

For a caller rule, use Foundry's `vm.prank` to make the next contract call
come from the address named in your test. If the call should be rejected,
use `vm.expectRevert` to let Foundry know you expect the call to stop without
applying its changes. Read the record afterwards to confirm the result.
Keep these tests after the change so a later edit that breaks the rule can
be caught. Tests kept for that purpose are called **regression tests**.

::: details Landscape — tools and libraries you will hear about
- **Static analysers** such as [Slither](https://github.com/crytic/slither)
  scan code for known weakness patterns automatically. They find candidates;
  a person still has to check each one.
- **OpenZeppelin Contracts** provides tested building blocks, such as
  [`Ownable`](https://docs.openzeppelin.com/contracts/5.x/api/access#Ownable)
  for owner checks and
  [`ReentrancyGuard`](https://docs.openzeppelin.com/contracts/5.x/api/utils#ReentrancyGuard)
  for blocking callbacks. Using them is common practice. Understanding what
  they protect against is what this Part is about.
- **Audit contests**, where many reviewers search one codebase for bugs for
  rewards, are where many security researchers start.
:::

## Hands-on task

The Starter includes a local notice registry for this exercise. The opening
notice says **Meet at 6**, and everyone can read it. Editing starts disabled
for every caller. Your change should allow the designated editor to change
the notice while keeping everyone else's attempts from changing it. The
fixture uses no wallet, public RPC or deployment.

1. **Run the baseline.** Open the [Starter's W7P3 instructions](https://github.com/Blockchain-NTU-SG/academy-builder-starter#open-the-w7p3-defensive-security-lab)
   and use a fresh clone so your existing Builder work stays in its own
   folder. Run `npm run lab:security`. You should see one test pass. It
   checks that a reader can see the opening notice and that the editor is
   recorded. Open `contracts/src/NoticeRegistry.sol` and find
   `updateNotice`. It currently stops with `UpdatesDisabled`, even when
   called by the editor.
2. **Write the checks.** Add tests in
   `contracts/test/NoticeRegistry.t.sol` using the editor and reader
   accounts already set up there. Check that the editor can change the
   notice to **Meet at 7** and read it back. In a separate test, check that
   the reader's attempt is rejected and the opening notice stays the same.
   Run `npm run lab:security` again and save the output. The editor test
   should fail on the existing disabled implementation. A reader test
   that checks only for a revert and unchanged state may already pass.
3. **Implement the editing rule.** Change `updateNotice` so it checks the
   caller and lets the editor store the new notice. Keep the public reads
   working. The starting function marks itself `pure` because it does
   not read or write state. Remove that marker when you make the function
   update the stored notice, and give the incoming string a name so the
   function can use it. Run `npm run lab:security` and then `forge test`.
   The editing and rejection checks, the original read test and the
   Starter's Registry tests should all pass.
4. **Explain what the tests establish.** Name who can read and who can
   edit. Explain why testing both callers matters and give one limit of
   your change. For example, the fixture has a fixed editor and does not
   cover what happens if the club needs to replace that person.

## Evidence required

In the same W7P3 submission, include your tests and the focused change to
the fixture, either as a diff or a commit link. Show the editor test failing
before your change and the complete `forge test` result afterwards. Include
your short explanation of the rule, what the tests demonstrate and one limit.

## Completion and revision

This Part is worth **100 points**. Mark **Complete** when the learner can
explain the caller rule and their evidence shows that the editor can
change the notice, a reader's attempt is rejected without changing it, and
the original tests pass. Use **Revise** for a material gap, such as a test
that only checks that every call fails. Independent readers can use the
same criteria to check their work. Cohort participants submit through WCB.

::: details Further exploration — optional, not assessed
Read the [Solidity security considerations](https://docs.soliditylang.org/en/latest/security-considerations.html)
to see how the questions above also apply to contracts that make external
calls.
:::

::: details Sources and attribution
- [Solidity documentation — Security considerations](https://docs.soliditylang.org/en/latest/security-considerations.html) — Link, referenced only
- [OpenZeppelin Contracts — ReentrancyGuard](https://docs.openzeppelin.com/contracts/5.x/api/utils#ReentrancyGuard) — Link, referenced only
- [OpenZeppelin Contracts — Ownable](https://docs.openzeppelin.com/contracts/5.x/api/access#Ownable) — Link, referenced only
- [Foundry Book — prank cheatcode](https://getfoundry.sh/reference/cheatcodes/prank) — Link, referenced only
- [Blockchain@NTU Academy Builder starter](https://github.com/Blockchain-NTU-SG/academy-builder-starter) — Reuse (MIT), the `NoticeRegistry` practice fixture
:::
