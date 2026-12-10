---
title: Audio Analysis
sidebar:
  label: Overview
description: What audio analysis is, what each provider works out from your music, and when the analysis runs
---

# Audio Analysis

## What audio analysis is

Most of what Music Assistant knows about a track comes from outside the audio itself: the tags in your files, the music source it came from, and the [metadata](/metadata/) services that fill in the gaps. **Audio analysis** listens to the audio instead, and works out things that are not written down anywhere: how loud a track is, where its beats fall, what key it is in, what it sounds like, or which recording it actually is.

A [music source](/music-providers/) brings music in and [player support](/player-support/) sends it out to a speaker. An audio analysis provider sits in between and listens. Each one listens for something different, and its results are used by a different part of Music Assistant, so you choose which ones to run.

The analysis runs on your own server. Your audio is never uploaded anywhere. The only provider that talks to an online service is [AcoustID Lookup](/audio-analysis/acoustid/), and what it sends is a short fingerprint of the sound, not the audio itself.

## The providers

| Provider | What it works out | What uses it | How it is set up |
| --- | --- | --- | --- |
| **[Loudness Analysis](/audio-analysis/loudness-analysis/)** | How loud each track, radio station, podcast episode and audiobook is | [Volume normalization](/settings/playback/#volume-normalization), so everything plays at a similar volume | Built in and always on |
| **[Smart Fades](/audio-analysis/smart-fades/)** | Tempo, beats, musical key, loud and quiet parts, and where the kick drum plays and someone sings | [Smart crossfade](/settings/playback/#crossfade). The beat effects of the [Hue](/plugins/hue-entertainment/), [LIFX](/plugins/lifx-entertainment/) and [MilkDrop](/plugins/milkdrop-visualizer/) plugins, and the BPM and Key columns in track lists, also use it | Added automatically on a server with at least 6 GB of RAM and 4 CPU cores. On a smaller server, add it yourself |
| **[Sonic Analysis](/audio-analysis/sonic-analysis/)** | What a track sounds like: energy, danceability, mood, how acoustic it is, and an audio fingerprint | The [Sonic Similarity](/plugins/sonic-similarity/) plugin, mood based playlists and the waveform progress bar | Add it yourself |
| **[AcoustID Lookup](/audio-analysis/acoustid/)** | Which recording a track is, giving it a MusicBrainz identifier and ISRC | Artwork and metadata for poorly tagged tracks, and matching the same track across sources | Add it yourself. Connecting a free AcoustID account is recommended |

Each provider has its own page in this section covering what it works out, which tracks it analyses and its settings.

## Adding audio analysis

Go to **Settings → Music → Audio analysis → Add audio analysis**, which opens the [Marketplace](/settings/marketplace/) on its audio analysis, and pick the one you want.

The same page lists the providers that are set up, and is where you remove one you no longer want. Loudness Analysis is the exception: it is built in and cannot be removed.

## When analysis runs

You do not start an analysis yourself. It happens in two ways:

- **While a track plays.** A track in your library that has not been analysed yet is analysed as it plays. This is how tracks from streaming services are analysed, a few at a time as you listen to them
- **In a nightly background scan**, around local midnight, which works through the tracks from your [Local files](/music-providers/local-files/) sources, including those on a network share. Large libraries can take several nights

Each provider's page says exactly which tracks it analyses and which it skips. Loudness Analysis, for example, also measures radio stations, podcast episodes and audiobooks, and AcoustID Lookup only analyses streaming tracks if you ask it to.

A track is analysed once and the result is kept and reused every time it plays. It is analysed again when a provider is updated with an improved analysis, and some providers let you redo a single track with **Refresh item**, as their pages explain. Radio stations are the exception: Loudness Analysis measures a station every time you listen, because its volume changes from day to day.

Until a track has been analysed, Music Assistant does the best it can without it. A transition falls back to a standard crossfade, and the volume is a guess that is [corrected once the measurement is in](/faq/troubleshooting/#the-volume-changes-during-a-track). The more you play, the less often that happens.

## Checking progress

How far each provider has got is shown on [**Settings → Music → Audio analysis**](/settings/music-provider-settings/#audio-analysis). Each one has a progress bar showing **Up to date** or how many tracks are still waiting, including tracks waiting to be analysed again after an update.

The **Failed tracks** row on the same page lists any track whose analysis failed and the reason. Clearing a failure lets that track be analysed again. The **Settings** row sets how many tracks the nightly scan analyses at once. See [Analysis status](/settings/music-provider-settings/#analysis-status) for the details.

## Server requirements

Loudness Analysis and AcoustID Lookup ask little of the server.

[Smart Fades](/audio-analysis/smart-fades/#performance-notes) and [Sonic Analysis](/audio-analysis/sonic-analysis/) run machine learning on the audio, and need noticeably more CPU and memory than the rest of Music Assistant. Smart Fades needs at least 4 GB of RAM and 2 CPU cores, and on x86 a CPU with AVX2. In a virtual machine, pass the host CPU model through so the VM can see AVX2. Sonic Analysis downloads about 300 MB of model files the first time it is added.

If your server feels sluggish, remove these two providers under **Settings → Music → Audio analysis**. Turning off the feature that uses them is not enough, because a provider keeps analysing every track that plays for as long as it is set up.

## Your files are left alone

Analysis results are stored in Music Assistant's own library, not in your files. Two providers can optionally write what they find back into the files, so that other apps can use it too, and both settings are off by default:

- Loudness Analysis can write a `REPLAYGAIN_TRACK_GAIN` tag
- AcoustID Lookup can write the AcoustID, MusicBrainz and ISRC tags

Missing something you would like analysed? <a href="https://contributors.music-assistant.io/without-code/feature-requests/" target="_blank" rel="noopener noreferrer">Suggest it</a>, or <a href="https://contributors.music-assistant.io/providers/" target="_blank" rel="noopener noreferrer">build it</a>.
