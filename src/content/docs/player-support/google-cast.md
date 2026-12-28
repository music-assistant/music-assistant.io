---
title: "Google Cast"
---

# Google Cast <img src="/assets/icons/chromecast-logo.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has full support for Google Cast based devices. This includes Google's own hardware like the Google Nest speakers but also a wide range of other brands have "Chromecast builtin" support, like Harman Kardon, JBL, Canton and many others. 

## Features

- Cast speakers are auto detected by Music Assistant
- Music Assistant supports playing to cast groups which are created in the Google Home app
- When using Google cast groups then perfect sync across players in that group is possible
- A stereo pair made in the Google Home app is one player. See [Create a Stereo Pair](/faq/how-to/#create-a-stereo-pair)
- Any physical control buttons on the device should be supported as well as voice control
- Cast speakers can be synchronised with other Sendspin clients. This is experimental and off by default, see [Sendspin on Cast devices](#sendspin-on-cast-devices)
- Cast devices with a screen, such as a Chromecast, Google TV or Nest Hub, can show Music Assistant [dashboards](/dashboards/)

## Configuration

1. In Music Assistant, go to **Settings → Players → Player support** and check whether `Google Cast` is already listed; it is added automatically on new installs. If it is missing, click **Add player support** and select `Google Cast`.
2. Your Cast devices, and any speaker groups created in the Google Home app, will be discovered automatically and will appear in the player list, usually within a minute.

If a device does not appear, work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered).

## Settings

In addition to the [Player Support Settings](/settings/player-provider/) when setting up this provider the following settings are available when the advanced toggle is enabled:

- <b>Manual IP addresses for discovery.</b> Normally Music Assistant will automatically discover all players on the network, using multicast discovery on the (L2) local network, such as mDNS or UPNP (see [Networking Basics](/faq/networking/) for what these terms mean). In the case of special network setups or when issues are encountered with one or more players not being discovered, IP addresses can be manually added. Note that this setting is not recommended for normal use and should only be used by those with advanced networking knowledge. Also, if players are not on the same subnet as the Music Assistant server, issues may be experienced with streaming. In that case, ensure the players can reach the server on the network and double check the base URL configuration of the [Stream server in the settings](/settings/core/#audio-streaming)

In addition to the [Individual Player Settings](/settings/individual-player/) and the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols), the Google Cast provider has the following:

- <b>Use Music Assistant Cast App.</b> On by default and enables the use of a special MA Cast Receiver app to play media on cast devices. It has been optimised to provide better metadata and for future expansion. If issues are experienced with playback then try disabling this option.
- <b>[Sample rates supported by this player](/settings/individual-player/#sample-rates-supported-by-this-player).</b> Rates go up to 192 kHz / 24 bit for a single player, and up to 96 kHz for a Cast group. Only 44.1 kHz / 16 bit and 48 kHz / 16 bit are selected by default, because the higher ones are unreliable on some devices despite being officially supported. Add them and test rather than assume
- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Starts on **High quality, compressed**. What **Lossless, compressed** gives you depends on the device. Cast devices from Google and Samsung, and Cast groups made up only of these, play it in 16 bit at up to 48 kHz. A single Samsung device also plays it in 24 bit, still at up to 48 kHz, if you select 44.1 kHz / 24 bit or 48 kHz / 24 bit as a sample rate. A single Chromecast Audio or Google Nest Hub (not a Cast group or stereo pair) plays it in the sample rates that are selected, up to 192 kHz / 24 bit, if you select any 24-bit rate or a rate above 48 kHz. In return, the device may not show how long the track is and a seek made on the device itself does nothing. For hi-res music on other Google devices, on these groups and on stereo pairs, pick **Lossless, uncompressed** and add the higher sample rates. Cast devices of other brands play it in the sample rates that are selected
- <b>[Playback quality for live sources](/settings/individual-player/#playback-quality-for-live-sources).</b> Starts on **Lossless, uncompressed** for Cast devices. Pick another level if the device cannot play continuous WAV streams
- <b>[Playback method](/settings/individual-player/#playback-method).</b> Starts on **Track by track, queued on the player**. Each track is then sent with its length, at every level of **Playback quality**, so the device shows the progress of the track and you can pause and seek on it. The exception is **Lossless, compressed** on Cast devices of other brands than Google and Samsung, and on a single Chromecast Audio or Google Nest Hub with a 24-bit rate or a rate above 48 kHz selected. These get the track without its length, so the device may not show how long the track is and a seek made on the device itself does nothing

## Sendspin on Cast devices

A Cast speaker can also be driven over [Sendspin](/player-support/sendspin/), which lets it play in sync alongside Sendspin, AirPlay and Sonos players in one group. This is experimental and switched off by default, so there is nothing to do here unless you want a Cast speaker in a mixed group. It also does not work on many Cast devices, especially newer ones, because Google's current Cast software no longer gives apps like Sendspin any control over audio timing, which they need to play in sync.

To turn it on, open the player's settings, then **Output protocols**, find Sendspin and tick **Enable this protocol on this player (experimental)**.

Speakers that also support AirPlay don't need this: they join mixed groups over AirPlay, which works better than Sendspin over Cast. AirPlay must be turned on in Music Assistant for that.

Sendspin is also not offered on speaker groups made in the Google Home app (except stereo pairs), or on models known not to work.

Expect to do some tuning afterwards. Playback is rarely in sync straight away, so you will probably have to set **Static playback delay (ms)** for that speaker by hand until it lines up with the others.

## Known Issues / Notes

- Cast speakers do not support gapless playback or crossfading of audio themselves. To use crossfade or gapless playback on a Cast speaker, set **Playback method** to [Continuous stream](/faq/tech-info/#track-queueing) in the player's settings. A continuous stream may solve playback issues too, however it might come with the side effect of disabling actual physical buttons and/or display of metadata on the device itself
- Cast speakers start on **High quality, compressed** as [Playback quality](/settings/individual-player/#playback-quality), because several models (such as Samsung's Music Frame and soundbars, the Google Nest Mini and the Nest Audio) stop playing a long lossless stream after a while. You can choose a lossless level per speaker
- If your Chromecast speakers are not auto detected or randomly unavailable then make sure that your Cast enabled speakers are on the same network as your Music Assistant server; guest Wi-Fi networks and VPNs are common causes of this. Additionally, ensure your router is not blocking the announcement messages (mDNS/multicast) that speakers use to be discovered. See the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered) for what to check in plain language
- After re-enabling a disabled speaker, it can take a while before the speaker is rediscovered, the process can be sped up by restarting Music Assistant
- It is possible to group cast players via a [Universal Group](/faq/groups/#universal-groups) although they may not play in sync
- TV/Video devices (not the AV dongles) are disabled by default
- Cast Groups containing only a stereo pair will not work
- Problems have been reported with battery powered devices. The most likely working configuration in the individual player settings is **Playback method** on **Continuous stream**, **Playback quality** on **High quality, compressed**, and sample rates set to 44.1 kHz and 48 kHz at 16 bit (advanced settings)
- MA serves all audio streams over a plain HTTP URL. Any device or software that requires HTTPS URLs will not work. For example, the Android app Castreceiver does not work
- Google's current Cast software no longer gives apps like Sendspin any control over audio timing, which they need to play in sync. Devices that run it cannot use Sendspin, and a software update can stop Sendspin working on a speaker where it worked before. There is no way to tell in advance, so you find out the first time you play something: Music Assistant then says Sendspin does not work with the device and stops offering it for that speaker. There is nothing to do, playback continues over the standard Cast protocol
- Some televisions will show a blank progress bar during playback
- With **Playback method** on **Track by track, queued on the player**, a Cast device gets each track with its length. It then shows the length of the track, and a seek made on the device itself works, see [Pausing and seeking on the player itself](/settings/individual-player/#pausing-and-seeking-on-the-player-itself). This works at every level of [Playback quality](/settings/individual-player/#playback-quality), except **Lossless, compressed** on a device that is not from Google or Samsung, or on a single Chromecast Audio or Google Nest Hub with a 24-bit rate or a rate above 48 kHz selected. Crossfade needs **Continuous stream** on a Cast speaker, so this does not apply while you use crossfade
- On a Samsung Music Frame playing a track that way at **High quality, compressed**, a seek to a spot just past what it has already loaded shows the new position but plays on from where it was. Seek a little further, or use **Lossless, uncompressed**
- At **Lossless, uncompressed**, a Samsung Music Frame stays silent on 24-bit music and a Samsung Music Studio 7 crackles on it. For 24-bit music on a Samsung speaker, use **Lossless, compressed** and select the 24-bit [sample rates](/settings/individual-player/#sample-rates-supported-by-this-player)

## Troubleshooting playback problems

### Start by putting the sample rates back to default

Whatever the symptom, if you have changed **Sample rates supported by this player**, set it back to 44.1 kHz and 48 kHz at 16 bit in the individual player settings and try again.

Two things to know before you judge the result:

- **Test for longer than you think you need to.** If the problem is the one described below, a lower sample rate does not fix it, it only makes it take longer to appear. If playback used to fail after 30 seconds, listen for at least two or three minutes before deciding the change worked.
- **If it still fails at the default rates, leave them there and move on.** Sample rates by themselves are not the problem, but they may be contributing, so leave them at their default values until you have found a working configuration.

### Playback stops part way through a track

You may see any of these:

- Playback stops mid-track, and Music Assistant shows the player as paused a few seconds later
- The song starts itself again from the beginning
- The player briefly goes unavailable and comes back about 15 seconds later

In the individual player settings:

1. Set [Playback quality](/settings/individual-player/#playback-quality) to **High quality, compressed**, if it isn't already. Cast speakers start on it.
2. If that makes playback last longer but it still fails eventually, set **Playback method** to **Continuous stream**.

Once playback is reliable you can try a lossless level, and raising the sample rates again, if you want the higher quality. Change one at a time, as more than one setting may be contributing.

> [!IMPORTANT]
> **For Cast groups, change it everywhere.** One member of a group does the actual playing, the group picks which one, and that choice can change when devices are restarted. Make the same change on the group and on every speaker in it. Changing only one looks like it worked until the next restart.

### Speakers not found, or dropping off at random

That is a different problem. Work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered), or the [dropout checklist](/faq/networking/#checklist-my-players-drop-out-or-stop-after-a-while) if they are found but unreliable.

### Collecting logs that will actually help

If none of the above solves it, these are the settings that make a Cast problem diagnosable. Both are needed, and they are in different places.

1. Set the Google Cast provider's log level to **verbose**. This records the conversation with the device, including any error it reports back.
2. Set the **Streams** log level to **debug** under **Log levels** in [**Settings → System → Diagnostics**](/settings/core/#log-levels). This logs every request for audio along with which device asked, which is how you tell that a device has restarted the stream rather than simply stopped.
3. Restart Music Assistant, which starts a fresh log.
4. Reproduce the problem, and note the time of day the audio stopped.
5. Download the log from [Diagnostics](/settings/core/#diagnostics) before restarting again.

Keep the recording short, ideally under five minutes, because verbose logging is very noisy.

It is also worth running a [continuous ping](/faq/networking/#checklist-my-players-drop-out-or-stop-after-a-while) to the device while you reproduce the problem. If the audio stops while the ping stays perfect, that rules the network out.
