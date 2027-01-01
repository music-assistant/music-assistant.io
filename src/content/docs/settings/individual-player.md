---
title: "Individual Player Settings"
---

# Individual Player Settings <img src="/assets/icons/settings-individual-player-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

**Settings → Players** lists your players, with the lights, screens, audio inputs and controllers, such as remotes and volume knobs, in sections of their own below them. **Add group player** creates a [group player](/faq/groups/). The tiles at the top lead to [Playback](/settings/playback/) and [Play & queue](/settings/play-and-queue/), the defaults every player follows, and to [Player support](/settings/player-provider/). Selecting a player opens its settings, described on this page.

A player's settings start with rows that each open a page of their own: **Playback**, **Room correction**, **DSP**, **Player options**, **Output protocols** and **Player controls**. Below them, the **Options** card holds the settings of the player itself, such as hiding it, exposing it to Home Assistant and announcements. A group player keeps the settings of the group, such as its members, in that card too, and has no **Output protocols** row. The sections below describe each of them. The **Documentation** button at the top of a player's settings opens this page. Some items are hidden unless the **Show advanced settings** toggle is on. Not all players have all the rows and settings listed. Reference can be made to the [Player Summary Table](/player-support/) to identify some of the functionality that should be available for a given player type otherwise visit the settings page for the player. 

![image](/assets/screenshots/individual-player-settings.png)

Music Assistant makes one player of each device, however many ways it can reach it. A speaker that Music Assistant reaches through its own provider and also over AirPlay or Chromecast is one player, and each of those ways is a protocol of that player. The protocols show as chips at the top of the page and in the players list, and each has its own section on the [Output protocols](#output-protocols) page. A chip is faded while its protocol can not be used.

The **Configure player** button, which reads **Reconfigure player** once the player is set up, starts the setup of a player, such as pairing it. When more than one of its protocols can be set up, you pick which one from a drop down box.

## A player that is unavailable or needs setup

A player stays in Music Assistant while its device is switched off or off the network, with its settings and its queue. It shows as unavailable until the device is back, and its queue then still holds what it was playing, ready to resume. A player whose Power control is set to cut its power, such as a smart plug, shows as switched off instead, see [Switching the player itself on and off](/ha-plugin/#switching-the-player-itself-on-and-off). Its settings can be opened and changed meanwhile.

In **Settings → Players** an unavailable player has an hourglass ⧖ beside it. A player that can not play until you set something up says why, such as **Pairing required** or **Password required**, with a **Start setup** button that takes you through it. A player that can still play over another of its protocols stays available meanwhile, and the protocol that waits for setup shows as unavailable on the [Output protocols](#output-protocols) page.

## Troubleshooting a player

When a player stutters, pauses between tracks or plays out of sync, pick **Troubleshoot** at the top of its settings, or in its ⋮ menu. The [troubleshooter](/faq/troubleshooting/#a-player) asks what you notice, suggests the setting that helps and saves it for you. **Troubleshoot** at the top of **Settings → Players** starts by asking which player, and also helps when a player is not found.

## Disabling and deleting players

The ⋮ menu of a player, in the players list or at the top right of its settings, has **Disable** and **Delete**.

- <b>Disable.</b> Takes the player out of every player list in the app. Its settings and queue are kept, and the players list in the settings still shows it, marked as disabled. **Enable** brings it back as it was
- <b>Delete.</b> Removes the player with its settings and its queue. Any player can be deleted. A device that is still on the network comes back as a new player with its default settings; a deleted group is gone for good

The ⋮ menu at the top right of **Settings → Players** has two options for players whose device is gone:

- <b>Hide unavailable players.</b> Leaves unavailable players out of the list. It is off to start with and remembered once you change it. While it is on, the ⋮ button shows a dot. Players that need setup and disabled players stay listed
- <b>Remove unavailable players.</b> Deletes every player whose device can no longer be found, after asking you to confirm how many. It leaves alone the players that need setup, disabled players, and players whose provider is disabled or not running. Right after Music Assistant starts, or a player provider is added or reloaded, its players get a minute to be found again first; if nothing else can be removed meanwhile, the app asks you to try again in a few seconds. Only shown to users who may change player settings

## Playback Settings

This is a link to the player's own [playback settings](/usage/#the-queue). The defaults for all players are set in the [Playback](/settings/playback/) settings

## Room Correction

This is a link to the room correction of the player, which measures your room and corrects what it does to the sound. The right side of the row shows the name of the active correction, **Off**, or **Not measured** when the player has no saved correction. See [Room Correction](/room-correction/) for the full description.

## DSP Settings

All providers have the option to apply <a href="https://en.wikipedia.org/wiki/Digital_signal_processing" target="_blank" rel="noopener noreferrer">Digital Signal Processing</a> (DSP) filters to the audio stream. This section is where the DSP is configured for each player, which means that each player has its own independently configurable DSP settings.

Full details of the DSP capabilities and the filters that are available can be found in the [Digital Signal Processing](/dsp/) section of the documentation.

## Player Options

Some players (e.g. [MusicCast](/player-support/musiccast/) have [unique control features](/player-support/#player-options) which are fully described in the documentation for the relevant player provider 

## General Settings

- <b>Hide this player in the user interface.</b> This setting, when enabled, leaves the player out of the [Player List](/ui/#player-list) and every other place where you pick a player, including the players shown when adding to a group. A hidden player keeps working. It stays listed in a group it is already in, so you can take it out again, and the settings of a group still show it as a member. This setting is off by default, except for a web player or the app on a device. For those it defaults to on, so the player is hidden on other devices but still shows on the device it runs on. To take a player out of use altogether, [disable it](#disabling-and-deleting-players).
- <b>Expose this player to Home Assistant</b>. If disabled the player will not be imported into HA
- <b>Icon.</b> A material design icon is used in some parts of the UI and this can be configured on a per player basis
- <b>Play media overrides active group.</b> When this player is currently captured by an active group or sync session, an explicit Play Media command (e.g. starting a new playlist or track from Home Assistant) will release this player from the group/sync and play the new media directly on this player. Disable this to keep the legacy behaviour where Play Media is redirected to the group leader. Other commands (next/prev/pause/resume) are always forwarded to the group leader as they act on the existing playback

## Output Protocols

The **Output protocols** row opens a page with the protocols the player plays through and their settings.

- <b>Preferred output protocol.</b> The protocol the player plays through when you play to it. Only shown when the player has more than one. The device's own protocol is marked *(native)*, and the setting starts on it when it can play; a player without one starts on **Auto-select**, which picks the protocol that suits the device best. A protocol that can not be used right now is greyed out with the reason, such as *This output must be set up before it can be used.* When the player is grouped with other speakers, Music Assistant may play through another protocol that the whole group can use, see [Streaming Protocols](/usage/#streaming-protocols)

Each protocol then has its own configuration section. Each one except the device's own protocol can be switched off for this player with **Enable this protocol on this player**. A protocol whose toggle says *(experimental)* is switched off until you turn it on yourself, with a warning above the toggle explaining what to expect. The [Audio Pipeline](/audiopipeline/) view shows which protocol a player is actually using and what the audio quality is at each stage.

### Settings shared by most protocols

The settings below appear under most protocols and mean the same thing wherever you see them. **Most people never need to change any of them.** The defaults are chosen to work on the widest range of hardware, and the usual reason to come here is that something is not playing properly.

Two things to know about them:

- Apart from **Playback quality** and **Playback method**, they are only visible when the `Show advanced settings` toggle is on. A player that can play 5.1 or 7.1 always shows **Output channel mode** and the settings for [surround sound](#surround-sound)
- Changing one reloads the player, so anything currently playing stops briefly

Not every player shows every setting, and that is normal. A provider can set its own default, or hide a setting where it does not apply. Some also depend on what the player can do, so a player that always streams the queue in one go offers only **Continuous stream** as its **Playback method**, and a player that reports its own capabilities has no **Sample rates supported by this player** setting. Where a player differs from the defaults below, its own page says so.

AirPlay, Sendspin and Snapcast do not stream over HTTP, so those players show only **Output channel mode**, **Playback quality** and **Playback method** from this list. The [Sendspin](/player-support/sendspin/#settings) and [Snapcast](/player-support/snapcast/#player) pages describe how **Playback quality** works there.

#### Playback quality

How Music Assistant sends audio to this player, in one of three levels. Each kind of player starts on the level that works best for it, and a player you have not changed follows that level. A level the player cannot play is greyed out with the reason.

**Lossless, uncompressed** is the lossless level that works on the most players. **High quality, compressed** is the most reliable one when a player or the network struggles: pick it on weak Wi-Fi or when playback stutters or stops.

<details>
<summary>What each level does</summary>

| Level | Behaviour |
| --- | --- |
| **Lossless, uncompressed** | Full quality without compression, sent as WAV (PCM on Sendspin and Snapcast). Needs the most bandwidth, so best on a wired connection or good Wi-Fi |
| **Lossless, compressed** | Full quality in a smaller size, sent as FLAC (ALAC on AirPlay). Easier on Wi-Fi, but not every player plays it reliably |
| **High quality, compressed** | Much smaller, with a quality loss that is hard to hear, sent as MP3 (AAC on Fully Kiosk, Opus on Sendspin, OGG or Opus on Snapcast) |

</details>

It is the first setting of each protocol, with the settings for radio and live sources right below it. On some players, such as DLNA players, the playback quality also decides whether you can pause and seek on the player itself, see [Pausing and seeking on the player itself](#pausing-and-seeking-on-the-player-itself).

#### Playback quality for radio

How Music Assistant sends radio stations to this player. Only shown on players that offer more than one playback quality level.

**Follow the station** is the default and the right choice for almost everyone. A station that sends compressed audio, such as MP3 or AAC, gains nothing from a lossless level, so it is sent compressed. Pick another option if a player does not play radio well this way.

<details>
<summary>What each option does</summary>

| Option | Behaviour |
| --- | --- |
| **Follow the station** *(default)* | A station that is known to send compressed audio is sent compressed. Any other station, lossless or unknown, plays at the level set under **Playback quality** |
| **Same as playback quality** | Every station plays at the level set under **Playback quality** |
| **Lossless, uncompressed**, **Lossless, compressed** or **High quality, compressed** | Every station plays at that level |

</details>

#### Playback quality for live sources

How Music Assistant sends live sources, such as [Spotify Connect](/plugins/spotify-connect/) and the [AirPlay Receiver](/plugins/airplay-receiver/), to this player: **Same as playback quality** or one of the three levels. **Lossless, uncompressed** gives the shortest delay before you hear them.

Most players start on **Same as playback quality**; providers that start on **Lossless, uncompressed** say so on their own page. Pick another level if live sources do not play reliably on your player. A level your player cannot play live sources at is greyed out, with the reason next to it.

#### Pausing and seeking on the player itself

This is not a setting of its own. It follows from **Playback quality** and **Playback method**, and applies to Sonos (S2), DLNA and Google Cast players.

Normally Music Assistant sends a track as a stream without a known length, which every player can play. A player cannot jump around in such a stream, so a seek made in the player's own app or on its display does nothing, and the player may not show how long the track is. Pausing, seeking and skipping from Music Assistant always work.

With both of the following set, each track is sent with a known length instead, and so is a podcast episode or an audiobook:

- **Playback method** is anything except **Continuous stream**
- **Playback quality** is **Lossless, uncompressed** or **High quality, compressed**. On Sonos (S2) players and on Cast devices from Google or Samsung, **Lossless, compressed** works as well, except on a single Chromecast Audio or Google Nest Hub with a 24-bit rate or a rate above 48 kHz selected

The player then shows the real length of the track, and you can pause, resume and seek on the player itself: in the Sonos app, on the progress bar of a Cast display, or with the app, remote or buttons of a DLNA player. Music Assistant follows what the player does.

Sonos and Google Cast players are set up like this by default, and so are DLNA players that can queue up the next song themselves. Other DLNA players use **Continuous stream** by default.

On a DLNA player, **Lossless, compressed** is always sent as a stream, because its size is not known before the audio is encoded. Radio stations, a track played at another speed and everything in a continuous stream are sent as a stream on every player.

A few things to know:

- A pause made on the player counts as a pause in Music Assistant. Once it lasts longer than **Stop a paused player after (seconds)** in the [playback settings](/settings/playback/), 30 seconds by default, the queue is stopped. Press play in Music Assistant to carry on, or on a Sonos speaker, press play on the speaker or in the Sonos app
- A player that fails on a stream without a length may play fine this way. If a DLNA player stops, restarts or loops part way through a track, try it

#### Playback method

Decides how Music Assistant sends the songs in your queue to this player, either one at a time or joined together as one stream. You'll find it below the playback quality settings. Each player starts on the option that suits it best. Options your player can't use are greyed out, with a short note saying why

<details>
<summary>What each method does</summary>

| Method | Behaviour |
| --- | --- |
| **Track by track, started by Music Assistant** | Music Assistant starts each song when the last one ends. There's a pause between songs and no crossfade. Each song plays at its own sample rate |
| **Track by track, queued on the player** | The player gets its next track ahead of time and moves on by itself. The player shows each track and its progress. Gapless and crossfade where the player supports them |
| **Continuous stream** | Music Assistant joins the whole queue into one long stream. This is also known as flow mode. Every song plays at the sample rate of the first song. Gapless playback and crossfade work on every player |

</details>

Each player uses the option that suits it best by default:

- Players that can queue up the next song themselves, such as Sonos, Google Cast and Squeezelite, use **Track by track, queued on the player**.
- Most players that can't, such as Home Assistant players, use **Continuous stream**.
- A few players use something else, such as [Raumfeld](/player-support/raumfeld/) on **Continuous stream** and the [MSX bridge](/player-support/msx-bridge/) on **Track by track, started by Music Assistant**. Check the page for your player to see which option it uses.

Most players can also be set to **Track by track, started by Music Assistant**. Two kinds of player can't use it:

- Players that always play everything as one long stream, such as AirPlay and Snapcast, have **Continuous stream** as their only option.
- Sonos (S2) speakers always move on to the next song by themselves.

Set it to **Continuous stream** if the player leaves a gap between tracks, fails to move on to the next track, or cannot do gapless playback at all. The trade-off is that most players stop showing track information on their own display, because they only ever receive one long "track". The ICY setting below can put some of it back. [Track Queueing](/faq/tech-info/#track-queueing) explains the difference in more detail.

With a continuous stream, every song plays at the same sample rate as the first song, or the closest one the player supports. Later songs are converted to match. If you want each song to play at its own sample rate, choose one of the Track by track options.

This setting also decides whether crossfade and the [audio overlay](/music-providers/ambient-sounds/#using-ambient-sounds-as-audio-overlay) work:

- Crossfade always works with **Continuous stream**. It also works with **Track by track, queued on the player**, but only on players that can play gapless by themselves, such as Sonos and Squeezelite. Other players, such as Google Cast, need **Continuous stream** to crossfade.
- The audio overlay only works with **Continuous stream**, on every player.

If this setting doesn't allow crossfade, the crossfade button in the [Now Playing view](/ui/#now-playing-view) is greyed out. Hover over it, or tap it, to see why. If you turn on the audio overlay and this setting doesn't allow it, you'll see a message telling you what to change. Players that already crossfaded or used the overlay before the update were switched to **Continuous stream** for you, so they keep playing the same way.

Radio stations and other live streams ignore this setting and always play as their own stream.

A [group player](/faq/groups/#group-players) doesn't have its own **Playback method**. It uses the setting of the speaker that leads the group. A [Universal Group](/faq/groups/#universal-groups) always plays a continuous stream.

#### Send track info in the stream (ICY)

Puts the title and artist into the audio itself, so the player can show what is playing on its own display or in its own app. It applies to everything the player gets as one long stream:

- Your queue, when **Playback method** is **Continuous stream**
- Radio stations
- Live sources, such as Spotify Connect and the AirPlay Receiver

Sonos and Raumfeld players start on **Basic**, other players on **Off**. Turn it on if your player shows nothing useful while one of these plays. Start with **Basic**, and move to **Full** if you want cover art as well. Not every player shows the track info, and some handle it badly, so if playback becomes unreliable, step back down or turn it off again.

Players that have no use for it, such as Google Cast and Squeezelite, do not have this setting.

<details>
<summary>What each option does</summary>

| Option | Behaviour |
| --- | --- |
| **Off** | No track info is sent. The player may then not show which track is playing |
| **Basic: title and artist** | Title and artist only. Works with most players |
| **Full: title, artist and cover art** | Also sends the cover art. Some players handle this badly, so use **Basic** if you see playback issues |

</details>

#### Sample rates supported by this player

The sample rates and bit depths this player can be sent without resampling. Anything higher is resampled down to fit. `44.1 kHz / 16 bit` and `48 kHz / 16 bit` are selected by default.

You choose the rates from a drop down list of checkboxes, and the ones you pick are then shown as chips in the field, so you can see the whole selection at a glance.

Rates go up to 384 kHz / 24 bit, though most providers narrow that list to what the device plausibly handles. On most players the selection is a safe starting point rather than something detected from the device, and the higher rates are there for you to try. If your player genuinely supports them, add them and you will get better quality. If playback breaks or the player falls silent, remove them again. Manufacturers vary, so test rather than assume. Some providers do detect the device's capabilities and set this for you, and those pages say so.

#### Output channel mode

Whether the player receives both channels, one channel, or a mono mix of the two. `Stereo` by default.

The usual reason to change it is building a stereo pair from two players. Set one to `Left channel only` and the other to `Right channel only`, then group them.

A player that can play surround sound also offers `5.1 surround` and `7.1 surround`, see below.

#### Surround Sound

Music in 5.1 or 7.1 plays on every player. What you hear depends on the player:

| Player | Surround music | Stereo and mono music |
| --- | --- | --- |
| Set to stereo, which is the default | Mixed down to stereo. The subwoofer channel is left out | Plays as it is |
| **Output channel mode** on `5.1 surround` or `7.1 surround` | Plays in surround | As set in **Stereo upmix** |
| A [home theater set](/player-support/sendspin/#home-theater-sets) of Sendspin speakers, 3.0 to 7.1 | Plays on the speakers of the set | As set in **Stereo upmix** |
| A stereo pair, or a player with only a subwoofer added | Mixed down to stereo, as on a stereo player | Plays as it is |

`5.1 surround` and `7.1 surround` are offered on [Sendspin](/player-support/sendspin/) players, when the device reports that it can play them. If such a player still plays in stereo, check its **Playback quality**: the device has to offer the layout at that quality too. A home theater set has no **Output channel mode**, as its layout decides what it plays.

Some [Sonos soundbars](/player-support/sonos/#surround-sound) offer `5.1 surround` too. They get stereo music in stereo, so they have no **Stereo upmix**.

A player that decodes Dolby Atmos itself also has **Audio passthrough** when it is set to `5.1 surround`. With `Dolby Atmos` picked there, an Atmos file from your own music files goes to the player exactly as it is, without DSP, volume normalization and crossfade. See [Dolby Atmos on Sonos soundbars](/player-support/sonos/#dolby-atmos).

7.1 music on a 5.1 player plays the rear channels on the surround speakers. 5.1 music on a 7.1 player leaves the rear speakers silent.

With one of the Track by track options as the [Playback method](#playback-method), there is no crossfade between a stereo track and a 5.1 or 7.1 track.

In a group that plays with **Continuous stream** as its [Playback method](#playback-method), surround music only plays in surround when every player in the group has the same layout. Otherwise all of them get the stereo mix, which a player with more speakers plays as set in its **Stereo upmix**.

When a track has both a stereo and a surround copy, a player that plays surround gets the surround copy and every other player the stereo copy, see [Stereo and surround copies](/source-selection/#stereo-and-surround-copies).

**Stereo upmix** sets how stereo and mono music plays on a player with more than two speakers. It also applies to radio and live sources, and does not change music that is already in 5.1 or 7.1.

| Option | Front speakers | Center | Surround and rear speakers |
| --- | --- | --- | --- |
| **Off (front speakers only)**, the default | Left and right | Silent | Silent |
| **All channel stereo** | Left and right | Silent | The left channel on every left speaker, the right channel on every right speaker |
| **Surround upmix** | Left and right, without what moves to the other speakers | What both channels share, such as most vocals | The rest of the sound, spread around you |

On a set without surround speakers, **All channel stereo** is the same as **Off**.

All three sound about as loud, with similar bass. The deep bass stays on the front speakers, unless a subwoofer takes it over. That is the case on a home theater set with a subwoofer, and on a 5.1 or 7.1 player with **Bass management** on. On a 5.1 or 7.1 player without it, the subwoofer channel stays silent with stereo music.

**Bass management** plays the bass of all speakers on the subwoofer, for a 5.1 or 7.1 player with small speakers. It is off by default. Leave it off when your amplifier or receiver already does this. **Crossover frequency** sets the point below which the subwoofer takes over. It can be from 40 to 200 Hz, and the default is 80 Hz. Very loud bass is turned down a little to keep it from distorting. A home theater set has [crossover settings of its own](/player-support/sendspin/#with-a-subwoofer) instead.

To adjust the sound of each speaker, or to set how far away it is, see [DSP on 5.1 and 7.1](/dsp/#surround-sound).

## Group Player Settings

For group players the following settings will be seen. **Group members** and **Allowed members** are both chosen from a drop down list of checkboxes, with the players you pick then shown as chips in the field.

- <b>Group members.</b> The players that belong to this group
- <b>Enable dynamic members</b> toggle. This setting is available for [Sync and Universal Groups](/faq/groups/). When enabled, it is then possible to add and remove members from these group types
- <b>Allowed members</b>. Limit which players can join this group. Leave empty to allow any sync-compatible player. This can be used to reduce the list of players that show up for joining in case you have a lot of players. Only shown when the advanced toggle is on
- <b>Allow crossfades between tracks of different sample rates</b>. Enable this option to allow crossfades between tracks that have different sample rates (e.g. 44.1kHz to 48kHz). Disable this option if you experience audio glitches during transitions between tracks. Only shown when the advanced toggle is on

## Announcements Configuration

These settings decide whether an [announcement](/integration/announcements/) to this player starts with a chime, and how loud it plays. All but the first are only shown when the advanced toggle is on.

- <b>Pre-announce TTS announcements.</b> Plays a chime before a spoken message. On by default
- <b>Custom (pre)announcement chime URL.</b> The address of a sound to play as the chime instead of the built-in one. It has to end in the name of an audio file, such as `chime.mp3`
- <b>Volume strategy for announcements.</b> What the volume of an announcement is based on. There are four options: `Absolute volume`, `Relative volume increase`, `Volume increase by fixed percentage [default]` and `Do not adjust volume`. See [Volume](/integration/announcements/#volume) for what each of them does, with examples
- <b>Volume for announcements.</b> The number that goes with the strategy, such as the percentage to raise the volume by
- <b>Minimum volume level for announcements</b> and <b>Maximum volume level for announcements.</b> An announcement never plays below the minimum or above the maximum, which start out at 15 and 75. This also applies to a volume you give with the announcement itself. With `Do not adjust volume`, they only apply when you give a volume that way

A group player only has the two settings for the chime. Each speaker in the group uses its own volume settings.

![image](/assets/screenshots/announcements-settings.png)

## Player Controls

The **Player controls** row opens a page with these settings. Each player has a number of options available to control the behaviour of the power, volume and mute controls in the MA UI. By default, if a device supports these controls then that native behaviour will be used or if the control is not supported then it will be disabled in the UI (the setting will indicate NONE). It is also possible to manually disable the controls by changing the setting to NONE. Some of the options require the advanced toggle to be enabled before they can be seen.

It is possible to map other HA entities to the MA player controls. in order for this to be an option the HA entities need to be first exposed to MA via the settings in the [HA Plugin](/ha-plugin/).

**Power** If a player does not support power but it is desired that the player has an on and off state then a FAKE option is available which will simulate the on/off functionality. Native power control assumes the underlying device is in a standby mode and not physically powered off. A Home Assistant entity chosen here, such as a smart plug, is used to turn the player on and off, and playing to the player switches it on.

**Power control cuts the power of this player** Shown once a Home Assistant entity is saved as the Power control. Turn it on when that entity cuts the power of the player itself. It starts out off, and cutting the power of a smart speaker or streamer is not recommended. [Switching the player itself on and off](/ha-plugin/#switching-the-player-itself-on-and-off) explains what it does.

**Start-up time (seconds)** How long the player needs after its power comes on before it can play, from 5 to 300 seconds. It starts at 30; raise it when playback fails right after the player was switched on. This is an advanced setting, and it can be changed once **Power control cuts the power of this player** is on.

**Volume** This allows the volume control to be defined or disabled.

**Mute** There is a FAKE option that will set the volume to zero and restore it when mute and unmute is commanded.

**Minimum and Maximum Volume** Two sliders allow the application of limits to the maximum and minimum values that are sent to the player. The volume sliders in the UI are rescaled so the full 0-100 range will still be seen. (Only shown when the advanced toggle is on)

**Smooth volume transitions** When you change the volume while music plays, it glides to the new level in about half a second instead of jumping to it. Off by default. Only shown for players that can do this: AirPlay and Squeezelite players, and Sendspin players when **Allow older Sendspin devices and apps** is off. On a speaker with a volume control of its own that also supports AirPlay, such as a Sonos or WiiM, it is greyed out unless **Volume** is set to Follow protocol. The volume then glides while the speaker plays over AirPlay. Volume changes of Music Assistant itself, such as for an announcement, stay instant.

**Automatically play/resume on power on** If the player supports power control then this option will cause the player to immediately start playing any items in the queue on power on.

**Power off when idle (minutes)** Turns the player off once it has been stopped for this many minutes. The default, 0, never turns it off. Greyed out while Power is set to NONE. Playing, an announcement or turning the player on starts the count over. Pausing does not count as stopped, but Music Assistant stops a paused queue after 30 seconds, so a forgotten pause still ends with the player turned off. A player in a group counts down on its own and leaves the group when it is turned off. Music Assistant can only tell a player is in use when the player reports that it is playing, so a TV or receiver used on another input can be turned off while you are using it.

## Audio Sources

Only shown when an audio source that plays into a chosen player is set up, such as [Spotify Connect](/plugins/spotify-connect/) or the [AirPlay Receiver](/plugins/airplay-receiver/). Each one has a switch, such as **Enable Spotify Connect on this player**, which makes this player available in it. It is the same setting as the **Connected players** list in that source's own settings, so changing one changes the other. Off by default.
