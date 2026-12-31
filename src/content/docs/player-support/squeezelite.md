---
title: "Squeezelite"
---

# Squeezelite <img src="/assets/icons/slim-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for <a href="https://github.com/ralph-irving/squeezelite" target="_blank" rel="noopener noreferrer">Squeezelite</a> players: software and hardware ranging from desktop apps to <a href="https://www.picoreplayer.org">Raspberry Pis</a> and <a href="https://github.com/sle118/squeezelite-esp32" target="_blank" rel="noopener noreferrer">ESP32-based devices</a>. There is also some legacy support for <a href="https://lyrion.org/players-and-controllers/hardware-comparison/" target="_blank" rel="noopener noreferrer">the original Logitech branded Squeezebox series of hardware players (formerly known as SlimDevices)</a>, such as the Squeezebox Duet and the Squeezebox Radio.

These players normally expect to talk to a Logitech Media Server, now known as <a href="https://lyrion.org" target="_blank" rel="noopener noreferrer">Lyrion Music Server</a>. Music Assistant presents itself as one, so your players connect to it as they would to any other server and you need nothing else in between. Control works both ways: the buttons on the player drive Music Assistant, just as they would drive Lyrion. The same applies to other software of this kind, such as SqueezeSlave, SoftSqueeze and SqueezePlay.

## Features

- Squeezelite client devices are automatically detected by Music Assistant
- Squeezelite players (including Squeezebox hardware) can be [grouped](/faq/groups/) with each other and with [Sendspin](/player-support/sendspin/) speakers, and play in sync
- Individual player [DSP settings](/dsp/) will be used for [group](/faq/groups/) playback
- Squeezelite client device buttons support
  - Any physical control buttons on the device should be supported as long as [Playback method](/settings/individual-player/#playback-method) is not **Continuous stream**

## Configuration

1. In Music Assistant, go to **Settings → Players → Player support**, click **Add player support** and select `Squeezelite`.
2. Your Squeezelite players will be discovered automatically and will appear in the player list, usually within a minute.

If a player does not appear, first check that it is not connected to a different server. These devices can often only connect to one server at a time, so a player bound to another server (for example an existing LMS/Lyrion installation) will not be seen by MA. Otherwise, work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered).

## Settings

In addition to the [Player Support Settings](/settings/player-provider/) when setting up this provider the following settings are available:

- <b>Slimproto port.</b> The TCP and UDP port the slimproto server runs on. The default is 3483 and hardware Squeezebox players do not support anything else. Only change it if you want to run another slimproto server alongside this one for software players
- <b>Classic Squeezebox CLI Port.</b> Some slimproto players use the telnet CLI to request extra information. It runs on port 9090 by default. Set it to 0 to switch it off, which is safe if no player of yours relies on it
- <b>JSON-RPC CLI/API Port.</b> Some slimproto players use the LMS style JSON-RPC API to fetch album art and other metadata. It runs on port 9000 by default. Set it to 0 to switch it off
- <b>Enable Discovery server.</b> On by default. Broadcasts discovery packets so slimproto clients find and connect to this server on their own. Turn it off if you run more than one slimproto server on your network, or you do not want clients connecting automatically

In addition to the [Individual Player Settings](/settings/individual-player/) and the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols), the Squeezelite provider has these settings of its own:

- <b>Presets.</b> Real Squeezebox hardware or jive(lite) based emulators support presets. This section lets you assign a Playlist or Radio Station from your library to each of the ten presets
- <b>Audio synchronization delay correction.</b> Shifts this player's audio by up to ±500 ms to keep it in sync with the others. Positive values make it play earlier, for example to make up for the delay of an amplifier or TV connected to it; negative values make it play later. Refer to the Player Summary Table to identify which types support sync correction
- <b>Enable display support.</b> Some Squeezelite hardware has a display and this setting enables support for it
- <b>Visualization type.</b> The visualisation shown on the display during playback. It only becomes available once display support is enabled
- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Starts on **Lossless, compressed** for Squeezelite and on **High quality, compressed** for Squeezebox hardware. Squeezebox hardware gets **Lossless, uncompressed** in CD quality (16 bit, 44.1 kHz) only, and is only offered the levels it can play
- <b>[Playback quality for live sources](/settings/individual-player/#playback-quality-for-live-sources).</b> Starts on **Lossless, uncompressed** for Squeezelite. If the player cannot play continuous WAV streams, pick another level
- <b>Allow crossfades between tracks of different sample rates.</b> Only enable this if the player supports it. It applies while **Playback method** is **Track by track, queued on the player**, so it is greyed out on the other methods

There is no sample rates setting for Squeezelite players, as each one reports the highest rate it can take and Music Assistant works from that.

## Known Issues / Notes

- The focus of this provider in MA is to support the use of software Squeezelite clients (e.g. <a href="https://www.picoreplayer.org/" target="_blank" rel="noopener noreferrer">piCorePlayer</a>). Old original Squeezebox hardware is reported to work. The first-generation Squeezebox, SqueezeSlave, and players created by Lyrion plugins for AirPlay, Cast or UPnP speakers cannot be added to a sync group, only to a [Universal Group](/faq/groups/#universal-groups). The speaker itself can still join a sync group over its own AirPlay or Cast connection. The MA core team cannot afford to expend resources on making these devices work any better than they do now. PRs to enhance support, however, are welcomed to the <a href="https://github.com/home-assistant-libs/aioslimproto" target="_blank" rel="noopener noreferrer">aioslimproto library</a> and/or the squeezelite provider in MA
- Running LMS on the same server as MA with the MA Squeezelite provider enabled can have undesired effects. The default setting for the port used by Slimproto is 3483. This can be changed in the settings for this provider, but non-default ports will not work with older hardware squeezebox players. 
- Make sure that you do not have the "slimproto" (Squeezebox players) integration running in Home Assistant
- Ordinarily leave **Playback method** on **Track by track, queued on the player**, where Squeezelite players start, unless using older Squeezebox hardware player that has issues transitioning. **Continuous stream** may solve playback issues, however, it might come with the side effect of disabling actual physical buttons and/or display of metadata on the device itself
- Squeezelite devices have no native mute functionality. If desired the "fake mute" control option can be used and this is found in the `Player Controls` section for each individual player
- A sync group of Squeezelite players always uses Sendspin, even if every player in the group is a Squeezelite player. The players stay within about a millisecond of each other, and adding or removing a player does not interrupt the others. Each player gets the audio its [Playback quality](/settings/individual-player/#playback-quality) asks for, up to its highest sample rate and bit depth: PCM on **Lossless, uncompressed**, FLAC on **Lossless, compressed** and MP3 at 320 kbit/s (16 bit, up to 48 kHz) on **High quality, compressed**. A player that cannot play FLAC or MP3 gets PCM instead, in 16 bit on **High quality, compressed**. Pausing a group stops the stream, and pressing play, also on a Squeezebox in the group, picks up where it left off. A player on its own, or in a [Universal Group](/faq/groups/#universal-groups), plays over Squeezelite
