---
video_id: "CZ19Hgp6kKQ"
title: "Agent Zero 🤖 Recovering Lost Crypto"
channel: "Agent Zero"
speaker: null
published: 2025-02-15
url: "https://www.youtube.com/watch?v=CZ19Hgp6kKQ"
duration: "PT18M40S"
topics:
  - deterministic smart contract addresses
  - account nonces
  - testnet and mainnet differences
  - agent-assisted investigation and scripting
---

# Agent Zero 🤖 Recovering Lost Crypto

## One-sentence summary

The developer describes using Agent Zero to help recover ether sent to a
nonexistent smart contract address on Ethereum mainnet, by finding the sender
and nonce that would recreate the same contract address and deploying a
contract there.

## Key claims

These are the developer's account and demonstrations, taken from the timed
transcript. The amounts and outcomes are his claims.

- **[00:02–01:37]** The Agent Zero website switched a connected wallet to a
  testnet, and some users switched back to mainnet and sent a transaction that
  MetaMask did not recheck, sending funds to a contract address that does not
  exist on mainnet. He says one person had 1.56 ETH locked there. Contract
  addresses are generated differently from wallet addresses, which come from
  private keys.
- **[01:37–03:15]** Contract addresses are deterministic from the sender's
  address and a nonce. Agent Zero looped through wallet addresses and
  thousands of nonces and found an address and nonce 77 that produce the same
  contract address, so deploying from that wallet at that nonce on mainnet
  should recreate the contract and allow withdrawal.
- **[03:15–05:36]** He checks that mainnet and testnet compute addresses the
  same way by deploying a basic contract on mainnet and recomputing its
  address with Agent Zero.
- **[05:36–09:06]** On the testnet, he precomputes a future contract address,
  sends ETH to it before the contract exists, deploys the contract there, and
  withdraws, which he says confirms the approach.
- **[09:06–13:37]** On mainnet he raises the nonce by sending many small
  transactions rather than editing the nonce, because he did not want to risk
  breaking the wallet, and repeats the precompute, send, deploy, and withdraw
  test with a small amount.
- **[13:37–18:00]** He verifies the target address and amounts and reports
  that the recovery succeeded, including for another affected person. He says
  more safety checks were added so the network cannot be changed before
  proceeding with a transaction, and that addresses are in the description for
  verification.

## Concepts

- Deterministic smart contract addresses
- Account nonces
- Testnet and mainnet differences
- Agent-assisted investigation and scripting

## Relevance to the book

The video is a case of an agent assisting with research, calculation, and
scripting across many trials, relating to the agents-and-harnesses discussion
in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_CZ19Hgp6kKQ.md`](transcripts/transcript_CZ19Hgp6kKQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
