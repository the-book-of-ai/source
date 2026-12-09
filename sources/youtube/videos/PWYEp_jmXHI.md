---
video_id: "PWYEp_jmXHI"
title: "Where to Get 24GB+ of VRAM Now That NVIDIA Pulled It?"
channel: "Kai"
speaker: null
published: 2026-11-28
url: "https://www.youtube.com/watch?v=PWYEp_jmXHI"
duration: "PT29M20S"
topics:
  - gpu pricing
  - used hardware
  - rent vs buy
  - vram
  - gpu rental
---

# Where to Get 24GB+ of VRAM Now That NVIDIA Pulled It?

## One-sentence summary

Kai argues that after a run of Nvidia supply moves in October and November 2026 closed the cheap new route to 24 GB+ cards, buyers should judge a used GPU by how many hours they will really run it and what it will resell for, not by price per gigabyte. Using Vast.ai rental prices as a benchmark, he says a purchase at about 3 hours a day is a bet that the card loses no more than about 10% of its value in a year, so he recommends renting the exact card and model for an evening before buying, and reading listings carefully because Nvidia reuses model names across different memory configurations.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–04:01]** Five supply events closed the cheap new path to 24 GB+: the RTX 3090 left Nvidia's US store on October 16, the RTX 5080 left on October 30, a 24 GB 5080 was reportedly not launching in January over memory-chip costs, a 5090 discontinuation in early 2027 was reported but is unconfirmed, and a 20–30% gaming GPU supply cut was reported on November 25. No existing cards disappeared.
- **[04:01–06:43]** Used prices rose with it. On one tracker the 3090 went from $998 in May to $1,510 (up 51%), and the 5090 from $3,588 in March to $6,150 (up 71%). Kai admits he once bought a card because he feared missing a price rise, used it about 90 minutes a day, and had to sell it eight months later.
- **[07:32–10:14]** Kai's holding-cost framing is purchase price minus resale plus power. Dividing eBay prices by Vast.ai median hourly rates gives rental-equivalent hours: about 7,550 for a 3090 ($1,510 at $0.20/hour), about 6,440 for a 4090, about 9,180 for a 5090, and about 10,200 for a 96 GB RTX Pro 6000, which he says is roughly one year of continuous rental.
- **[10:58–12:49]** At 3 hours a day, the 3090 rents for about $219 a year versus about $69 of electricity to own, so the card can lose only about 10% of its price (about $1,360 remaining after a year) before renting would have been cheaper. Kai puts the 5090 at about $620 of tolerable loss and the 4090 at about 14%.
- **[13:15–14:37]** Kai's supply case for buying now: GDDR7 chips for larger-capacity cards cost roughly three times more, and Nvidia is shipping fewer gaming cards. Over the three months before November on GPU Poet, the 5090 rose 13.2%, the 3090 rose 19.2%, the RX 7900 XTX rose 36.5%, and the Radeon AI Pro R9700 rose 43%.
- **[14:37–16:55]** The rental market moved differently from eBay. Vast.ai's 5090 median spiked from about 31 cents to 68 cents in one week and settled near 51 cents, while eBay listings swung hard (a 5090 listing fell about 11% in under a week, and the cheapest 3090 fell 24% in seven days).
- **[16:55–19:17]** Nvidia reuses names across different specs: there are at least four "5090" variants with different memory sizes and buses, and the RTX Pro 4000 family ranges from 20 GB to 24 GB. Kai recommends checking the manufacturer's spec page and confirming the device ID after install (a real 3090 reports 10DE 2204) with GPU-Z.
- **[19:17–22:05]** The rentable group includes the 3090 ($1,510 used, 20 cents per hour, about $1.38 per million tokens at 40.3 tokens/s), the 4090 (about $3.07 per million tokens by his measure), and the 5090 ($6,150 used, 67 cents per hour, about $2.49 per million). Kai says an hour of rental testing costs under a dollar.
- **[22:05–24:52]** Non-rentable cards (Radeon RX 7900 XTX, R9700, Arc Pro B70/B60, and a 24 GB Tesla P40 at about $253 on Pascal) are cheaper per gigabyte but carry software and resale risk. Unified-memory machines (Strix Halo, Mac Studio) hold more memory but cannot be upgraded or sold separately, and Kai cites an M3 Ultra that traded in at roughly a tenth of its original price.
- **[24:52–26:23]** Renting has limits: prompts run on someone else's machine, the lowest listed prices can be interrupted, and hourly rates are rising too (the 3090 median went from about 11 to 15 cents). Kai notes that always-on users, such as an agent running overnight every night, reverse the math.
- **[26:23–28:27]** Kai's decision rule: count the hours the GPU actually runs a model; under about 3 hours a day, rent; over about 12 hours a day, buy the cheapest card that passed a rented test; in between, the bet is made either way. Rent the exact model and context length for one evening first, and read the full listing name before buying.

## Concepts

- Holding cost: purchase price minus resale plus electricity
- Rental-equivalent hours as a buy-or-rent benchmark
- Resale depreciation and the 10% cushion
- Cost per million tokens by card
- Spec-name collisions across GPU variants
- Unified memory vs. discrete VRAM resale risk

## Relevance to the book

This source supports Chapter 03 (VRAM sizing, GPU selection, and buy vs. rent decisions for local inference) and Chapter 05 (testing the exact model and context length on rented hardware before committing to a build). Its prices are from late November 2026 and come from listing trackers and Vast.ai medians, and at least one figure in the opening (a $6,150 price attributed to a 3090) conflicts with later figures, so verify prices before citing.

## Transcript

The full transcript is
[`transcripts/transcript_PWYEp_jmXHI.md`](transcripts/transcript_PWYEp_jmXHI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
