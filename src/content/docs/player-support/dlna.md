---
title: "DLNA"
description: A description of the DLNA/UPnP Player Provider
---

# DLNA/UPnP <img src="/assets/icons/dlna-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for uPnP/DLNA based devices. This is a (somewhat) universal standard for streaming audio to supported devices. Due to the very inconsistent implementation of this protocol by manufacturers, some players will work great and others will simply not work at all or need workarounds. Other than that, if you have a device that works, you can enjoy fast local control, lossless audio support and in many cases metadata of your playing media.

> [!IMPORTANT]
> If your device also supports another protocol, such as [AirPlay](/player-support/airplay/) or [Google Cast](/player-support/google-cast/), use that instead of DLNA. Every manufacturer implements DLNA differently, so problems are common, often need device-specific workarounds, and are low priority to fix. Please don't raise an issue for a DLNA device that can play another way. If DLNA is the only option for your device and playback doesn't work, check the Music Assistant logs for clues and raise an issue with those logs attached.

> [!NOTE]
> Manufacturers build DLNA players very differently. By default, Music Assistant sends songs one at a time to a player that can queue up the next song itself, and the whole queue as one [continuous stream](/settings/individual-player/#playback-method) to a player that can't. If a player doesn't move on to the next song properly, set its **Playback method** to **Continuous stream**. If you still have problems after that, see the notes at the bottom of this page

## Features

- DLNA devices are auto detected in Music Assistant

## Configuration

1. In Music Assistant, go to **Settings → Players → Player support** and check whether `DLNA` is already listed; it is added automatically on new installs. If it is missing, click **Add player support** and select `DLNA`.
2. Your DLNA devices will be discovered automatically and will appear in the player list. Note it can take up to 5 minutes for some devices to be discovered.

If a device does not appear, work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered). A device that is still not discovered can be added manually with the `Manual device addresses` advanced setting described below.

## Settings

For information about the settings seen in the MA UI refer to the [Player Support Settings](/settings/player-provider/) and [Individual Player Settings](/settings/individual-player/) pages, including the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols). Settings that differ or are specific to DLNA are:

- <b>Manual device addresses (IP or description URL).</b> A [Player Support Setting](/settings/player-provider/) of DLNA, shown when the advanced toggle is enabled. If a device is not discovered automatically, add it manually using its IPv4 address, such as `192.168.1.50`. If the device does not respond to that, use the full description URL instead, such as `http://192.168.1.50:8080/description.xml` (this URL differs per device). A device that was switched off or unreachable is reconnected within about a minute. If players are not on the same subnet as the Music Assistant server, issues may be experienced with streaming; in that case ensure the device can reach the server on the network and double check the [Stream server settings](/settings/core/#audio-streaming)
- <b>[Playback method](/settings/individual-player/#playback-method).</b> By default, a player that can queue up the next song itself uses **Track by track, queued on the player**, and a player that can't uses **Continuous stream**. Some players say they can queue the next song but then refuse it or stop at the end of a song. Music Assistant then starts the next song itself a few seconds later. Set **Continuous stream** to avoid that pause
- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Starts on **Lossless, uncompressed** for DLNA
- <b>Replace Pause with Stop.</b> Some older uPnP players are unable to pause streamed music and ignore the command. Enable this if that occurs and a stop command will be issued for both pause and stop
- <b>Show title, artist and album on one line.</b> For a device that shows only the title of a track. With this advanced setting on, it shows `Title - Artist - Album`. It is greyed out when **Playback method** is **Continuous stream**
- <b>[Sample rates supported by this player](/settings/individual-player/#sample-rates-supported-by-this-player).</b> Rates go up to 192 kHz / 24 bit
- <b>Allow crossfades between tracks of different sample rates.</b> Should be disabled if audio glitches occur during track transitions. Only shown for players that support gapless playback. It applies while **Playback method** is **Track by track, queued on the player**, so it is greyed out on the other methods

## Known Issues / Notes

- If your device is not found, go through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered). Note it can take up to 5 mins for players to be discovered (this also applies if a device is turned back on)
- DLNA speakers cannot crossfade by themselves, so Music Assistant mixes a crossfade into the audio it sends. On a player that plays track by track that only sounds right when the player goes from one track into the next without a gap. If you hear a gap between tracks or in the middle of a crossfade, set **Playback method** to [Continuous stream](/faq/tech-info/#track-queueing) in the player's settings. A continuous stream may solve other playback issues too, however it might come with the side effect of disabling actual physical buttons and/or display of metadata on the device itself
- It is possible to group DLNA players via a [Universal Group](/faq/groups/#universal-groups) although they may not play in sync
- Although Sonos devices are strictly also based on DLNA, they created their own extra layer on top of that such as crossfade support and many other goodies. It is therefore advised to use the Sonos Player provider with Music Assistant instead of the DLNA provider. MA disables any discovered Sonos DLNA devices by default
- If the player stops, restarts or repeats part of a song, set **Playback method** to anything except **Continuous stream**, and keep [Playback quality](/settings/individual-player/#playback-quality) on **Lossless, uncompressed** (the default) or **High quality, compressed**. Each song is then sent as a complete file, which is what these players expect. The player can then also pause, resume and skip around in a song by itself, see [Pausing and seeking on the player itself](/settings/individual-player/#pausing-and-seeking-on-the-player-itself)
- Some players (e.g. JRiver Media Center, Naim NDX) do not support FLAC streams, or only support FLAC at certain quality settings (e.g. 44.1/16). If the play command fails, there is no sound, or you hear distortion, try another level of [Playback quality](/settings/individual-player/#playback-quality) in the player settings
