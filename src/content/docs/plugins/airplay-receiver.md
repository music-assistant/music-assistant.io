---
title: AirPlay Receiver Plugin
description: Make your players appear as AirPlay devices, so anything that can send to AirPlay can play on them.
pluginGroup: incoming
---

# AirPlay Receiver <img src="/assets/icons/airplay-receiver-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has the ability to add <a href="https://www.apple.com/au/airplay/" target="_blank" rel="noopener noreferrer">AirPlay Receiver</a> audio support to any MA player.

> [!NOTE]
> This plugin is still in an early stage of development. Functionality is limited and bugs may occur
    
## Features

- Allows any MA player to appear as an AirPlay device in other applications which support AirPlay
- Any MA player can be exposed including groups

## Configuration

1. Add the plugin via **Settings → Music → Add a music source**. The plugin only needs to be added once.
2. The setup asks which players should appear as an AirPlay device (**Connected players**). Each selected player is advertised as its own AirPlay receiver, and the audio always plays on the player whose receiver you picked in the sending app. The selection can be changed later in the plugin settings. A player can also be added or removed with **Enable AirPlay Receiver on this player** under [Audio Sources](/settings/individual-player/#audio-sources) in its own settings.
3. Optionally change **Advertised device name**, which controls how the receivers are named after their player: `Player name | Music Assistant` (the default), `Player name only`, or `Music Assistant | Player name`. Renaming a player renames its receiver.
4. If the sound comes after the picture when you AirPlay a video, raise **Lip sync correction** (advanced) for that player. The sound then plays that many milliseconds earlier. Start at 500, and go up or down until sound and picture match. The maximum is 700, so a player that lags further behind stays a little late. Saving a new value disconnects the device that is playing to that player, so start the video again.

## Known Issues / Notes

- To use AirPlay, all devices must be connected to the same network
- Due to buffering a delay of approximately 5 seconds is normal when playing, pausing and resuming
