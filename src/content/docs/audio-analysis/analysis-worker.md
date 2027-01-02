---
title: Analysis Worker
---

# Analysis Worker

[Smart Fades](/audio-analysis/smart-fades/) and [Sonic Analysis](/audio-analysis/sonic-analysis/) run machine learning on your music, which takes a strong processor and a lot of memory. An **analysis worker** is a second Music Assistant on a stronger computer in your home that does this work for your server. Your server keeps doing everything else: the library, the players and the playback.

A worker helps when your server is too small for these two, such as a NAS or a Raspberry Pi, or when analyzing slows it down.

## What you need

- A computer that meets the requirements of [Smart Fades](/audio-analysis/smart-fades/#performance-notes): an AVX2 capable CPU (or ARM64), at least 4 GB of RAM and 2 CPU cores. It does not have to be on all day
- Docker on that computer
- The worker and your server on the same home network, and on the same version of Music Assistant

## Starting a worker

A worker is the same Docker image as the server, started with `MASS_ANALYSIS_WORKER=1`. It has no library, no players and no music of its own.

```yaml
services:
  music-assistant-worker:
    image: ghcr.io/music-assistant/server:latest # <<< Must match your server (use beta if your server runs the beta)
    container_name: music-assistant-worker
    restart: unless-stopped
    network_mode: host
    environment:
      - MASS_ANALYSIS_WORKER=1
    volumes:
      - ${USERDIR:-$HOME}/docker/music-assistant-worker/data:/data/
```

- **The data folder** must be a new folder, not the one your server uses. It holds the pairing and the analysis models. The worker downloads the models the first time it starts (about 700 MB), so it needs internet access then
- **Host network mode** lets the worker find your server on the network by itself. On a bridge network, publish port 8095 and type the address of your server when you pair
- **The page of the worker** is on port 8095. If another program uses that port, set `MASS_ANALYSIS_WORKER_PORT` to a free one. To have the page listen on one IP address of the computer only, set `MASS_ANALYSIS_WORKER_BIND_IP`

## Pairing the worker with your server

1. Open `http://ADDRESS_OF_THE_WORKER:8095` in a browser
2. Pick your server from the list, or type its address. Give the worker a name and select **Send pair request**. The page now shows a code of six digits
3. On your server, go to **Settings → Music → Audio analysis** and open **Settings**. The request of the worker is there, with its name and its code
4. Check that both codes are the same, then approve the request

<img src="/assets/screenshots/analysis-worker-pair.png" alt="The page of a worker with the server it found, the address of the server, the name of the worker and the Send pair request button" style="width: 360px;"  loading="lazy" /> <img src="/assets/screenshots/analysis-worker-code.png" alt="The page of a worker after the pair request, with the code of six digits and the steps to approve it on the server" style="width: 360px;"  loading="lazy" />

The worker connects to your server by itself, now and after every restart of either of the two. A request that is not approved within 10 minutes expires; send a new one from the page.

The page of a worker has no sign-in. Keep it on your home network and do not open its port to the internet.

## What the worker analyzes

- **Smart Fades and Sonic Analysis** run on a worker. [Loudness Analysis](/audio-analysis/loudness-analysis/) and [AcoustID Lookup](/audio-analysis/acoustid/) always run on the server
- **Tracks that play** are analyzed by the worker while they play. If the worker is busy or switched off, your server analyzes the track instead, if it is powerful enough
- **Your local music** is analyzed by the worker in the background, even when nothing is playing. This scan of your [Local files](/music-providers/local-files/) starts about half a minute after the worker connects, and again every night. It stops if the worker is switched off. If no worker is connected, your server does the nightly scan instead, if it is powerful enough
- **A server that is too small** for Smart Fades or Sonic Analysis can use them once a worker is paired. Pair the worker first, then add them under **Settings → Music → Audio analysis**. Tracks from a streaming service are analyzed as they play. If the worker is off or busy with a scan, the track is analyzed the next time it plays and the worker is free
- **Smart Crossfade needs memory on the server too.** The worker does the analysis, the server mixes the transition. On a server with less than 4 GB of RAM, Smart Crossfade uses a crossfade without the analysis, which does not look at beat, key and vocals
- **Free-text search** of [Sonic Similarity](/plugins/sonic-similarity/#free-text-search-opt-in) needs a server that can run Sonic Analysis by itself

The page of the worker shows whether it is connected, which analysis runs on that computer and how many tracks it analyzed since it started.

<img src="/assets/screenshots/analysis-worker-connected.png" alt="The page of a paired worker: connected, one track being analyzed and seven analyzed since it started" style="width: 360px;"  loading="lazy" />

## What is sent to the worker

Your server sends the worker a reduced, mono copy of the audio. It does not send the title, the artist, the file name or anything else that identifies the track. The connection between the two is encrypted, and only a worker you approved gets audio.

The worker analyzes the audio in memory, sends the result back and keeps nothing. It cannot ask your server for music: it only gets what the server sends it.

## Checking and removing a worker

**Settings → Music → Audio analysis → Settings** on your server lists every worker with what it is doing: connected, analyzing or not connected. When it says the worker runs another version of Music Assistant, update the worker so both run the same version.

To stop using a worker, remove it there. The worker then shows its pairing page again.

When your server gets another address, the worker finds it again by itself if it runs in host network mode. If its page keeps saying that it has no connection, pair it again from that page and remove its old entry on the server.

## Troubleshooting

- **The page lists no servers.** The worker only finds a server in host network mode and on the same network. Type the address of your server, for example `192.168.1.10`
- **"The server answered, but did not open the connection".** Your server runs an older version of Music Assistant than the worker, or a reverse proxy in front of it does not pass WebSockets. Update the server, or use the address of the server itself
- **The worker stops right after it starts.** Its log says why. A port that is in use needs `MASS_ANALYSIS_WORKER_PORT`; an IP address the computer does not have needs another `MASS_ANALYSIS_WORKER_BIND_IP`
- **An analysis is listed with a problem on the page of the worker.** The computer does not meet its requirements, or its models could not be downloaded. Check the requirements above and the internet access of the worker
