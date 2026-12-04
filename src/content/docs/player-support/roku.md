---
title: "Roku Media Assistant"
---

# Roku Media Assistant <img src="/assets/icons/roku-media-assistant-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Media Assistant is a utility that allows you to stream/play local and hosted media on your Roku device through Deeplinks. More information including examples and documentation can be found on the <a href="https://medievalapple.net/Media-Assistant" target="_blank" rel="noopener noreferrer">Media Assistant website</a>. This provider is contributed and maintained by [Medieval Apple](https://github.com/MedievalApple).

## Features

- Roku's are auto-detected by Music Assistant
- Play/pause using physical buttons is supported
- Audio quality is lossless 48 kHz/16-bit

## Configuration

> [!NOTE]
> Your Roku must be on Roku OS V9.1 or higher to install the Media Assistant App (The app has only been tested on a minimum of OS V13.0).

1.	Install the Media Assistant app from the Roku Channel Store or sideload it on your Roku.
- Roku Channel Store Link (https://channelstore.roku.com/details/625f8ef7740dff93df7d85fc510303b4/media-assistant)
- Sideload Link (https://github.com/MedievalApple/Media-Assistant)
- Alternatively, [Mass TV](https://github.com/kees/mass-tv) (Roku Channel Store Link: https://channelstore.roku.com/details/fc0588fb13ad2e8bd94263853acd1d60:a86872c07facb1fa2cb013fea671aa17/mass-tv) plays the same streams and is also a Music Assistant client for the TV remote (browse, search, queue). It is in the default list of apps, after Media Assistant.
2.	If you sideloaded the app, you will need to add `dev` to the Player Provider Setting in **Advanced → Roku app IDs**.
3.	On newer Roku OS versions, in order for Music Assistant to communicate with the Roku, you must ensure mobile app control is enabled. To check this, go to the Roku's settings and navigate to (Settings >> System >> Advanced system settings >> Control by mobile apps >> Network access) and check if `Network access` is set to `Enabled`

## Settings

In addition to the [Player Support Settings](/settings/player-provider/) when setting up this provider the following settings are available:

- <b>Allow automatic Roku discovery.</b> This is on by default and enables the automatic discovery of Roku devices
- <b>Manual IP addresses for discovery.</b> Add Roku devices by IP address when automatic discovery does not find them on your network
- <b>Roku app IDs.</b> The Roku apps that play Music Assistant's streams, as a comma-separated list in order of preference. Defaults to the Roku Channel Store versions of Media Assistant (782875) and Mass TV (883989). Playback goes to a listed app that is already open on the Roku; otherwise the first listed app installed on that Roku is started. If you sideloaded the app on your Roku, add ID `dev` to this list (a Roku holds one sideloaded app). With only one ID listed, that app is always the one started

Roku players use the standard [Individual Player Settings](/settings/individual-player/), including the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols). These differ on a Roku:

- <b>[Sample rates supported by this player](/settings/individual-player/#sample-rates-supported-by-this-player).</b> The rates selected by default match Roku's stated support. Higher rates may still work depending on the device
- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Some levels load faster than others depending on the Roku device, so try another if playback is slow to start

## Known Issues / Notes

- Physical buttons for skipping do not work
- Roku's do not support crossfading or gapless playback of audio themselves. While crossfade is enabled, Music Assistant sends a Roku the queue as one continuous stream by itself. If full gapless support IS DESIRED, set [Playback method](/settings/individual-player/#playback-method) to **Continuous stream** in the player's settings. A continuous stream may solve playback issues too, however the displayed time remaining will be lost


## Not Yet Supported
- Volume currently has to be controlled on the device
