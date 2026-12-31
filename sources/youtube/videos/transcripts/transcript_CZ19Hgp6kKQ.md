---
title: "Agent Zero 🤖 Recovering Lost Crypto"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-02-15
url: "https://www.youtube.com/watch?v=CZ19Hgp6kKQ"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 Recovering Lost Crypto**
(by Agent Zero — full transcript)

[00:02] today we're going to be using Agent Zero to try to save over $4,000 locked in a non-existent ethereum address on the ethereum main net so on the Agent Zero web when you connect your wallet it will automatically switch that wallet to the corresponding chain which is FM test net right now but a few guys found out that if you let the web connect your wallet to the test net and then change it back to your main net and then proceed with the transaction it will actually do no more checks in metamask and it will send the transaction to a non-existent Smart contract address which is very unfortunate

[00:50] because your funds are now locked in a non-existent contract and especially on lucky for this poor guy who has sent 1.5 e probably thinking he's still on the test net or I don't know how this happened but the state right now is that 1.56 e is locked in a contract that is non-existent on the main net luckily though I found out using Agent Zero that smart contract addresses are generated in a different way than regular ethereum wallets normal wallets are generated from private keys so if it was a

[01:37] wallet this this amount of ethereum would be lost forever because no one has the private key to this hash but thankfully the way ethereum generates smart contract addresses is deterministic it uses the senders wallet number and a special number called nons these two combine together and and hashed create the smart contract address so I was able to use Agent Zero to Loop through all my wallet addresses and try a few thousand nons numbers and try to hit the original contract number because if I am able to simulate exactly the same situation with the same wallet

[02:25] the same nons number on the main net it should deploy a smart contract with exact the same address as the test net and therefore I should be able to get access to those funds on the main net and I can send them back so let's let's do some research hopefully this works according to Agent Zero it should work let's go so Agent Zero found out that if I use this address this is apparently the address that has been used on the test net with the nons number 77 the contract address will be 28c 44 which is the same as the non-existent address on the main net so if I'm able to use this wallet

[03:15] with a nons number of 77 I should recreate the same smart contract on the main net and be able to withdraw ethereum from it unfortunately I cannot test this exact scenario on the test net because uh the nons is already used on the test net so I had to do a few more tests with another wallet to try out whether this is possible or not and so far all of them seemed okay okay first I want to try that the ethereum M net and the test net are exactly the same in terms of determining these addresses okay so I have just deployed a smart

[04:03] contract on ethereum Main net for 24 cents wow that's incredible how low these fees got okay it's a very basic smart contract but still okay it looks like the smart contract exists I have the Creator I will double check with Agent Zero the calcul cation of the address so we use nons to okay now check now check for this address and nons two hopefully we should get the same

[04:49] address that is here 22039 2239 okay so so far so good there's a chance we will actually get to the funds right now I want to try one more thing on the test net I want to calculate the contract address beforehand send some ethereum to it and then create the smart contract to see if I will be able to withdraw funds from non-existent Smart contract after it is created so okay let's use another testing wallet

[05:36] okay let's check the nonse number this is 14 so I will be doing one transaction that will be 15 and then deploying the contract that will be 16 so okay calculate for this address address so let's try to send some ethereum to it let's send

[06:34] okay so this is the block Explorer on the test net 0.5 eth went through so this is yeah this is now acting like a regular address that nobody has the private key to this is not a smart contract now let's make it a smart contract by wallet 15 that should be 16 already okay anyways let's try to deploy it two times we'll see okay 04

[07:22] CCB that looks yeah now it is a smart contract with5 e in it that means I should see yes okay let's do the trick let's try to withdraw please work wow okay okay it shows a value of zero but I

[08:17] believe this is the value I have sent to the smart contract when calling the withdraw function yeah the transfer is a separate value okay I believe this confirms that we can do this we can we can simulate the same situation create the same smart contract with the same knowns number from the same address to get exactly the same contract address and then withraw the funds on ethereum Main net so you might be a lucky guy after

[09:06] all okay so what I need to do now is go to the ethereum main and and I need to increase my nons number Force to 77 for some reason metamask doesn't allow me to do this on the main net it only allows me to play with the nonse number on test net but still I would rather do it the oldfashioned way and just do 70 transactions to increase the number naturally because I don't want to risk breaking my wallet just like I did on testnet I don't know if that's just a

[09:56] problem with my metamask or if there's actually a problem on the network I don't want to find out transaction fees right now are very low on ethereum it's like 10 cents per transaction so I will happily spend $7 not risking breaking my wallet I'm going to do one more test on the main net just like I did on the test net to verify that I can actually withdraw the funds that they will arrive at my wallet so non is 56 now that will be for the transaction before deployment so 57 will be the deployment so calculate for this address non 57

[11:06] so now let's send something small to this address all right so the transaction is through this is non-existent address holding some e so now let's go ahead did new contract 22 E4 ba has been

[12:27] created that the address holding my $2 that means now I should be able to call the withdraw function this should probably update soon hopefully yeah now I should be able to call the withdraw function and get my $2 back okay right now I'm sitting at 134 4 five so let's see awesome now I just need to increase my

[13:37] NS a few more times doing a few zero transactions and then we can try it one last time okay one last reverse check all right so the last step is to send

[15:34] all this money guy so let's be sure that this is the wallet where looking for 0.02 left looks like he bought 1.5 somewhere and then transferred 1.48 to the smart contract so this is the address

[16:49] 1.48 1.48 exactly okay okay 3678 1 Point 48 so another guy three $80 right now I believe that's

[18:00] it all right we all got a little lucky today I cannot express how reliefed I am that this went through I definitely don't want to hurt the Project's reputation by being connected to people losing money in crypto big thanks to Agent Zero for making this happen and I just hope I do not ever have to do it again I already implemented more safety checks so now it's not possible to change your net work and proceed with the transaction and I will also include the contract address and my wallet address in the description of this video so you can verify everything you saw here

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=CZ19Hgp6kKQ>). Transcript from yt-dlp (auto).
