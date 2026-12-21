---
video_id: "Dy-Jf_v8HFU"
title: "China Just Made Your Cheap SSDs Beat RAM for AI Memory"
channel: "Kai"
speaker: null
published: 2026-12-19
url: "https://www.youtube.com/watch?v=Dy-Jf_v8HFU"
duration: "PT28M48S"
topics:
  - local-inference
  - hardware
  - kv-cache
  - memory-hierarchy
---

# China Just Made Your Cheap SSDs Beat RAM for AI Memory

## One-sentence summary

Kai argues that Minimax's MFlashKV does not show SSDs beating RAM at being memory, but that once GPU memory fills, the practical alternative is a server evicting agent conversations and re-reading them from scratch—so the paper's striking numbers are mostly a restart-cost comparison and a price-capacity ratio rather than a speed win.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Minimax"/"MiniMax",
"MFlashKV", "MiniMax M4"); the summary uses the names as they appear in
context.

- **[00:31–02:11]** Minimax open-sourced MFlashKV on 6 December, an engine that keeps a model's working memory on roughly $1.25/GB SSDs instead of roughly $220/GB HBM. Kai says the much-quoted 14.2 ms/token result was measured at 768 sessions, where almost everything still fit in GPU memory and the SSD spent only about 1.7% of its time waiting on reads; at 1,152 sessions the all-HBM server fell from 38,800 to 2,100 tok/s because it evicted conversations and had to re-read their history from scratch.
- **[02:11–04:12]** He presents the memory pressure as real: desktop DDR5 averaged about $20.52/GB across 166 kits tracked by RAM Radar, a 64 GB kit started at $879.99, and a 2 TB Samsung 990 Pro cost $380 (about 19¢/GB). He also notes US restrictions on advanced HBM exports to China since December 2024, Huawei's Ascend 950 DT carrying up to 144 GB HBM versus 288 GB on Nvidia's GB300, and median DeepSeek coding-agent sessions holding about 5.48 GB—with one serving unit carrying 1,700–4,000 sessions, or 9.4–21.9 TB of history.
- **[04:50–07:26]** What moves to the drive is not the model: M4 has 2.74T parameters with 66B active per token, and its weights stay in GPU memory. What moves is the KV cache, the model's per-token "notes"—about 18 KB per token by one maintainer's estimate, so a median ~294,000-token DeepSeek session is roughly 5.48 GB. Kai's skepticism is that GPU memory answers in nanoseconds while the paper's own measurements put a 4 KB local-SSD read at 32.3 µs and a remote-SSD read at 65.6 µs; fetching 16 blocks from a remote drive takes 802 µs against 812 µs for a whole M4 layer across its 68 layers.
- **[07:26–09:19]** The first fix is not a faster drive but asking for less, in aligned chunks: each token's entry per layer is 256 bytes in 8-bit with one shared copy across attention heads, so 16 tokens equal exactly 4,096 bytes—one SSD page. Each layer picks only the 128 most relevant 16-token blocks (2,048 tokens) out of history using a squeezed 288-byte-per-block index kept on the GPU; about 760 blocks per layer actually come off 32 drives, or roughly 0.4 MB read per generated word, which Kai contrasts with the channel's earlier DeepSeek-on-SSD run at ~689 GB per word.
- **[10:17–12:25]** The second fix is timing: each layer picks blocks using state from two layers earlier so reads land 0.12–0.28 ms before attention needs them, but this must be trained in—feeding an untrained checkpoint dropped long-document recall from 81.8% to 70.2%, and a cruder untrained index compression took it to 32.8%; continued training recovered within 420B tokens, after which the model scored 43.48 on DeepSWE versus 40.22 for the original. The third fix lets the GPU write NVMe commands directly to the drive's doorbell register with no CPU in the path, reaching 28.2M reads/s versus a CPU-driven benchmark tool capped at 20.6M reads/s using 28–42 cores.
- **[15:04–18:38]** At 1,152 sessions, MFlashKV reached 47,600 tok/s versus the HBM server's 2,100 and a RAM-cache baseline's 38,600; at 1,920 sessions it reached 53,800. The widely quoted "11% faster than RAM" (47,600 versus 42,900) compared per-server private RAM against a single shared SSD pool with load imbalance; at equal requests per GPU the SSD version matches or edges RAM by only 1.9–4.1%, and pulls away only at 128 requests per GPU (59,100 versus 51,200). Kai adds that a GPU reaches server RAM over the same PCIe link it uses to reach an SSD, so the SSD's advantage is size, cheapness and sharing, not speed.
- **[19:33–22:53]** On economics, the 176× headline is a per-gigabyte ratio, but the paper itself leans on RAM costing 22× SSD: for one 5.48 GB session, HBM at $220/GB is $1,205.60, server RAM at $10–34/GB is $54.80–$186.32, and SSD at $1.25/GB is $6.85; scaled to 21.9 TB, RAM is $219,000–$744,600 and SSD $27,375—Minimax's own November-average estimates, not a system bill. He also cites a StorageReview test that sustained about 30,000 tok/s from flash against 17,000 from RAM after tiers filled, and notes write-endurance estimates of roughly 7.96 TB/day per drive at top load (one maintainer) or ~4.5 TB/day (Tom's Hardware), implying a 2 TB 990 Pro lasts about 151 days and a 2 TB Crucial P3 Plus about 55 days at that rate—though a home user writing ~15 GB/day would take over 200 years.
- **[24:14–27:04]** On a PC, Minimax added GPU reads from a local SSD without a network card on 10 December and lowered the ReadMe requirement to Ampere-or-newer on the 15th, alongside ROCm support and more threads. Kai says a user's fork ran on an RTX 4080 with a Maxio SSD and on eight Radeon AI Pro R9700 cards with a Crucial P3 Plus, producing bit-identical output across 184,893 blocks. The locally useful part is save/restore: a user saved a 1M-token session (~14.4 GB file) in 7.1 s and restored it in 6.1 s, versus ~244 s to read a million tokens fresh, while 500k tokens reused from memory took 36 ms—so the SSD loses to RAM but beats restarting by roughly 40×.

## Concepts

- KV cache as per-token per-layer "notes"
- MFlashKV: paging KV history to SSDs while weights stay in GPU memory
- Memory tiering and overflow (HBM → host RAM → SSD)
- Look-ahead prefetching and block-granular retrieval
- NVMe command submission from the GPU
- RDMA / shared storage pool versus per-server private memory
- Write endurance (DWPD) and force-unit-access
- Session checkpointing and save/restore for local inference

## Relevance to the book

For local inference and hardware sizing, the lesson is that capacity and bandwidth are separate budgets and the cheap one is usually capacity. In this design the model weights never leave GPU memory—only the conversation's KV cache is tiered—so the sizing question becomes how much history must stay resident, which for long agent sessions is much larger than the weights of a small model. The bandwidth arithmetic (4 KB reads at 32.3 µs local and 65.6 µs remote against nanosecond GPU memory, and a naive 16-block fetch at 802 µs) is a concrete test for any offload scheme: count bytes read per token, check whether reads overlap compute, and check whether the CPU is the bottleneck. At home the same logic reduces to a save/restore habit—about 36 ms from memory, ~6 s from SSD, ~4 minutes from scratch—so parking long conversations is useful while treating an SSD as a replacement for memory bandwidth is not.

## Transcript

The full transcript is
[`transcripts/transcript_Dy-Jf_v8HFU.md`](transcripts/transcript_Dy-Jf_v8HFU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
