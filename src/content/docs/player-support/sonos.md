---
title: "Sonos"
---

# Sonos <img src="/assets/icons/sonos-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for Sonos devices. There are two providers available: "Sonos" for modern (S2) devices and "Sonos S1" for the older S1 generation. If your speakers use the current Sonos app they are S2.

## Features

- Sonos devices are auto detected by Music Assistant
- Sonos devices from the same series (S1 or S2) will play in sync when grouped
- Sonos devices can optionally be grouped with AirPlay devices
- A stereo pair or a home theater set made in the Sonos app is one player. For S2 devices it is shown with the layout of its speakers. See [Create a Stereo Pair](/faq/how-to/#create-a-stereo-pair)
- The Sonos Arc, Arc SL, Arc Ultra, Beam (Gen 2) and Beam Ultra play 5.1 and 7.1 music in surround, see [Surround Sound](#surround-sound)

### AirPlay Functionality

Many Sonos devices support the AirPlay 1 <a href="https://en.wikipedia.org/wiki/Remote_Audio_Output_Protocol" target="_blank" rel="noopener noreferrer">RAOP</a> protocol and this enables very useful functionality within Music Assistant. <a href="https://support.sonos.com/en-au/article/stream-airplay-audio-to-sonos" target="_blank" rel="noopener noreferrer">Sonos's AirPlay guide</a> lists which devices are AirPlay capable.

If the Sonos device is grouped with an AirPlay device, or if the default [output protocol](/settings/individual-player/#output-protocols) is changed to `AirPlay`, then the AirPlay protocol will be used for playback. Other Sonos players can be synced with this player: those with AirPlay join it over AirPlay, and those without it over the native Sonos protocol. This means it is possible to play the same audio in perfect sync to a combination of AirPlay and Sonos speakers.

> [!NOTE]
> If, as a result of grouping, a switch is required to the AirPlay protocol then a small silence due to the stream restart is to be expected.

### Surround Sound

A Sonos Arc, Arc SL, Arc Ultra, Beam (Gen 2) or Beam Ultra can play music that is in 5.1 or 7.1 in surround. Open the Sonos section on the [Output protocols](/settings/individual-player/#output-protocols) page of the soundbar and set **Output channel mode** to `5.1 surround`. Each channel then plays on its own speaker of the home theater set you made in the Sonos app. A soundbar without surround speakers plays the surround channels itself.

- The soundbar plays surround in one format only, Dolby Digital Plus. Music Assistant sends surround music in that format at 1024 kbit/s, so it is not lossless, whatever [Playback quality](/settings/individual-player/#playback-quality) is set to
- Stereo music plays at the level of **Playback quality**, and the soundbar spreads it over its surround speakers itself
- Leave **Playback method** on **Track by track, queued on the player** and **Playback quality** on **Lossless, compressed**. Both are the defaults. With **Continuous stream** everything plays in stereo, and at the other levels of **Playback quality** a surround track can still play in stereo
- In a group the soundbar plays in stereo, like the other speakers. Radio stations and live sources are stereo too
- Of these soundbars only the Beam (Gen 2) has been tested with it

See [Surround Sound](/settings/individual-player/#surround-sound) for what else applies to surround music.

#### Dolby Atmos

These soundbars decode Dolby Atmos themselves. To send them a Dolby Atmos file from your own music files exactly as it is, pick `Dolby Atmos` under **Audio passthrough**. You find it below **Output channel mode**, once that is set to `5.1 surround`.

- It applies to files with Dolby Atmos in Dolby Digital Plus, in a folder, on a connected drive or on an SMB or NFS share
- These tracks play without [DSP](/dsp/), volume normalization and crossfade, as Music Assistant does not change their sound
- An Atmos track that is not passed through plays in 5.1, like other surround music. That goes for music from a streaming service or from a WebDAV or cloud drive, and for a soundbar that plays in a group

## Configuration

1. In Music Assistant, go to **Settings → Players → Player support** and check whether `Sonos` is already listed; it is added automatically on new installs. If it is missing, click **Add player support** and select `Sonos`.
2. If you have devices from the older S1 generation, the `Sonos S1` provider is never added automatically. Click **Add player support** and select `Sonos S1`.
3. Your Sonos devices will be discovered automatically and will appear in the player list, usually within a minute.

If a device does not appear, work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered).

## Settings

In addition to the [Player Support Settings](/settings/player-provider/) when setting up this provider the following settings are available:

- <b>Manual IP addresses for discovery.</b> In normal circumstances Music Assistant will automatically discover all players on the network using multicast discovery (mDNS/UPnP, [explained here](/faq/networking/)). In the case of special network setups, or when issues are encountered with one or more players not being discovered, IP addresses can be manually added here. This setting is not recommended for normal use. Also, if players are not on the same subnet as the Music Assistant server, issues may be experienced with streaming; in that case ensure the players can reach the server on the network and double check the base URL configuration of the [Stream server in the settings](/settings/core/#audio-streaming)

The Sonos S1 provider has two further settings:

- <b>Enable network scan for discovery.</b> Off by default. Scans the network for players instead of waiting for them to announce themselves. Try it if some of your S1 players are not found automatically, though it should not normally be needed
- <b>Household ID.</b> The ID of your Sonos S1 system. It is detected automatically when left empty, so only fill it in if you have a reason to

In addition to the [Individual Player Settings](/settings/individual-player/) and the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols), the Sonos players have the following settings:

- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Starts on **Lossless, compressed** for Sonos (S2) speakers and on **Lossless, uncompressed** for Sonos S1 speakers. With **Playback method** on **Continuous stream** and a lossless level, the speaker shows Music Assistant instead of the track that plays. At **High quality, compressed**, a Sonos (S2) speaker shows each track, about ten seconds after it starts. On a Sonos (S2) speaker, **Lossless, compressed** plays 24 bit music in 24 bit on the models that support it. **Lossless, uncompressed** always plays in 16 bit there, even if the music is 24 bit
- <b>[Playback quality for radio](/settings/individual-player/#playback-quality-for-radio).</b> Starts on **Follow the station**. A Sonos (S2) speaker shows the title of what a station plays when the station is sent compressed, and the name of the station when it plays at a lossless level. With the default, nearly every station shows its titles
- <b>[Playback quality for live sources](/settings/individual-player/#playback-quality-for-live-sources).</b> Starts on **Lossless, uncompressed**. On Sonos (S2) speakers that plays live sources such as Spotify Connect and the AirPlay Receiver about a second behind the source. **High quality, compressed** is almost four seconds behind, and **Lossless, compressed** is a few seconds behind too. Pick **High quality, compressed** if live sources do not play reliably
- <b>Allow crossfades between tracks of different sample rates.</b> Should be disabled if audio glitches occur during track transitions. It applies while **Playback method** is **Track by track, queued on the player**, so it is greyed out on the other methods

You can pause, resume and skip around in a song from the Sonos app or the buttons on the speaker, not just from Music Assistant. For this to work, **Playback method** must be **Track by track, queued on the player**, which is the default for Sonos. It works at every level of [Playback quality](/settings/individual-player/#playback-quality).

With that playback method, a [group player](/faq/groups/#group-players) or a [temporary group](/faq/groups/#temporary-sync-group) also plays on when the speaker that leads it leaves the group. With **Continuous stream**, the music stops for a moment and then carries on where it was.

You can also take the leading speaker out of a group in the Sonos app. With **Track by track, queued on the player**, the other speakers play on in the same way.

If you use **Continuous stream**, pausing and resuming from the Sonos app still works at the lossless levels, but you can only skip around in a song from Music Assistant.

When Music Assistant has stopped the queue, for example after a long pause, press play on the speaker or in the Sonos app and the queue carries on from where it stopped.

This applies to the Sonos (S2) provider. See [Pausing and seeking on the player itself](/settings/individual-player/#pausing-and-seeking-on-the-player-itself) for more.

Sonos (S2) players have a [sample rates setting](/settings/individual-player/#sample-rates-supported-by-this-player) with 44.1kHz and 48kHz at 16 or 24 bits, where older models are limited to 16 bits. Everything is selected by default. Sonos S1 players have no such setting and play 44.1kHz and 48kHz at 16 bits.

A Sonos speaker that Music Assistant can also reach another way, over AirPlay for example, shows a section for each protocol on its [Output protocols](/settings/individual-player/#output-protocols) page. The settings above are the ones in the Sonos section, and the other protocol carries its own separate set, which is why the available settings can look different from one speaker to the next.

## Known Issues / Notes

- Issues have been reported with the Sonos Arc and Unifi networking equipment. If you have problems, ensure `Multicast DNS` and `IGMP snooping` are turned ON in your UniFi network settings. These are router settings that control the announcement messages speakers use to be discovered; see [Networking Basics](/faq/networking/) for an explanation and a full checklist
- Issues have been reported with playback not starting on the `Sonos Connect Amp` and `Play:1`. If this is encountered then set [Playback method](/settings/individual-player/#playback-method) to **Continuous stream** in the individual player settings
- S1 and S2 devices cannot be grouped together in the same Sync Group. S1 and S2 devices can be grouped via a Universal Group but will not play in sync
- In a group, one speaker leads: it gets the audio from Music Assistant and sends it on to every other speaker in the group. Where you can, let a wired speaker lead, because the leader carries far more traffic than the other speakers. That is the speaker you join the others to, or in a [group player](/faq/groups/#group-players) usually the first speaker in it
- Using the Sonos HA Integration at the same time as the MA Sonos S1 player provider may cause problems. It is not possible to run the HA provider and Sonos S1 provider on the same host and additionally these speakers do not like too many requests from too many sources. It is therefore recommended to only use the MA Sonos S1 player provider
- A Sonos (S2) speaker in a [Universal Group](/faq/groups/#universal-groups) gets the group's audio uncompressed at both lossless levels of [Playback quality](/settings/individual-player/#playback-quality), and plays about a second behind the group's audio
- After six to seven hours of playing, a Sonos (S2) speaker stops a stream that it gets uncompressed: a radio station, a live source or a **Continuous stream** on **Lossless, uncompressed**, and the audio of a [Universal Group](/faq/groups/#universal-groups). Music Assistant carries on by itself after a few seconds of silence. A station that is sent compressed, as most are with [Playback quality for radio](/settings/individual-player/#playback-quality-for-radio) on **Follow the station**, is not affected
