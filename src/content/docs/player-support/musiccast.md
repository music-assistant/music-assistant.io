---
title: "MusicCast"
description: A Description of the MusicCast Player Provider
---

# MusicCast <img src="/assets/icons/musiccast-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for <a href="https://au.yamaha.com/en/products/contents/audio_visual/musiccast/index.html" target="_blank" rel="noopener noreferrer">MusicCast</a> devices.

## Features

- MusicCast devices are auto detected by Music Assistant
- MusicCast devices will play in perfect sync when grouped
- Crossfading and metadata is supported
- A source can be specified to switch to when a player leaves a group
- MA will show metadata if the player is playing non-MA content
- Source selection of the MusicCast device is possible

## Configuration

1. In Music Assistant, go to **Settings → Players → Player support**, click **Add player support** and select `MusicCast`.
2. Your MusicCast devices will be discovered automatically and will appear in the player list, usually within a minute.

If a device does not appear, work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered).

## Settings

In addition to the [Individual Player Settings](/settings/individual-player/) and the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols), the MusicCast provider has some unique settings on the **Output protocols** page of the player:

- <b>Disable zone handling completely.</b> This disables the automatic source change if playback is switched to another source. It is recommended to first try using the provider with this toggle disabled. However, should issues be encountered during playback then toggle this on, which makes the other two zone settings below inactive. This setting is only available on multi-zone players
- <b>Switch to this non-net source when leaving a group.</b> Players have to switch inputs when leaving a group. This option defines which input is selected. It must be an input that does not need a network connection, and it is recommended to select a source that is unused so that unexpected sound output does not occur upon input switching. This setting is only available on multi-zone players
- <b>Turn off the zone when it leaves a group.</b> Toggle defines the power behaviour when the player leaves a group. This setting is only available on multi-zone players
- <b>Auto-advance queue when the device stops at end of track.</b> On by default. Yamaha receivers sometimes lose the next song and stop playing. This setting lets Music Assistant spot that and move on to the next song. The downside is that if you press stop in the last few seconds of a song, it also skips to the next one. Turn it off if you'd rather stop always means stop. This setting only works with **Track by track, queued on the player** (the default for MusicCast), so it's greyed out with the other playback methods
- <b>[Sample rates supported by this player](/settings/individual-player/#sample-rates-supported-by-this-player).</b> Rates go up to 192 kHz / 24 bit. Set these to match what your device handles

## Player Options

MusicCast has support for [player options](/player-support/#player-options). Refer to the MA UI and the device's manual for information about the options available

## Known Issues / Notes

- Supported devices are those from circa 2015 and later
- If a device has multiple zones (i.e. main + max 3 others) only one of these zones can be streamed to. However, if streaming to main, the other zones can be joined to that player. This is a limitation of the Yamaha devices. Only one network connection is possible at a time and therefore only one network input can be active at a time. This means a different non-network source must be selected by MA when the device leaves a group. It also means that attempting to use the `Select Source` option to set two different network sources will result in unexpected behaviour 
- The main zone cannot be successfuly joined to a non-main zone. Attempting to do so will result in unexpected behaviour
- When grouping multiple devices which have multiple zones and it is desired that two or more of the device's zones will be joined, the main zone of the joining device must be added first and then the non-main zones can be joined. If only a single zone of another device is to be grouped then that can be done at any time
- Running the Home Assistant Yamaha MusicCast integration alongside the Music Assistant MusicCast provider is not advisable. This will create duplicate player entities in HA and could cause grouped speakers to unlink spontaneously.
- If the receiver switches input source while skipping, then try disabling the zone handling in the player settings
- Music may take several seconds to start when you press play or skip to another track, because MusicCast devices wait for more audio when the stream is lossless. If this bothers you, set [Playback quality](/settings/individual-player/#playback-quality) to **High quality, compressed** for that player. Most radio stations are already sent compressed and are not affected
