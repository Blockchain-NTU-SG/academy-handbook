---
title: Sepolia troubleshooting
---

# Sepolia troubleshooting

## Wallet and network

- Switch to **Ethereum Sepolia** (chain ID **11155111**) and select your disposable test account. Check the account and network again after reconnecting or switching browser profiles.
- For a Builder frontend, open the app itself in the browser that has your wallet extension. Unlock the wallet, check that the extension can access that site, and reload. For a private Codespaces port, open it in a separate browser tab. Try the supported local setup if injection fails.
- Compare the connected address, deployment address and selected chain with the Sepolia explorer. After redeployment or a contract change, confirm your app uses the intended address and matching ABI. Reload the app after updating its configuration.

## Test ETH, test USDC and RPC

- **Test ETH pays gas.** Check the receiving address and chain. Choose a free option from the [Ethereum Sepolia faucet list](https://ethereum.org/en/developers/docs/networks/#sepolia). Respect cooldowns or try another listed faucet. A faucet needs your public address. Keep recovery phrases and private keys private and skip any path that requires payment.
- If an activity uses **test USDC**, check the contract address and token balance on Sepolia. ETH and USDC balances serve different purposes. [Circle's testnet faucet](https://faucet.circle.com/) lists its supported networks and conditions.
- If a request times out or returns a rate-limit error, retry later or switch to another free Sepolia endpoint. Browser RPC settings must use a public URL. Keep credential-bearing RPC URLs in your local script settings.

## Transaction and verification status

- **Pending:** Look up the hash on the Sepolia explorer and check your wallet activity. Wait for a receipt before assuming the write succeeded or submitting it again.
- **Reverted:** The chain included the transaction, and execution failed. Look at the revert reason if available. Check the caller, inputs, balance or allowance, and contract state before trying again.
- **Explorer source verification:** First confirm the deployment succeeded. Then check the address, compiler version, optimisation settings and constructor arguments. Record the deployment hash separately from the source-verification status.

## Keep working during an outage

Practise the same action in Remix VM or run the existing Foundry tests where applicable. Mark that evidence as local or simulated. Use supplied receipts to practise reading evidence and label them as supplied. Keep a note of the missing Sepolia transaction or verification, then return to the task and add its actual evidence when the service is available.
