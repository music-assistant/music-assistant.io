---
title: "Playback"
description: The defaults every player follows, such as smart shuffle, autoplay, crossfade and volume normalization
---

# Playback <img src="/assets/icons/play-button.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

**Settings → Players → Playback** holds the defaults every player follows. What playing an item does is set on [Play & queue](/settings/play-and-queue/), and what clicking one does in each user's [profile](/settings/profile/#tap--play). Smart shuffle, autoplay, crossfade and volume normalization are set on a global level here and can be overridden for each player in its own [playback settings](/usage/#the-queue). Only administrators see this page.

Some settings are only shown when the **Show advanced settings** toggle in the header of the **Options** card is on, and the toggle is remembered for your user.

![image](/assets/screenshots/settings-player-queues.png)

## General

- <b>Volume step size (0 = automatic).</b> Defaults to zero which enables an adaptive mode where the step size is smaller at the ends of the range. When set, this determines how much the volume change when an up or down command is received (e.g. mouse wheel click, slider tap, HA action)

## Smart shuffle

<a href="/assets/screenshots/settings-player-queues2.png"><img src="/assets/screenshots/settings-player-queues2.png" alt="Preview image" style="width: 800px;"  loading="lazy" /></a>

Smart Shuffle enhances standard shuffle behavior by intelligently reducing repetition. Instead of selecting tracks purely at random, songs and artists that have been played recently are deprioritized, resulting in a more evenly distributed listening experience and reducing the likelihood of the same tracks being repeated when playlists are replayed. Smart Shuffle is always applied when playing a dynamic playlist, regardless of this setting.

- <b>Smart shuffle.</b> `Disabled [default]` or `Enabled`. When enabled, the shuffle button uses Smart Shuffle instead of a plain random shuffle
- <b>Avoid replaying the same song heard within.</b> How long a song that has already been heard is pushed toward the back of the queue. From `Off` to `4 weeks`, default `1 week`. Setting is only visible when the advanced toggle is on
- <b>Avoid replaying the same artist heard within.</b> The same for artists. From `Off` to `2 hours`, default `30 minutes`. Setting is only visible when the advanced toggle is on
- <b>Minimum gap before repeating a deliberately-duplicated song.</b> When the same song is added to the queue more than once on purpose, this is the shortest time before it may play again. From `Off` to `24 hours`, default `3 hours`. Setting is only visible when the advanced toggle is on

**Optimize order for Smart Fades** is an optional Smart Shuffle setting, shown when the advanced toggle is on. When Smart crossfade is active, Music Assistant uses existing Smart Fades analysis to arrange upcoming tracks so Smart Fades has a better chance of creating a smooth transition between consecutive tracks. It considers tempo, musical key and how the energy changes from the end of one track to the start of the next. Songs and artists played recently are still deprioritized according to the Smart Shuffle settings. No new analysis is started for this, and tracks without analysis are neither preferred nor penalized. Smart Fades still decides how the actual transition is mixed when the tracks play.

## Autoplay

**Enable Autoplay by default** starts out on, so a queue keeps playing after its last track. Each queue can still turn it on or off from the player controls, and a queue that was not changed follows this setting. Autoplay can't be on while repeat is on. A dynamic playlist, such as an [Endless Mix](/usage/#endless-mix), keeps filling the queue by itself, so Autoplay plays no part there. See [Autoplay](/usage/#autoplay) for where its tracks go in the queue. The **Autoplay source** setting has five options as follows:
- <b>Automatic — similar tracks, falling back to your library (default).</b> New tracks similar to what was recently played are requested from the music providers. If no provider is able to supply similar-track recommendations (for example, when only local files are used), an endless mix drawn from the library is used instead, so playback will not stop

- <b>Similar to what you played.</b> Tracks that resemble the most recently played items in the queue are fetched from the connected music providers and appended to the queue. This mode relies on a provider that offers similar-track recommendations; if none is available, no tracks are added

- <b>Infinite mix from your library.</b> Tracks are selected from the local library, with preference given to those that have been played the least. The selection is biased towards the genres of the items that were played most recently; when too few matching tracks are found, the mix is topped up with random tracks from across the whole library.

- <b>Tracks from a playlist.</b> Tracks are taken from the playlist chosen in the **Autoplay playlist** box, which appears when this option is selected

- <b>Similar artists.</b> When the queue runs out, a similar artist of the last track's artist is added, one with no track in the queue yet. It is queued the same way as playing that artist. With an album order in [<b>Order to play an artist in</b>](/settings/play-and-queue/#which-tracks-play), all its albums play whole, one after the other, if shuffle is off. Autoplay does not change the queue's shuffle. If no similar artist is left, no tracks are added. This option needs a music provider that supplies similar artists

## Crossfade

Crossfade can be enabled or disabled by default on all queues via a setting here and also can be turned on and off via the button at the top of the [Now Playing view](/ui/#now-playing-view). Crossfade works when a player's [Playback method](/settings/individual-player/#playback-method) is **Continuous stream**. It also works with **Track by track, queued on the player**, but only on players that can play gapless by themselves. Which crossfade mode will be enabled can be set here on a global level but can be overridden on a per player basis as well. [Smart crossfade](/audio-analysis/smart-fades/) is the default. It needs the Smart Fades analysis provider and an **Audio buffer size** of `Balanced` or larger; without them the option is greyed out and Standard crossfade is used. Smart Fades automatically analyzes each track’s tempo and beats to create seamless, musically aligned transitions between songs. It adjusts BPM, aligns downbeats, and applies EQ-based mixing for smoother fades—falling back to standard crossfade if analysis fails. **Level-triggered crossfade** watches the outgoing track's volume drop to decide when to start the next song, trims dead silence at track ends and starts (while keeping quiet intros intact), and supports asymmetric radio-style transitions where the incoming song starts at full volume while the outgoing track fades underneath. It runs on any hardware without needing the Smart Fades analysis provider. Standard crossfade smoothly overlaps the end of one song with the start of the next using a simple volume fade. The **Standard crossfade duration (seconds)** (default 8) appears when Standard crossfade is selected, and this is the only place it can be set.

When **Level-triggered crossfade** is selected here, choose a **Level-triggered preset**:

- **Radio** (default). Waits for the outgoing track to drop (-25 dB), starts the next track right away at full volume, and ducks the outgoing tail smoothly while protecting cold endings and quiet outros
- **Club.** Overlaps earlier and tighter for continuous high-energy playback
- **Gentle blend.** Fades the next track in softly alongside a smooth outgoing fade
- **Gap killer only.** Trims dead silence between tracks with zero overlap
- **Custom.** Enables the tuning sliders below so you can dial in your own transition:
  - <b>Trigger level (dB).</b> How far the outgoing track drops before starting the next track (-48 to -1 dB, default -25). Higher values (such as -12 dB) overlap earlier; lower values wait longer to protect cold endings and quiet outros
  - <b>Maximum overlap (seconds).</b> Caps the longest overlap allowed on long fade-outs (0 to 20 seconds, default 8.5). Set to `0` to trim silence without overlapping. Setting is only visible when the advanced toggle is on
  - <b>Fade-out shape.</b> Controls how quickly the outgoing track fades down (1.0 to 4.0, default 1.7). `1.0` is a straight fade; higher values duck down faster at the start so the next track stands out. Setting is only visible when the advanced toggle is on
  - <b>Fade-in ramp (%).</b> Percentage of the overlap spent ramping the incoming track up (0 to 100%, default 0%). `0%` starts the next track right away at full volume; `100%` fades it in across the full overlap. Setting is only visible when the advanced toggle is on

- <b>Allow crossfade between tracks from the same album.</b> Not enabled by default as it may not be desirable particularly for live albums. Setting is only visible when the advanced toggle is on

## Volume normalization

<b>Volume normalization.</b> [Volume Normalization](/faq/how-to/#use-volume-normalization-how-does-it-work) is enabled by default and works to eliminate volume differences between media items and sources. It can be overridden on an [individual queue basis](/usage/#the-queue).

Two settings control how this works. **Volume normalization method for tracks** also covers podcast episodes and audiobooks, and **Volume normalization method for radio streams** covers radio. You set them separately, and both only show when the advanced toggle is on.

The best result comes from a loudness measurement of the audio. Tracks tagged with ReplayGain or R128 loudness values supply one directly, and Music Assistant uses those in preference to measuring anything itself. Everything else it measures on its own: your local library automatically in a nightly background scan, and anything played, including streaming services, while it plays, so those are covered from the second play onwards. The options differ mainly in what happens before a value exists:

- **Automatic** (default). Uses the measurement if there is one. If not, it makes a best guess from similar things it has measured, such as the same album, artist, podcast or music service. If it has nothing to go on, it uses the fixed gain level below. The volume may then be [corrected once, slowly](/faq/troubleshooting/#the-volume-changes-during-a-track), the first time something plays. When you play an album, all of its tracks get the same adjustment once the loudness of most of them is known, so they keep their balance
- **Fallback fixed gain**. Uses the measurement if there is one, and the fixed gain level below if not. When you play an album, its tracks get the fixed gain until the loudness of most of them is known, and from then on all the same adjustment
- **Measured loudness**. Only changes the volume of things that have been measured. Anything else plays at its own volume. When you play an album, its tracks are adjusted only once the loudness of most of them is known, all by the same amount
- **Fixed gain**. Ignores measurements and changes the volume of everything by the fixed gain level below
- **Disabled**. Leaves the volume of everything as it is

Once something has been measured, **Automatic**, **Fallback fixed gain** and **Measured loudness** all use that measurement. They only differ in what happens before then.

A radio station is measured every time you listen to it, and its measurement is saved after 10 minutes, so until then the radio setting decides its volume. With **Automatic**, a station starts at the volume of its last measurement and can be corrected once, slowly, when it sounds louder or quieter than last time. And volume normalization also has to be turned on for each player. These settings control how it works, not whether it's on. [Technical Information](/faq/tech-info/#volume-normalization) explains how the value is chosen, and when the album's value is used instead of the track's.

<b>Fixed/fallback gain for tracks / radio streams (dB).</b>

How much to turn the volume up or down, in dB, when a set volume is used. That happens with **Fixed gain**, with **Fallback fixed gain** when there's no measurement, and with **Automatic** when it has nothing to go on. Negative numbers make it quieter. You can pick from −20 to +10 dB, and the default is −6. **Measured loudness** and **Disabled** don't use it. Tracks and radio have separate values, and the tracks value also applies to podcast episodes and audiobooks. Both only show when the advanced toggle is on.

![image](/assets/screenshots/settings-streamserver-audio.png)

- <b>Target level for volume normalization (LUFS).</b> The loudness, in LUFS, that volume normalization aims for. The default is -14 LUFS and a value between -23 and -12 LUFS is recommended. See [Technical Information](/faq/tech-info/#volume-normalization). Setting is only visible when the advanced toggle is on

## Playback

- <b>Stop a paused player after (seconds).</b> How long a player may stay paused before Music Assistant stops it to free the audio it holds. It starts at 30 seconds. Once stopped, the player shows as idle, and pressing play still continues where you paused. Not every player can stay paused for long. Setting is only visible when the advanced toggle is on
- <b>Audio buffer size.</b> Controls how much audio is buffered in memory. A larger buffer improves playback stability and seeking but uses more memory. The options are `Maximum [default]`, `Minimal` and `Balanced`. The options are filtered depending upon system RAM. Minimal (60s buffer) is always available, Balanced (300s) requires a nominal 4 GB of RAM, and Maximum (1200s) requires a nominal 8 GB of RAM. If total memory can't be determined then all three presets are offered although the default in that case is, conservatively, Minimal.

## Announcements

- <b>Announcement text-to-speech engine.</b> Which engine is used to generate [announcements](/integration/announcements/) sent from within Music Assistant. The engines on offer come from your plugins, such as the [Home Assistant Plugin](/ha-plugin/#ai-and-text-to-speech-engines). Unless you pick one, it follows the default text-to-speech engine from [**Settings → AI**](/settings/ai/)
