---
track: builder
week: 6
day: 1
title: "Wallet and frontend integration"
status: drafting
owner: "Education Team"
reading_time: "50 min hands-on"
points: 100
sources:
  - name: "EIP-1193 — Ethereum Provider JavaScript API"
    url: "https://eips.ethereum.org/EIPS/eip-1193"
    label: "Link"
  - name: "viem — Wallet client"
    url: "https://viem.sh/docs/clients/wallet"
    label: "Link"
  - name: "viem — simulateContract"
    url: "https://viem.sh/docs/contract/simulateContract"
    label: "Link"
  - name: "viem — Error handling"
    url: "https://viem.sh/docs/error-handling"
    label: "Link"
  - name: "React — Synchronizing with effects"
    url: "https://react.dev/learn/synchronizing-with-effects"
    label: "Link"
  - name: "Vite — Env variables and modes"
    url: "https://vite.dev/guide/env-and-mode"
    label: "Link"
  - name: "Blockchain@NTU Academy Builder starter"
    url: "https://github.com/Blockchain-NTU-SG/academy-builder-starter"
    label: "Reuse"
---

<!--
Author note: the worked example (a read-only section with
loading and error states) was run in a browser against Sepolia, including the
error state with a broken RPC URL. The task's model answer is the working app
kept with the private reviewer notes, outside the public handbook.
-->

# Week 6 · Part 1 — Wallet and frontend integration

> **Core question — how do I let a real person, with their own wallet, use my
> contract from a web page?**

Your script from [Part 3](../week-5/part-3-programmatic-contract-interaction.md)
signed with a key from `.env`. A real user will never give you their key.
Instead, their wallet signs, and your page asks it to.

The starter has four learner TODO sections. Across W6P1 and W6P2, you implement
the frontend behaviour in those sections. This Part focuses on connecting a
wallet, reading from the contract, writing to it, and keeping the user informed
while they wait.

The code below shows additions to the existing scaffold, not a replacement
`App.tsx`. Keep its current imports and merge the new import names into them;
add the state and effect inside the existing `App()` function, and replace the
section 2 placeholder rather than adding a second component or duplicate
section. The existing `src/vite-env.d.ts` already has the Vite reference line;
keep it and add the `ImportMetaEnv` interface below it.

::: tip Picture a card terminal at a café
The café's till builds the bill. The customer's own card and PIN approve it.
The till never sees the PIN, and the customer can always say no.

Where the picture stops: a card payment takes seconds. A transaction can take
much longer, and fail after it was approved. Your page has to show every stage
honestly.
:::

## The hard skill

**Connect a browser wallet to your app, read and write contract state from
the page, and show the user what is happening at every step.**

After this Part you can:

- request an account from a browser wallet and react when it changes;
- detect the wrong network and offer to switch;
- read contract data in the browser without a connected wallet;
- send a transaction through the wallet and handle every outcome.

## Core / reference material

### How the page talks to the wallet

MetaMask and similar wallets expose a **provider**: a JavaScript object that
passes a page's Ethereum requests to the wallet and its connected node. Many
wallets make it available as `window.ethereum`.

[EIP-1193](https://eips.ethereum.org/EIPS/eip-1193) is the standard browser-
wallet provider interface. It gives a page a `request({ method, params })`
entry point plus events for changes such as the selected account or chain. It
does not give the page the user's private key; the wallet remains the signer.

| You want to… | Call or listen for |
|---|---|
| Ask for the user's account | `request({ method: 'eth_requestAccounts' })` |
| Know which network the wallet is on | `request({ method: 'eth_chainId' })` |
| Ask the wallet to switch to Sepolia | `request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0xaa36a7' }] })` |
| Notice the user changed account | `on('accountsChanged', …)` |
| Notice the user changed network | `on('chainChanged', …)` |

`0xaa36a7` is 11155111, Sepolia's chain ID, written in hexadecimal.

TypeScript does not know `window.ethereum` exists until you tell it. Add this
to `src/vite-env.d.ts`:

```ts
interface Window {
  ethereum?: import('viem').EIP1193Provider
}
```

### Two clients again

| | Reads | Writes |
|---|---|---|
| **Client** | Public client | Wallet client |
| **Created with** | `createPublicClient({ chain, transport: http(VITE_RPC_URL) })` | `createWalletClient({ account, chain, transport: custom(window.ethereum) })` |
| **Needs a wallet?** | No, so reads work before anyone connects | Yes, the wallet signs |

The public client needs an RPC address in the browser. Add it to `.env` with
the `VITE_` prefix, because Vite only exposes variables with that prefix to
the page:

```bash
VITE_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

Restart `npm run dev` after changing `.env`. Only public values ever go in a
`VITE_` variable, since every visitor can read them.

### Two paths through the frontend

The page uses a public client for questions and a wallet client for
user-authorised writes. The two paths share the contract address, chain and
ABI, but they have different trust boundaries:

```mermaid
flowchart TD
  accTitle: Public and wallet client paths
  accDescr: The frontend uses a public client to ask an RPC node for blockchain state, while a wallet client asks a browser wallet to sign a transaction before sending it to the blockchain.
  F1["Frontend"] --> P["Public client"] --> R["RPC"] --> C["Chain"]
  F1 --> W["Wallet client"] --> B["Browser wallet"] --> C
```

The public client asks and can work before anyone connects a wallet. The wallet
client requests a user-authorised signature; it does not silently receive the
key or turn a rejected request into a success.

### The stages of a write

A write from a page has more ways to end than a script:

```mermaid
flowchart TD
  accTitle: Frontend write states
  accDescr: A frontend write starts idle, waits for the wallet, then either ends in rejection or receives a transaction hash, waits for a receipt, and shows success or a revert before refreshing displayed state.
  A["Idle"] --> B["Await wallet"]
  B --> C["Rejected"]
  B --> D["Hash<br/>pending"] --> E["Receipt"]
  E --> F["Success"]
  E --> G["Revert"]
  F --> H["Read again"]
```

Imagine changing your record from “Library” to “Lab”. While the wallet
asks you to sign, the page can still show “Library”. Once you have a hash,
the app can use its RPC connection to look for a receipt. If the receipt
reports success, read the record again and show the returned value. If the
write reverted, explain the failure and keep the previous record visible.

| Stage | What the user sees | How you know |
|---|---|---|
| Waiting for the wallet | "Confirm in your wallet" | You called `writeContract` and it has not returned |
| Rejected | "You cancelled" | The wallet throws a `UserRejectedRequestError` |
| Rejected by the contract | The error's name | `simulateContract` throws, as in Part 3 |
| Pending | "Pending…" and a link to the transaction | `writeContract` returned a hash |
| Success | "Saved", and the new value | Receipt `status` is `success` |
| Reverted | "The transaction reverted" | Receipt `status` is `reverted` |

After success, **read again**. The page should show the new value without the
user reloading.

### Just enough React

When a wallet connects, your page needs to remember the account and show it
to the learner. A React **component** is a function that describes one part
of a page. Its return value uses **JSX**, the HTML-like syntax you see in a
`.tsx` file. If a component needs to remember a value between redraws, it
can store that value in **state**. React's `useState` gives you the current
value and a function to update it. Calling the update function redraws the
component with the new value.

An **event handler** is a function you give React to run after an action,
such as a button click. A handler can update state as a transaction moves
from a wallet request to a pending transaction and then to a receipt.
Use `useEffect` when the page needs to subscribe to something outside React,
such as the wallet reporting a different account. Return a cleanup function
from the effect to stop listening when you no longer need the subscription.

::: details Optional practice · Change a button's response
Give this example its own page so you can practise without editing your
app. Use the same folder that contains `package.json`. Create
`connection-practice.html` there. The page points Vite to a new file under
`src`, and the element named `practice` tells React where to draw the example.

```html
<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <title>Connection practice</title>
  <div id="practice"></div>
  <script type="module" src="/src/ConnectionPractice.tsx"></script>
</html>
```

Create `src/ConnectionPractice.tsx` and paste in this code. The default
export is the component this file makes available for another file to import.
The final line starts the example on the practice page.

```tsx
import { useState } from 'react'
import { createRoot } from 'react-dom/client'

export default function ConnectionPractice() {
  const [message, setMessage] = useState('Not connected')

  return (
    <>
      <button onClick={() => setMessage('Connected')}>Connect</button>
      <p>{message}</p>
      {message === 'Connected' && <small>Ready</small>}
    </>
  )
}

createRoot(document.getElementById('practice')!).render(<ConnectionPractice />)
```

Run `npm run dev` if Vite is stopped. On the same local or private forwarded
site as your app, open `/connection-practice.html`. The page starts at
**Not connected**. Click **Connect** to see **Connected** and **Ready**.
The button changes a practice label without opening a wallet.

Change the handler to `setMessage('Checking')`, save the file, and reload
the page. After you click **Connect**, the paragraph now shows **Checking**.
The **Ready** label only appears when the stored message equals
`Connected`. Delete the two practice files when you finish. Your original
app is still available at the same URL it used before.
:::

### Browser DevTools: where errors and requests appear

Open the browser's developer tools by right-clicking the page and choosing
**Inspect** (or **Inspect Element**). The **Console** shows runtime errors and
logs. The **Network** tab shows requests the page sends, including its RPC
requests. You will use these again in [W7 Part 2](../week-7/part-2-simulation-debugging-and-tracing.md).

### Worked example: a read with loading and error states

Before touching the wallet, make section 2 show the **owner's** record. It
needs no wallet, so it works as soon as the page opens.

**`src/lib/clients.ts`** (new file):

```ts
import { createPublicClient, http } from 'viem'
import { chain } from '../../shared/contract'

// Reads go through the RPC in .env, so they work before any wallet is connected.
export function getPublicClient() {
  const rpcUrl = import.meta.env.VITE_RPC_URL
  if (!rpcUrl) throw new Error('VITE_RPC_URL is not set. Add it to .env, then restart npm run dev.')
  return createPublicClient({ chain, transport: http(rpcUrl) })
}
```

**`src/vite-env.d.ts`**, so TypeScript knows the variable exists:

```ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RPC_URL?: string
}
```

**`src/App.tsx`**: three possible states, one effect that loads, and a
section that shows whichever state you are in:

```tsx
import { useEffect, useState } from 'react'
import { BaseError, type Address } from 'viem'
import { address, abi, chain } from '../shared/contract'
import { getPublicClient } from './lib/clients'

type OwnerRecord =
  | { kind: 'loading' }
  | { kind: 'ok'; owner: Address; record: string }
  | { kind: 'error'; message: string }

function App() {
  const [ownerRecord, setOwnerRecord] = useState<OwnerRecord>({ kind: 'loading' })

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        if (!address) throw new Error('No contract address in shared/contract.ts.')
        const client = getPublicClient()
        const owner = await client.readContract({ address, abi, functionName: 'owner' })
        const record = await client.readContract({ address, abi, functionName: 'records', args: [owner] })
        if (!cancelled) setOwnerRecord({ kind: 'ok', owner, record })
      } catch (error) {
        const message = error instanceof BaseError ? error.shortMessage : String(error)
        if (!cancelled) setOwnerRecord({ kind: 'error', message })
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  // … inside the returned JSX, replacing the section 2 placeholder:
  //   <section>
  //     <h2>2. Read a record</h2>
  //     {ownerRecord.kind === 'loading' && <p>Loading…</p>}
  //     {ownerRecord.kind === 'error' && <p role="alert">Could not read: {ownerRecord.message}</p>}
  //     {ownerRecord.kind === 'ok' && (
  //       <p>Owner <code>{ownerRecord.owner}</code> says: <output>{ownerRecord.record || '(empty)'}</output></p>
  //     )}
  //   </section>
```

With the starter's shared Registry, the section shows:

```text
2. Read a record
Owner 0xE234F67EaB4638Cb6C7f93D1bfcD0bb9DCE09252 says: Hello from NTU Blockchain Builder Lab
```

Now break it on purpose: set `VITE_RPC_URL=https://example.invalid` and
restart. After a few seconds of retries, the section shows:

```text
Could not read: HTTP request failed.
```

The page did not go blank or freeze. Every network call can fail, so every
section that loads data needs all three states. The `cancelled` flag stops a
slow answer from updating the page after it has moved on.

::: tip Open the actual frontend
For local Vite, open the URL printed by `npm run dev`. In a Codespaces preview, open port 5173 in a separate browser tab and keep the port private. Use the browser profile with your disposable wallet. If the wallet is unavailable on the forwarded site, run the same branch locally and use the local Vite URL. See [Sepolia troubleshooting](../../../getting-started/testnet-troubleshooting.md).
:::

If your own Registry deployment is still blocked, use the deployed address
and ABI together from the [Starter recovery guide](https://github.com/Blockchain-NTU-SG/academy-builder-starter#resume-after-a-blocker).
Confirm the account and chain before testing the app. If an earlier task needs
evidence from your deployment, collect it separately once it is available.

## Hands-on task

Finish the starter frontend against your own contract from Part 3
(`shared/contract.ts` already points at it).

1. **Section 1, account and network.** A "Connect wallet" button. Once
   connected, show the account and the wallet's network. If it is not Sepolia,
   show a warning with a button that asks the wallet to switch. React to
   account and network changes without a reload.
2. **Section 2, read.** Show the **connected account's** record, with loading
   and error states.
3. **Section 3, write.** Let the user save a new record through their wallet.
   Simulate first, then show: waiting for the wallet, pending with a link to
   the transaction, success, and at least one failure (a cancelled signature
   or a contract error such as `EmptyRecord`). After success, section 2 shows
   the new value without a reload.

Leave section 4 for W6P2.

::: details What success looks like
- The connected account and selected network are visible. A wrong-network
  warning appears when the wallet is not on Sepolia.
- The connected account's record loads, with loading and error states.
- A write shows wallet confirmation before signing, then a pending transaction
  with an explorer link.
- After mining, the success state appears and the displayed record updates
  without reloading the page.
- At least one deliberate failure, such as a cancelled signature or
  `EmptyRecord`, is visible.
:::

**Out of scope:** UI libraries, wagmi, RainbowKit or other wallet kits,
styling beyond what the starter has, and supporting more than one network.

::: tip Use AI as a pair, not a replacement
An assistant can write a lot of React quickly. Check every stage in the table
above by actually triggering it in your browser: cancel a signature, send an
empty record, switch MetaMask to another network.
:::

## Evidence required

- A link to your commit.
- Screenshots or a short screen recording showing: the connected account and
  network, your record loaded, a pending transaction, the success state with
  the new value, and one failure state.

## Completion and revision

This Part is worth **100 points** in the Academy progression. Academy participants submit it for a binary **Complete** or **Revise** review against the criteria above. Independent readers may use those criteria as a self-check; formal points are tracked through organised Academy participation. There is no partial-score rubric.

::: details Further exploration — optional, not assessed
- Disable the Save button while the input is empty or longer than 140 bytes,
  and compare that with letting the contract reject it.
- Show the user's Sepolia ETH balance, and warn them before they try to send
  with none.
- Read about wagmi, a popular React library that wraps these steps. Which of
  the stages above does it handle for you?
:::

::: details Sources and attribution
- [EIP-1193 — Ethereum Provider JavaScript API](https://eips.ethereum.org/EIPS/eip-1193) — Link, referenced only
- [viem — Wallet client](https://viem.sh/docs/clients/wallet) — Link, referenced only
- [viem — simulateContract](https://viem.sh/docs/contract/simulateContract) — Link, referenced only
- [viem — Error handling](https://viem.sh/docs/error-handling) — Link, referenced only
- [React — Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects) — Link, referenced only
- [Vite — Env variables and modes](https://vite.dev/guide/env-and-mode) — Link, referenced only
- [Blockchain@NTU Academy Builder starter](https://github.com/Blockchain-NTU-SG/academy-builder-starter) — Reuse (MIT), the frontend completed in this Part
:::
