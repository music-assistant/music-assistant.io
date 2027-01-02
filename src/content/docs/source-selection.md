---
title: Which Source Plays
description: How Music Assistant chooses which copy of a track plays when it is available from more than one source, and the settings that change that choice
---

# Which Source Plays

The same track is often available from more than one place: as a file in your own collection, on a streaming service, or on two services at once. Music Assistant links those copies into one track in the [library](/usage/#the-library), so you see it once, and chooses which copy plays when you press play.

This page explains how that choice is made, and the settings under [**Settings → Music → Library settings**](/settings/music-provider-settings/#source-selection) that change it.

## How a copy is chosen

With the default settings:

- **An album plays all of its tracks from one source.** Music Assistant picks that source when you start the album, from the sources that have it: one of your [personal sources](/settings/user-management/#personal-and-shared-music-sources) first, if you have any, then a source that has every track of the album, then the one with the best quality. When the album plays from your files, it plays the files in that album's folder, even when its tracks are also linked to the files of another release
- **A playlist or folder plays from the source it comes from.** A Spotify playlist plays from Spotify, also for a track you have as a file, and a folder plays the files in it. A [Music Assistant playlist](/usage/#playlists) can mix tracks from several sources, so its tracks are chosen one by one, as below
- **A podcast or audiobook plays from the source you started it from**, so your listening progress stays with that account
- **Everything else is chosen track by track**: a track you play on its own, from search or a list, and the tracks of an artist or a genre. Your personal sources come first, if you have any, then the highest quality: hi-res before lossless, lossless before lossy, and a higher sample rate, bit depth or bit rate before a lower one. When two copies are about as good as each other, the one from Local files or a self-hosted server wins

When the chosen copy can't be played, for example because its source is offline, the next copy in line plays instead. With the same settings, Music Assistant makes the same choice every time.

## Stereo and surround copies

A track can have a stereo copy and a copy in 5.1 or 7.1, for example a stereo and a 5.1 file of the same album, or a 5.1 file next to the stereo version on a streaming service. A player that [plays surround](/settings/individual-player/#surround-sound) gets the surround copy, and every other player the stereo copy. A group that plays in stereo gets the stereo copy as well.

This comes before quality. A 5.1 player plays a lossy 5.1 copy rather than a lossless stereo one, and a stereo player plays the stereo copy even when the 5.1 copy is of a better quality. Your personal sources and **Prefer local** still come first, and [**Upgrade copies below**](#upgrade-copies-below) does not replace a copy that fits the player with one that does not.

An album still plays from one source. Music Assistant first picks the source with the most tracks that fit the player, even if another source has better quality. If that source has a track in both stereo and surround, the copy that fits the player plays.

## Which source plays

The **Which source plays** setting decides what wins when a track is available from more than one source. Music Assistant picks an album's source when you queue the album, so a change applies to albums you queue after it. Switching to **Best quality for every track** also affects albums already in the queue.

### Best quality

The default, as described above. The highest quality copy plays, while an album plays from one source, and a playlist or folder from the source it comes from.

For example, you have an album as FLAC files at CD quality, and it is linked to the same album on Qobuz in hi-res. The whole album plays from Qobuz. A playlist on your Spotify account plays from Spotify, also for the tracks you have as FLAC files.

### Prefer local

Your local and self-hosted sources come first: [Local files](/music-providers/local-files/), [Plex](/music-providers/plex/), [Jellyfin](/music-providers/jellyfin/), [Emby](/music-providers/emby/), [Subsonic](/music-providers/subsonic/) and the other sources that hold your own music rather than a streaming catalogue. Streaming services come after them, and the highest quality still wins within each group. An album still plays from one source, and a playlist or folder from the source it comes from, so a Tidal playlist still plays from Tidal.

For example, you keep your collection on Plex and subscribe to Tidal for everything else. An album you have on Plex plays from Plex, even when Tidal has it in hi-res, and the albums you only have on Tidal play from Tidal. When your copy of an album is missing tracks, those play from Tidal.

### Best quality for every track

Every track plays its best copy on its own, even inside an album, playlist or folder: your personal sources first, then the highest quality. This is how Music Assistant chose before this setting existed.

For example, a few tracks of an album you have as FLAC files are also on Qobuz in hi-res. Those tracks play from Qobuz, and the others from your files. An album can then switch between sources, and between releases, from one track to the next, which can break gapless playback.

Podcasts and audiobooks keep playing from the source you started them from, so your progress stays with that account.

## Upgrade copies below

**Upgrade copies below** sets the lowest quality you want to hear. It is off by default. When the copy that would play is below it, a better copy of the same track plays instead, if there is one, even when the album or playlist plays from another source or **Prefer local** is chosen.

When none of the copies linked to a track reaches the chosen quality, Music Assistant looks for the track on your other streaming services and keeps the copy it finds for the next time. A service that does not have the track is not asked again for a week. The lookup happens while the track before it plays, so only the track you start playback with can take a few seconds longer to begin, 5 seconds at most.

Only tracks in your library are looked up, and podcasts and audiobooks are not upgraded at all: they keep playing from the source you started them from, so your progress stays with that account.

| Option | What is upgraded |
| --- | --- |
| **Off** (default) | Nothing |
| **High-bitrate lossy** | Lossy copies below 256 kbps |
| **Lossless** | Every lossy copy |
| **Hi-res** | Every copy that is not hi-res |

The [Audio Pipeline](/audiopipeline/#basic-view) view shows the same quality levels, where high-bitrate lossy is called Standard quality.

For example, most of your collection is FLAC, but some albums you only have as MP3 files you ripped years ago, and you subscribe to Qobuz. Choose **Prefer local** and set **Upgrade copies below** to **Lossless**. Your FLAC files keep playing, and the tracks you only have as MP3 play from Qobuz when Qobuz has them. A track that is not linked to Qobuz yet is looked up there the first time it plays.

## Tracks and albums a service cannot play

A service sometimes lists a track or an album that it can't play for you, for example one that is blocked in your country, or an album on [iHeartRadio](/music-providers/iheartradio/). Music Assistant then tries to play it from somewhere else:

- **A track in a playlist** stays in the queue when your library has a copy of the same track, or when one of your other streaming services may have it. When it is its turn, the copy in your library plays, or the track is looked up on your other streaming services
- **An album you press play on** is looked up as a whole on your other streaming services, and plays from the first one that has it. This is only done for an album you play on its own, not for the albums of an artist, a genre or a folder

Only the same track or the same album is accepted, so not everything is found. What is found is remembered without adding it to your library, so the next time it plays without a lookup. A service that does not have it is not asked again for a week. Nothing is looked up for a track or album whose service is only offline for a moment.

## Playing a specific version

To hear one particular copy, open the track or album and go to its [Source Details](/ui/#source-details). Every copy it is linked to has a row there with a play button. That button plays exactly that copy, whatever the settings on this page would choose. For example the 5.1 version of an album on a stereo player, the Spotify copy of a track you also have as a file, or one of two releases of the same album on one service.

- **A track** plays from the copy you picked
- **An album** plays the tracks of the version you picked, in that version's order and all from that version. A track of the album in your library that this version does not have plays from the source Music Assistant would choose by itself

[**Upgrade copies below**](#upgrade-copies-below) does not replace a copy you picked. When that copy can't be played, for example because its source is offline, the next copy in line plays instead.

Your pick only holds for what that button puts in the queue. The next time you press play on the track or album itself, Music Assistant chooses again.

## Seeing which source plays

The [Audio Pipeline](/audiopipeline/) view shows where the current track comes from. Open it by selecting the quality label in the [player bar](/ui/#player-bar) or the [Now Playing view](/ui/#now-playing-view). The Input section names the source the track streams from and the format it arrives in.

When you started the track from an album, a playlist, a folder or similar, a line under the source says what it is playing from, for example **Playing from Abbey Road · Album**. Select it to open that album, playlist or other item. A folder has no page of its own, so it is only named.

Every copy a track is linked to is listed in its [Source Details](/ui/#source-details).

## Keep remastered versions apart

Like MusicBrainz, Music Assistant treats a remaster as the same recording as the original, so a remastered track and the original are often merged into one track in your library, for example when your files are tagged with Picard. Playing an album is not affected by that: it plays its own tracks from one source, so the original and the remaster are not mixed. The exceptions are a track that source does not have, which plays from another copy that can be the other release, and **Best quality for every track**, where each track plays its best copy.

If you would rather have remasters as tracks and albums of their own, turn on **Keep remastered versions apart** under [**Settings → Music → Library settings**](/settings/music-provider-settings/#library-maintenance). It is off by default and only visible when the advanced toggle is on. Before you turn it on:

- **The same song is listed more than once**, for example among an artist's tracks and in search results: once as the original and once for each remaster. An album and its remaster are listed as two albums
- **Tracks and albums that were already merged stay merged.** The setting only applies to what is added or matched after you turn it on
- **A remaster is recognised by its name.** The title or version of the track, or of its album, has to name it, as in `Come Together (Remastered 2009)` or `Abbey Road (2009 Remaster)`. Streaming services usually do. Remasters that name different years are kept apart from each other as well
- **Picard's default tags do not name the remaster**, as MusicBrainz usually keeps it out of the titles. Your own rips of an original and of its remaster then still merge, and a remastered rip is kept apart from the same remaster on a streaming service that names it. To have your files recognised, name the remaster in the album title, for example `Abbey Road (2009 Remaster)`. Picard holds the release's disambiguation, such as `2009 remaster`, in its `%_releasecomment%` variable, which a tagger script can add to the album title
