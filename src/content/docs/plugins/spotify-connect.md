---
title: Spotify Connect Plugin
description: Put your players in the official Spotify app's device list, like a Spotify Connect speaker.
pluginGroup: incoming
---

# Spotify Connect <img src="/assets/icons/spotify-connect-icon.png" alt="Preview image" style="float: right;"  loading="lazy" />

<a href="https://connect.spotify.com/" target="_blank" rel="noopener noreferrer">Spotify Connect</a> lets you press play in the official Spotify app and have the sound come out of your Music Assistant players. With this plugin, any MA player (or group of players) appears in the Spotify app's device list, just like an official Spotify Connect speaker.

## Playback engines

The plugin runs on **Spotify Soloist**, Spotify's own playback engine for devices without a screen. Setting it up requires a Spotify **Premium** account initially in order to create a personal API key on the Spotify developer website (the setup guides you through this). Anyone connecting afterwards can use a **Free** (with Spotify ads) or Premium account. If you already use Soloist for Spotify, the plugin reuses that API key and does not ask for it again. Supported Premium accounts may receive lossless audio up to 24-bit/44.1 kHz.

> [!NOTE]
> Music Assistant may not distribute Soloist as part of its own installation, so it is downloaded from Spotify's servers on your behalf (after your consent in the setup) and updated automatically.

### go-librespot (deprecated)

go-librespot is a community-built, reverse-engineered playback engine that Spotify is phasing out. It can stop working at any moment, and it only still works for some older Premium accounts that already played through librespot or an older Spotify Connect device before. It stays available for the setups that still play through it. When it stops working for your account, re-run the setup and choose Spotify Soloist.

## Features

- Any MA player can be exposed as a Spotify Connect device, including groups
- Every connected player appears as its own device in the Spotify app, named after the player
- Playback can also be started from Music Assistant itself (from the player's source menu, or from [Live sources](/live-sources/) in the menu), which resumes your last Spotify session on the device
- Stopping playback in Music Assistant releases the device in the Spotify app; moving playback to another device in the Spotify app stops the MA player
- Crossfade and loudness normalization are configurable in the plugin settings
- With the Soloist engine you can choose how volume behaves: `Player volume only` (default, the audio always arrives untouched) or syncing the Spotify app's volume slider with the player volume
- Pausing in the Spotify app shows the player as paused. An AirPlay speaker stays connected meanwhile, so a speaker with its own source (such as an Apple HomeView) doesn't switch back to it, and you can resume from the Spotify app or the speaker. Other players stop until you resume. A player left paused goes idle after 30 seconds by default (see the note below), and pressing play in the Spotify app starts it again

> [!NOTE]
> The stream of a paused player is released by Music Assistant's own pause timeout, not by a Spotify Connect setting. It can be changed with **Stop a paused player after (seconds)** in **Settings → Players → [Playback](/settings/playback/)**. Turn on **Show advanced settings** to see it.

## Configuration

1. In Music Assistant, go to **Settings → Music**, click **Add a music source** and select `Spotify Connect`. The plugin only needs to be added once.
2. The setup walks you through the download consent for Spotify Soloist and creating the API key. `go-librespot (deprecated)` is only offered when you click **Advanced** at the bottom of the first step; a setup that already runs on it shows the choice right away.
3. The setup ends by asking which players should appear in the Spotify app (**Connected players**). Each selected player is advertised as its own Spotify Connect device, and the audio always plays on the player whose device you picked in the app. The selection can be changed later in the plugin settings. A player can also be added or removed with **Enable Spotify Connect on this player** under [Audio Sources](/settings/individual-player/#audio-sources) in its own settings.
4. Optionally change **Advertised device name**, which controls how the devices are named after their player: `Player name | Music Assistant` (the default), `Player name only`, or `Music Assistant | Player name`. Renaming a player renames its device.

> [!NOTE]
> Home Assistant players are supported but not recommended — your mileage may vary. Native Music Assistant players work best.

## Usage

1. Open the Spotify app on your phone, tablet or computer. The device must be on the same network as the Music Assistant server.
2. Start playing something, then open Spotify's device picker (the speaker icon).
3. Select the Music Assistant player by its name. The audio will now play through that player.

## Known Issues / Notes

- To use Spotify Connect, all devices must be connected to the same network. Refer to the <a href="https://support.spotify.com/us/article/spotify-connect/" target="_blank" rel="noopener noreferrer">Spotify Connect Support Article</a> for more information (Note that any reference in that article to accessing devices from different WiFi networks isn't supported)
- Depending on the player's own buffering there can be a short delay between an action in the Spotify app and hearing the result, and the Spotify app's progress can run slightly ahead of the audio. On AirPlay speakers this is about a second
- Spotify's delivered encoding and quality are not visible to Music Assistant. The signal path therefore shows the decoded PCM audio as it arrives from the playback engine (44.1 kHz/32-bit with Soloist) — not the quality of Spotify's source
- With go-librespot, the Spotify app can try to connect to a device and then give up, or a track does not play. When Spotify refuses go-librespot, the Music Assistant log shows a warning naming the device. Re-run the setup and choose Spotify Soloist instead
- In complex network setups, if playback problems are experienced, the BIND TO option in the [Audio streaming settings](/settings/core/#audio-streaming) may need to be set
- On Docker and Home Assistant installs with the Soloist engine, a Spotify Connect device can be missing from the Spotify app's device list, or hang on "Connecting". Soloist announces each device on every network the host has, including internal Docker networks your phone or computer cannot reach. See the note under [Setting up Spotify Soloist](/music-providers/spotify/#setting-up-spotify-soloist)
