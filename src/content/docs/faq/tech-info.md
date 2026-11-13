---
title: Technical Information
description: Indepth Information Regarding Certain MA Functions
---

# Technical Information

This section contains more indepth technical information regarding Music Assistant's workings for those interested.

How Music Assistant looks up public music information through a shared cache is explained on [Music Assistant Proxy](/music-assistant-proxy/).

## Volume Normalization

The normalization value to totally avoid clipping should be -23 LUFS based on this official documentation https://tech.ebu.ch/docs/r/r128.pdf but values differ per plattform so it is complicated to get the right value.

Here is a good document from the mastering plugin developer izotope comparing different plattforms like YouTube, Spotify, Deezer, Tidal and many more. <a href="https://www.izotope.com/en/learn/mastering-for-streaming-platforms.html#loudness-specifications-by-streaming-platform" target="_blank" rel="noopener noreferrer">This page explains the whole topic very well</a>

Noting the above, the default value is -14 which should be a good compromise in 99% of cases.

In general, it is not recommended to turn off the volume normalization because there are so many different loudness levels, especially if music is played from different sources. MA uses an integrated loudness level based on the EBU-R128 standard and only adjusts gain of the entire track up or down so there is no compression of dynamic range as long as you use a value low enough to keep headroom. It's the user's responsibility to use sane values for the target level of the volume normalization, a value somewhere between -23 and -12 LUFS is recommended. The default value is set to -14 LUFS. Audio is processed internally as 32 bit floating point, so the gain adjustment has headroom to work in. When normalization raises a track's level, a limiter with a -2 dB ceiling follows that gain, so the peaks that would otherwise clip are turned down while the track still plays at the target loudness. [DSP](/dsp/) is off by default. When it is enabled for the player (and for every speaker in its group), this limiter is left out and the [Safety Limiter](/dsp/#safety-limiter) at the end of the DSP path takes over. Keep it there, as those peaks can clip without it.

If audio is only played from one single source (e.g. Deezer) and that audio source already has normalized its audio files, then its safe to disable normalization in MA. If audio is played from different sources or audio is not normalized at the source, it is highly recommended to leave normalization enabled for the best experience. Some sources, Spotify among them, deliver their audio at a loudness target of their own and tell MA so. Those streams are left untouched and the [Audio Pipeline](/audiopipeline/) view reports the normalization as coming from the source.

### Where the loudness value comes from

MA needs an integrated loudness value for a track, in LUFS, before it can work out a gain adjustment. It looks for one in this order:

1. `R128_TRACK_GAIN` and `R128_ALBUM_GAIN` tags on the file
2. `REPLAYGAIN_TRACK_GAIN` and `REPLAYGAIN_ALBUM_GAIN` tags on the file
3. A loudness value supplied by the music provider itself, which Plex, Subsonic and Tidal report
4. MA's own measurement, produced by the [Loudness Analysis](/audio-analysis/loudness-analysis/) provider

Tags and provider values take priority over MA's own measurement, and a track that already carries one is not analysed at all. Tags are read when the track is scanned into the library. If you add or change them later, use **Refresh item** on the track to pick up the new values.

Once a measurement exists, Music Assistant always uses it, unless the method under [**Settings → Players → Playback**](/settings/playback/#volume-normalization) is **Fixed gain** or **Disabled**. The other methods only differ in what happens before something has been measured. A radio station is measured again every time it plays: with **Automatic** its last measurement is where it starts, so it can still be corrected while it plays.

With **Automatic**, the default, Music Assistant makes a best guess based on similar things it has already measured. These are other tracks from the same album or artist, other episodes of the same podcast, or other music from the same service. If it has nothing to go on, it uses the **Fixed gain** level. The volume then stays the same for the whole track, except that it may be corrected once, slowly, after enough has been measured. The tracks of an album you play as a whole are never corrected while they play. See [the volume changes during a track](/faq/troubleshooting/#the-volume-changes-during-a-track).

### Track gain and album gain

Album gain keeps the relative loudness between the tracks of an album intact, so a quiet interlude still sits below the track that follows it. MA uses the album value in place of the track value when all of the following are true:

- The track is playing as part of an album that was queued as an album. A single track added to the queue, or a playlist that happens to contain the track, uses track gain
- Repeat mode is not set to repeat a single track
- The album has a loudness value
- The method is one that uses measurements, so not **Fixed gain**

The album's loudness comes from its album gain tags or from the music provider. Without those, MA works it out from the loudness of the album's tracks in the queue, once tracks covering nearly all of their playing time have a value from their tags, the music provider or MA's own measurement. Until then the method decides what happens. **Automatic** makes one best guess for the whole album, which can turn it down but never up, **Measured loudness** plays the album's tracks unadjusted, and **Fallback fixed gain** plays them all at the fixed gain. With all three, the tracks keep their balance. An album that started playing without its loudness plays to its end that way, and gets one level for all of its tracks the next time you play it. The [Audio Pipeline](/audiopipeline/) view shows whether the current track is playing at its own level or the album's.

### More technical details

All tracks are processed internally as raw pcm by Music Assistant. So everything that is played will be first decoded to raw pcm of 32 bits floating point in the sample rate of the origin (unless explicit resampling is enabled/needed, such as in a continuous stream), and the gain adjustment is done while extracting the raw source media so the pcm chunks passed into the streaming engine have the gain adjustment applied. In this way there should be enough headroom within the (final) 16 or 24 bits bit depth. If a playback target does not support bit depths higher than 16 bits, dithering will be applied to bring the signal down again to 16 bits without quality loss.

All further processing in MA is done at PCM raw audio level, such as the DSP Settings - in a continuous stream crossfading is also done on the raw pcm chunks but that will resample all audio into one static sample rate and bit depth to create one "flow" of audio to send to the player.

The final part in the chain is that MA needs to send the audio to the player. How MA encodes the raw PCM is set per player by its [Playback quality](/settings/individual-player/#playback-quality): lossless as WAV or FLAC, or compressed as MP3 to save bandwidth. Radio stations and live sources each have a setting of their own next to it: [Playback quality for radio](/settings/individual-player/#playback-quality-for-radio) and [Playback quality for live sources](/settings/individual-player/#playback-quality-for-live-sources).

The [**Settings → Players → Playback**](/settings/playback/#volume-normalization) settings contain the normalization method and the target level, both of which apply to all playback. Turning normalization on and off is done there too and can be overridden on an [individual queue basis](/usage/#the-queue).

The contributors site explains <a href="https://contributors.music-assistant.io/architecture/playback/" target="_blank" rel="noopener noreferrer">how playback works inside the server</a> in more detail.

## Stream Selection

When the same track is available from more than one source — say a Spotify stream and a FLAC file on disk — Music Assistant picks one automatically when you press play. By default it plays the highest quality copy, but an album plays all of its tracks from one source, and a playlist or folder plays from the source it comes from. [Which Source Plays](/source-selection/) explains how the choice is made and the settings that change it.

You can see which sources hold a given item, and how they are linked together, in the [Source Details](/ui/#source-details) section of the item.

## Track Queueing

MA has three ways of handing the tracks of a queue to a player, set per player with [Playback method](/settings/individual-player/#playback-method). A way the player cannot do is greyed out there.

**Track by track, queued on the player**
The player has native enqueue support so MA tells it what the next track will be right before the current one ends. This is a special feature that not all players support. Squeezelite, Google Cast and Sonos players, for example, support it and start on it. Some DLNA players support it but others don't: MA uses it on the players that say they do, and starts the next track itself when such a player still stops at the end of a track. The benefit is gapless playback where the player supports it and, on Squeezelite and Sonos, also crossfade. Full metadata will also be sent to the player which is currently playing.

**Track by track, started by Music Assistant**
Music Assistant starts each song when the last one ends. There's a pause between songs and no crossfade, and each song plays at its own sample rate. Most players can use this, but AirPlay and Snapcast players can't, because they always play everything as one long stream. The [MSX bridge](/player-support/msx-bridge/) uses this by default, so the TV shows how far through each song you are.

**Continuous stream**
Also known as flow mode. Instead of sending songs one at a time, Music Assistant joins the whole queue into one long stream, with no gaps or with crossfades. AirPlay and Snapcast players always play this way. Most players that can't queue up the next song themselves, such as Home Assistant media players, use it by default. It's also the only way to crossfade on players that can't play songs back to back with no gap, such as Google Cast.

The downside is that most players can't show what's playing on their own display, because to them it's all one long song. Some players can show it anyway, using the [track info](/settings/individual-player/#send-track-info-in-the-stream-icy) that Music Assistant can add to the stream (ICY).

NOTE on player support: Always prefer a native Player provider within Music Assistant over a generic imported player from Home Assistant!
The media players within Home Assistant are designed with automation of the player/music in mind, not to provide an optimal streaming experience itself.
Native player providers in Music Assistant have been tweaked optimally to give the best (audio) quality and experience as well as supporting imported features such as grouping and enqueuing.

## Player Perfect Sync

Audio sync between speakers is only possible if there is accurate knowledge of the exact (millisecond-precise) timestamp a player played each audio frame. In practice there are 2 common strategies used to sync audio:

1) Sending timestamped frames to each player - there is one master clock and audio frames are sent to each receiving device in a sync group including the timestamp. So each player will have knowledge when it should play each frame and it can drop or inject frames to keep in sync. This strategy is often used in the proprietary protocols such as Google Cast, Sonos, Roon RAAT, BluOS and even Apple AirPlay (RAOP).
This is by far the best (most precise) sync method because each player is responsible for sending the correct audio frames to the DAC (or digital transport).

2) Server-side corrected sync. Each player is sent the audio stream from the centralized source and then the server keeps track of each player's latency and corrects it by pausing/forwarding, playing faster/slower or injecting frames. This is easier to implement because the only thing needed client-side is accurate progress reporting of the client (how many milliseconds it played) and the server contains all the centralized logic to keep the sync. This is used by, for example, Squeezelite and Snapcast.

How well the time synchronisation works depends on multiple factors but often it will be found that strategy 1 is superior to strategy 2 and/or strategy 2 needs tweaking to get it right. For example, on Snapcast skipping may be heard (small disturbances to the sound while its adjusting) and Squeezelite works less optimally with WiFi based devices due to changing player latency.

RECOMMENDATION: To have the best synced audio experiences of players, try to stick with one ecosystem and, if possible, choose one of the options that implement strategy 1 (proprietary protocol). 

AirPlay is favoured because it a very good sync protocol that originally was proprietary but has been reverse engineered. AirPlay targets are now available in both commercially available audio gear (even high end equipment) and DIY devices. It outperforms all the strategy 2 stream protocols by a wide margin. The same applies to a $35 Chromecast audio puck with the Google Cast protocol. It works really well out of the box.
