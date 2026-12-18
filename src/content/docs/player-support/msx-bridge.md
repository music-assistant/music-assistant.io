---
title: "MSX Bridge"
---

# MSX Bridge <img src="/assets/icons/msx-bridge-icon.svg" alt="MSX Bridge icon" style="width: 70px; float: right;" loading="lazy" />

Music Assistant has support for streaming music to Smart TVs via the <a href="https://msx.benzac.de" target="_blank" rel="noopener noreferrer">Media Station X (MSX)</a> app. MSX is available on Samsung (Tizen), LG (webOS), Amazon Fire TV, Android TV, Apple TV, Xbox, and any modern web browser. This provider is contributed and maintained by [TrudenBoy](https://github.com/TrudenBoy).

> [!CAUTION]
> **Beta**
>
> This provider is currently in beta. While functional, some features may change.

> [!NOTE]
> From Music Assistant 2.11, this provider comes from the [community catalog](/settings/marketplace/#the-community-catalog) and is maintained there by <a href="https://github.com/trudenboy" target="_blank" rel="noopener noreferrer">trudenboy</a>. A server that already has it set up [installs it from the community catalog by itself](/settings/marketplace/#something-moved-to-the-community-catalog), with its settings; to add it, [enable the community catalog](/settings/marketplace/#enabling-it) first. The full documentation, and the place to report a problem, is <a href="https://github.com/trudenboy/ma-provider-msx-bridge" target="_blank" rel="noopener noreferrer">github.com/trudenboy/ma-provider-msx-bridge</a>.

## Features

- **Nothing to set up**: each TV appears as a player as soon as it connects
- **More than one TV**: several can play at once, each controlled separately
- **Browse on the TV**: albums, artists, playlists and tracks, on the screen
- **Search**: search your whole Music Assistant library from the TV
- **Control from either end**: play, pause, stop and skip work from Music Assistant or from the TV, and each keeps up with what the other is doing
- **Tidies up after itself**: a TV that has been left alone for a while drops off the player list, and comes back when you use it again
- **Player removal**: Players can be manually removed from the MA UI

## Requirements

1. A Smart TV (or device) with the <a href="https://msx.benzac.de" target="_blank" rel="noopener noreferrer">Media Station X</a> app installed
2. The TV and Music Assistant must be on the same network

### Supported Platforms

| Platform | App Store |
|----------|-----------|
| Samsung (Tizen) | Samsung App Store |
| LG (webOS) | LG Content Store |
| Amazon Fire TV | Amazon Appstore |
| Android TV | Google Play Store |
| Apple TV | App Store |
| Xbox | Microsoft Store |

## Configuration

### Setting Up the TV

1. Install the **Media Station X** app on your Smart TV from the platform's app store
2. Open the MSX app on the TV
3. Enter the start URL: `http://<ma-ip>:8099/msx/start.json` (replace `<ma-ip>` with your Music Assistant server IP)
4. The TV will connect and automatically appear as a player in Music Assistant

### Provider Settings

In addition to the [Player Support Settings](/settings/player-provider/) when setting up this provider the following settings are available:

- <b>HTTP Server Port.</b> The port for the MSX HTTP server. The default is 8099
- <b>Player Idle Timeout (minutes).</b> Unregisters an MSX player after this many minutes without activity. The default is 30
- <b>Show playback stopped notification.</b> Shows an informational notice on the TV after playback is stopped from Music Assistant. Off by default
- <b>Stream Delivery Mode.</b> How the audio reaches the TVs. MA Streamserver (the default and recommended) points each TV straight at the Music Assistant stream server. Independent sends each TV its own separate stream through a local proxy, for TVs that have trouble with the default. MA Streamserver falls back to Independent automatically when the address cannot be worked out

MSX players use the standard [Individual Player Settings](/settings/individual-player/), including the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols). Two of those are worth knowing about on a TV:

- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Set per TV, and starts on **High quality, compressed** here. **Lossless, uncompressed** is not offered
- <b>[Playback method](/settings/individual-player/#playback-method).</b> Starts on **Track by track, started by Music Assistant**, which keeps the progress of each track on the TV. **Continuous stream** stops the TV reporting track progress correctly, so leave it unless you have a reason to change it

## How It Works

Music Assistant runs a small web server of its own on port 8099. The MSX app on your TV connects to it, and that is what draws the browsing screens you see on the TV. When you play something, the TV asks for the audio and Music Assistant converts it to a format the TV can handle as it sends it.

The connection stays open both ways, so buttons pressed in Music Assistant reach the TV and the TV keeps Music Assistant up to date with where it has got to in the track.

You can check on all of this at `http://<ma-ip>:8099/`.

## Known Issues / Notes

- **Playback quality**: **High quality, compressed** (MP3) works on every TV, which is why it is the default. **Lossless, compressed** (FLAC) is lossless, but with it Music Assistant cannot tell the TV up front how much audio is coming, and some TVs will not play without that
- **Player grouping**: It is possible to group MSX players via a [Universal Group](/faq/groups/#universal-groups) although they may not play in sync
- **Network**: The TV and Music Assistant have to be on the same network. There is no way to reach a TV from outside your home
- **Idle timeout**: If a TV is switched off or the MSX app is closed, it disappears from the player list after the idle timeout, 30 minutes by default. It comes back as soon as the TV connects again
- Crossfade is not supported, because the TV does its own playing and cannot fade one track into the next
