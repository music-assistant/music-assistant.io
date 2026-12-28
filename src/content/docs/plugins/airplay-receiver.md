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
5. Optionally switch on **Receive AirPlay 2** (advanced) to show your players as AirPlay 2 speakers. See [AirPlay 2](#airplay-2).

## AirPlay 2

By default your players appear as AirPlay 1 speakers, and an Apple device can play to only one of those at a time. With **Receive AirPlay 2** switched on you can pick several players at once in the AirPlay menu of your Apple device, also together with other AirPlay 2 speakers such as a HomePod.

- Players that use [Sendspin](/player-support/sendspin/) or [AirPlay](/player-support/airplay/) play in time with the other speakers you picked. Any other player starts a little later, so you can hear an echo when it stands within earshot of another speaker.
- When you want to play to HomePods and your players together, start the music on the HomePods first and add your players after that. Starting them all at the same moment can leave the group silent or paused.
- The Apple device chooses the audio quality, and it often sends compressed audio (AAC) over AirPlay 2. AirPlay 1 is always lossless. Leave the setting off when you play to one player at a time and want lossless audio.
- When another AirPlay 2 receiver, such as Shairport Sync, runs on the same machine as Music Assistant, your players stay AirPlay 1 speakers.
- Switching the setting on or off stops what is playing to your players over AirPlay.

## Known Issues / Notes

- To use AirPlay, all devices must be connected to the same network
- Due to buffering a delay of approximately 5 seconds is normal when playing, pausing and resuming
