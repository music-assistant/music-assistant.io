---
title: "AirPlay"
---

# AirPlay <img src="/assets/icons/airplay-logo.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for AirPlay devices. This includes Apple devices such as the HomePod and Apple TV, but also a very wide range of 3rd party devices such as receivers and smart speakers. AirPlay streams losslessly by default and keeps players in time with each other, which makes it particularly well suited to playing music in multiple rooms in perfect sync. (Technically, MA supports both versions of the protocol: <a href="https://en.wikipedia.org/wiki/Remote_Audio_Output_Protocol" target="_blank" rel="noopener noreferrer">AirPlay 1, also known as RAOP</a>, and <a href="https://en.wikipedia.org/wiki/AirPlay" target="_blank" rel="noopener noreferrer">AirPlay 2</a>. See [Protocol Settings](#protocol-settings) below.)

## Features

- AirPlay devices are auto detected in Music Assistant, plug and play
- AirPlay devices will play in sync, even when there is a combination of AirPlay 1 (RAOP) and AirPlay 2 devices in the sync group
- Audio is lossless by default: up to 48 kHz/24-bit on AirPlay 2 devices and 44.1 kHz/16-bit on AirPlay 1 (RAOP) devices. See <b>24-bit audio (hi-res)</b> under [Protocol Settings](#protocol-settings)
- The player settings allow configuration of [stereo pairs](/faq/how-to/#create-a-stereo-pair) of speakers
- A stereo pair of HomePods, and an Apple TV with HomePods as its speakers, play as one player; see [HomePods and Apple TVs](#homepods-and-apple-tvs)

## Configuration

1. In Music Assistant, go to **Settings → Players → Player support** and check whether `AirPlay` is already listed; it is added automatically on new installs. If it is missing, click **Add player support** and select `AirPlay`.
2. Your AirPlay devices will be discovered automatically and will appear in the player list, usually within a minute.
3. Apple TVs additionally require pairing before they can be used; see [Protocol Settings](#protocol-settings) below.

If a device does not appear, work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered).

## HomePods and Apple TVs

Music Assistant follows how your HomePods are set up in the Apple Home app. There is nothing to set up for this in Music Assistant.

- <b>Stereo pair.</b> Two HomePods set up as a stereo pair are one stereo player, named after the room. The second HomePod is not a player of its own.
- <b>Apple TV with HomePods.</b> An Apple TV that uses one HomePod, or a stereo pair of them, as its default audio output is one player (a stereo player for a pair): the Apple TV's player, named after the room. The HomePods are not players of their own. The music plays on the HomePods, while the Apple TV shows what is playing and its remote controls the music. This needs the Apple TV to be paired. With remote control paired as well, the power control of the player switches the Apple TV and playing wakes it.
- <b>Play on HomePods only.</b> A [player option](/player-support/#player-options) of an Apple TV with HomePods, off by default. When enabled, the music plays on the HomePods only: the Apple TV is not woken or used, it needs no pairing, and the player has no power control. Setup offers this choice while the Apple TV is not paired.
- In a group with other players, the music plays on the HomePods and the Apple TV joins after them without sound.
- When one HomePod of an Apple TV's stereo pair is not on the network, the player plays on the other one.
- To use the HomePods of an Apple TV as players of their own, disable the Apple TV's player.

## Protocol Settings

AirPlay does not stream over HTTP, so of the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols) these players show only **Output channel mode**, [Playback quality](/settings/individual-player/#playback-quality) and [Playback method](/settings/individual-player/#playback-method). Only **Lossless, compressed** can be picked as playback quality, as AirPlay always sends lossless compressed audio, and **Continuous stream** is the only playback method. The settings below are specific to AirPlay.

Some devices (Apple TVs, HomePods and other AirPlay 2 speakers) must be paired before Music Assistant can use them. These show **Pairing required** in the player settings, with a **Start setup** button — press it and follow the steps, entering the PIN shown on the device's screen. Devices protected with a password show **Password required** and ask for the password instead.

Apple TVs offer two extra pairing steps after the main one. Both are optional and can be added later by running Setup again:

- <b>Remote control.</b> Lets Music Assistant see whether the device is on, wake it before playback, and control what it is playing and its volume. It is also needed to show [dashboards](/dashboards/) on the Apple TV.
- <b>Playback monitoring.</b> Shows the app and media playing on the device outside of Music Assistant.

Music Assistant chooses how to stream to each device automatically, so under normal circumstances nothing here needs changing.

- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Starts on **Lossless, compressed**. Set it to **High quality, compressed** when a speaker on weak Wi-Fi drops out: the audio then goes out as AAC and takes about a quarter of the data. It is offered for AirPlay 2 speakers that can play AAC, such as HomePods and Sonos speakers, but not for an Apple TV, and not when **Streaming mode** is set to NTP timing, compatibility mode or AirPlay 1. The level applies to everything the speaker plays, always at 44.1 kHz/16-bit. Grouped speakers each follow their own setting, so only the speaker with weak Wi-Fi needs it. On HomePods, announcements start about a second later with this level.
- <b>24-bit audio (hi-res).</b> Plays hi-res music at up to 48 kHz/24-bit. It starts out on for devices that report 24-bit support, except HomePods, where 24-bit can cause crackling over Wi-Fi. You can switch it on for other AirPlay 2 devices too, and off again if you hear crackling or static. Devices streaming with AirPlay 1 (RAOP) or AirPlay 2 - compatibility mode always play 44.1 kHz/16-bit and do not show this setting. A HomePod stereo pair and an Apple TV with HomePods as its speakers have the setting too, which is off by default. If switched on, all their HomePods play 24-bit. Grouped speakers each follow their own setting, and a group that includes a 16-bit speaker plays at 44.1 kHz.
- <b>Audio synchronization delay correction.</b> Shifts when audio is heard on this device compared to the other players it is synced with, up to ±500 ms. Positive values make it play earlier, negative values later. Use a positive value for a device connected to a TV, AV receiver or amplifier that adds its own delay — if it lags the group by about 100 ms, set it to 100.

### Advanced Protocol Settings

- <b>Streaming mode.</b> Pins this device to one way of streaming. Leave on Automatic (recommended) unless the device misbehaves — only the modes the device actually supports are offered: AirPlay 2 - PTP timing, AirPlay 2 - NTP timing, AirPlay 2 - compatibility mode and AirPlay 1 (RAOP). Music Assistant never changes it by itself: when the automatic choice keeps failing, a warning in the log points to this setting. Set it back to Automatic to try the original mode again.
- <b>Audio buffer depth.</b> How much audio the speaker keeps queued ahead of playback. Increase this if the speaker stays silent or drops out while Music Assistant shows it playing — at the cost of slower skipping and pausing. Automatic picks a value suited to the device. [Live sources](/live-sources/), such as Spotify Connect or a line-in, are normally heard less than a second after they come in. With a deeper buffer they are heard later: about 1.5 seconds at 1500 ms.
- <b>Ignore volume reports sent by the device itself.</b> Some devices report their own volume level unreliably, which can cause unexpected volume changes. Enable this to ignore those reports.
- <b>Enable encryption.</b> Only shown for devices streaming with AirPlay 1 (RAOP). Some third party players require this to be turned off.

### AirPlay Provider Settings

- <b>Verbose PTP daemon logging.</b> Adds detailed multi-room clock timing to the log. Only enable when asked to for troubleshooting sync problems — it writes around 10 lines per second.

## Known Issues / Notes

### If there is no sound

Everything can appear to work (volume changes, song info shows, the device responds) and yet no sound comes out. Try these in order:

- Enable encryption in the advanced player settings. Some devices (such as Kodi or some 3rd party AirPlay receivers) require it
- HomePod owners: check Apple HomeKit. In the HomeKit (iOS) preferences for `AirPlay (Speaker & TV)`, make sure `Only people in this home` is NOT selected; when it is, Music Assistant cannot play audio on the HomePod. Select the option `Everyone on the same network` instead. More generally, Apple HomeKit has been reported to interfere with playback; if problems are encountered, try removing the devices from HomeKit
- If the device requires a password, press Setup in the player settings and enter it
- Samsung devices seem to have implemented AirPlay 1 in a way that isn't fully backwards compatible and produce exactly this symptom. Users of similar applications such as Roon and anything based on slimproto have the same problem

### Other playback problems

- Apple TVs will be discovered but require pairing. In the player settings, **Start setup** displays a code on the screen of the Apple TV
- If your player is going unavailable while still powered on then it may not be sending its keep alive message. A timeout can be configured for each player. Some users have reported they have needed to set it as long as one hour
- If the AirPlay device incorrectly responds to change volume commands or randomly changes volume, try changing the `Volume control` option in the `Player controls` section and set it to `None`
- If a volume change reverts after a few seconds, the device usually cannot reach Music Assistant's AirPlay remote service. Some devices, Sonos among them, wait for that service to confirm a volume change. It listens on TCP 39831, or the next free port up to 49830, and is announced over mDNS as service type `_dacp._tcp`. With the device on another VLAN, which is [not supported](/faq/networking/#checklist-my-players-are-not-being-discovered), the firewall must allow that port and your mDNS reflector must forward `_dacp._tcp`
- Macs ask for permission on the screen each time Music Assistant makes a new AirPlay connection, for example when you resume after a long pause. macOS controls this prompt, so Music Assistant cannot make it remember your approval, and setting an AirPlay password on the Mac does not help. To play on the Mac you are using, use the [web player](/player-support/sendspin/#the-web-player) or the [desktop app](/companion-app/) instead

### Technical notes

- Music Assistant implements <a href="https://en.wikipedia.org/wiki/Remote_Audio_Output_Protocol" target="_blank" rel="noopener noreferrer">RAOP</a> and <a href="https://en.wikipedia.org/wiki/AirPlay" target="_blank" rel="noopener noreferrer">AirPlay2</a>. Devices that support AirPlay 2 stream with it, older devices with RAOP. To pin a device to one of them, use [Streaming mode](#advanced-protocol-settings).
- Shairport Sync plays with AirPlay 2. When it runs on the same host as Music Assistant (for example as a Home Assistant add-on), set its [Streaming mode](#advanced-protocol-settings) to `AirPlay 2 - compatibility mode`, because both need the same network ports for AirPlay 2 timing.
- The AirPlay 2 protocol needs more setup exchanges than AirPlay 1 (RAOP), so the first connection takes a little longer, which adds to the time before playback starts.
