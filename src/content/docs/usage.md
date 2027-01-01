---
title: Overview
description: Information regarding various elements of Music Assistant
---

# Overview

Music Assistant is meant to be picked up by using it: add a source, add a player, press play. These pages are not a walkthrough of that.

They cover the ideas the interface assumes you already understand, so that when something is not self-evident, the explanation is here.

- **This page** — what the library actually holds, how the queue and Endless Mix behave, what playlists can and cannot do, and where artwork and other metadata come from
- **[UI](/ui/)** — a tour of the interface itself, view by view
- **[Groups](/faq/groups/)** — playing the same music on more than one speaker at once
- **[Genres](/genres/)** — how Music Assistant categorises your library, and how to shape that
- **[Which Source Plays](/source-selection/)** — which copy of a track plays when it is available from more than one source, and how to change that

None of it needs reading end to end. Use the contents list to jump to whatever you are looking for.

## The Library

The Music Assistant Library is a database containing details of the music you are interested in listening to on a regular basis. It holds information about Artists, Albums, Tracks, Playlists, Audiobooks, Podcasts and Radio Stations, which allows easy searching, display and cross referencing across the User Interface.

What ends up in the library depends on the type of source:

- **Local sources:** all artists, albums, tracks and playlists are imported* into the MA library when you add the source and at each sync.
- **Streaming sources:** only the items that are already in the streaming service's own library (or favorites, or however the service terms it) are imported*. For example, if an artist is in your streaming library but none of their albums are, the MA library shows that artist with no albums or tracks. Add the albums or tracks to the MA library yourself if you want to see them in the library views. You can also toggle the library / streaming source filter option to see everything that is available in the streaming source.

\* <i>imported means metadata is added to the database. No files are moved or downloaded.</i>

In each view there is a ⋮ menu in the top right corner. This menu has various library related functions. Two important ones are UPDATE METADATA and REFRESH ITEM. Update metadata only retrieves additional metadata for the item being viewed and does not alter any of the existing/base details, while refresh item completely re-adds the item into the database, overwriting all existing data. To update the images section or lyrics, UPDATE METADATA is all you need.

> [!NOTE]
> If identical items (e.g. an album or track) have not been matched across sources or within a source then navigate to the [Source Details](/ui/#source-details) section of the item and use the options there to link them.
    
[![Preview image](/assets/screenshots/library.png)](/assets/screenshots/library.png)

The artist page above shows how the library and your sources fit together:

- <b>Albums</b> and <b>Singles & EPs</b> are marked **In your library** and show only what is in the MA library
- <b>Appears on</b> lists albums where the artist is credited on a track but is not the album artist
- <b>Discography</b> comes **From MusicBrainz** and lists all of the artist's releases. Those that are not in the library are marked **Not in your library**, so you can find and add them
- <b>Top tracks</b> and <b>Similar artists</b> have a source chip, **All sources** by default, to pick which source fills them, for example Last.fm or a streaming service. **View N library tracks** next to Top tracks opens the artist's tracks that are in the library

### Favorites and dislikes

Favorites are personal. Every user has their own favorites and dislikes and only ever sees their own. The library itself is shared, and every user sees the part of it that comes from the [music sources they can use](/settings/user-management/#personal-and-shared-music-sources).

The heart on an item, in a list, on its page or in the player bar, shows its state. Filled when the item is a favorite of yours, a thumbs-down when you dislike it, or an outline when you have indicated neither. Select the icon for a small menu with **Add to favorites** or **Remove from favorites**, **Dislike** or **Remove dislike**, and **Add to playlist**. The heart at the top of a library view narrows the view to your favorites. Deselect it to see everything.

A track you dislike stays out of the music Music Assistant picks for you in [Endless Mix](#endless-mix), Autoplay, the Infinite Mixes and other dynamic playlists, and so does every track on an album, by an artist or in a genre you dislike. You can still play them yourself, from an album, a playlist or the queue.

A track is in a genre when it is linked to it, as listed on the [genre's page](/genres/#genre-detail-page). A track without genres of its own is in the genres of its albums. Genres come from the library, so a track that is not in the library is never left out because of its genre.

A favorite adds the item to the library, and to your own streaming accounts when the service keeps a library of its own. A dislike adds nothing. An item that is not in the library yet stays out of it, and out of every account.

Music Assistant writes your favorites and dislikes to your own accounts and to sources that have no owner, never to another user's personal source. Some services, such as Apple Music, Plex and Subsonic, take both the favorite and the dislike. What a streaming source marks as a favorite arrives as one for the owner of that source, or for everyone when the source has no owner.

On Spotify, Tidal and Qobuz, the tracks in your library are the tracks you liked there, so they show up as favorites in Music Assistant. If you remove one of these tracks from your favorites, or dislike it, it is also removed from your library on the service, as long as **Sync back library additions/removals** is on for the source. If you like the track on the service again, it becomes a favorite again.

This only works if the account has an owner, or if you are the only user of Music Assistant. When several users share an account without an owner, its liked tracks do not become favorites, and removing a favorite or disliking a track does not remove it from the account.

## The Queue

Each player has its own queue. View the queue by pressing the ![Preview image](/assets/icons/queue-button.png) button. This button can be found on the player bar at the bottom of the UI or, for narrow displays, in the NOW PLAYING view.

The queue order can be adjusted by selecting and dragging the six dot icon or via the options in the ⋮ menu.

> [!NOTE]
> What happens to the queue when the different types of items (e.g. album, artist, playlist etc) are added to it is configurable in [**Settings → Players → Play & queue**](/settings/play-and-queue/#keeping-or-replacing-the-queue)
    
The options in the menu available in the top right is shown below. 

Transferring the queue will also transfer the shuffle and repeat setting to the new player. The queue can also be moved from the player bar and the player list, see [Moving or joining music](/ui/#moving-or-joining-music).

![Preview image](/assets/screenshots/now_playing_menu.png)

Announcements can be sent directly from the MA UI using the menu item shown above which will open the dialog shown below. [Announcements](/integration/announcements/) explains what happens to the music, the volume and how to announce on a group. The Speak option is only available when the UI is accessed via https. A typed message is spoken by the default text-to-speech engine from [**Settings → AI**](/settings/ai/), unless the [Playback settings](/settings/playback/#announcements) pick another one

![Preview image](/assets/screenshots/play_announcement.png)

Each player has a number of playback options which affect various behaviours. The defaults for all players are set in the [playback settings](/settings/playback/), and each player can override them. To change them for one player, open **Playback**, either from **Settings → Players →** *the player* **→ Playback**, or from the ⋮ menu in the [Now Playing view](/ui/#now-playing-view) under **Settings → Playback settings**. The **Open the defaults** button at the top of the page goes to the defaults for all players.

Each setting starts at `Global [default]`, which uses the default for all players:

- <b>Smart shuffle.</b> Whether the shuffle button uses Smart Shuffle for this player
- <b>Autoplay source.</b> Where Autoplay gets more tracks from when the queue runs out. When `Tracks from a playlist` is chosen, the **Autoplay playlist** box sets the playlist
- <b>Crossfade mode.</b> Standard crossfade or Smart crossfade for this player
- <b>Smart crossfade style.</b> Whether Smart crossfade chooses a transition that suits both songs, or always works in the [radio style](/audio-analysis/smart-fades/#radio-style). Only visible when the Smart Fades analysis is used
- <b>Volume normalization.</b> Turns volume normalization on or off for this player

Turning Autoplay and crossfade on or off is done from the player controls. These settings decide how they work. See the [playback settings](/settings/playback/) for more information about Smart Shuffle, Autoplay, and Smart Crossfade.

> [!NOTE]
> If a queue is paused for more than 30 seconds its status will change to stopped

> [!CAUTION]
> Adding thousands of tracks to the queue may cause MA to become unresponsive depending on the resources of the host hardware. It is recommended to keep the queue to one thousand tracks or less.

### Shuffle

As mentioned shuffle is treated as a setting on the queue, and it stays how you left it. The one exception is media that has its own track order: album, audiobook, podcast, podcast episode and radio/audio source. Starting one of these with play or replace switches shuffle off, so the tracks play in order.

With shuffle on, what you pick with **Play next (keep queue)** still plays right after the current track, in its own order, unless the request itself asks for shuffle, as a Home Assistant action can. **Add to the queue** mixes the new tracks into the rest of the queue behind those picks and in front of the [Autoplay](#autoplay) tracks, and **Play now (keep queue)** shuffles only the tracks you picked, with the rest of the queue behind them.

### Autoplay

Autoplay keeps the music playing when the queue ends, by adding more tracks. It is on by default, see [**Enable Autoplay by default**](/settings/playback/#autoplay). The Autoplay button in the [Now Playing view](/ui/#now-playing-view) turns it on or off for that queue, and a queue you have not changed follows the default. The tracks it adds come from the **Autoplay source**, set globally unless overridden in the player's playback settings.

The tracks Autoplay adds are marked as Autoplay tracks, and the tracks you add play before them:

- **Play Next** and **Add to the queue** put your tracks in front of the Autoplay tracks
- **Move to end** puts a track behind your own tracks, in front of the Autoplay tracks
- Turning shuffle on keeps your own tracks in front

Turning Autoplay off, or turning repeat on, removes the Autoplay tracks that are still to play. Autoplay can't be on while repeat is on.

### Endless Mix

Endless Mix keeps the music playing by adding tracks similar to what you started from, using the similar tracks features of your streaming sources (Apple Music, Deezer, Spotify, Subsonic, Tidal, or YouTube Music). The queue keeps filling itself, so the Autoplay button is hidden, shuffle stays on and repeat is not available.

<details>
<summary>How Endless Mix picks tracks</summary>

**Starting from a Track or Album:**
Endless Mix retrieves similar tracks using the track's provider mappings (shown in the [Source Details](/ui/#source-details) section in the UI). When you start Endless Mix from a track in the [library](#the-library), Music Assistant checks each of the track's provider mappings in order and uses the first source that supports the similar tracks feature. For example, if a track exists on both Spotify and Tidal, and Spotify is listed first in the provider mappings, Spotify's similar tracks algorithm will be used exclusively. When starting from an album, Music Assistant first selects base tracks from that album, then applies the same provider selection logic for each track. If you start Endless Mix with a track or album that is not in the library (i.e., directly from a music source), that source's similar tracks implementation is used.

**Starting from an Artist:**
Endless Mix works differently when starting from an artist. For an artist in the library with multiple provider mappings, Music Assistant fetches the top tracks from all sources where that artist exists, combines them into a single pool, then randomly samples five tracks as the base. Each sampled track then queries its own source for similar tracks. This means Endless Mix started from an artist typically produces a diverse mix of results from multiple sources, as each base track contributes similar tracks from its respective source (e.g., some from Spotify, some from Tidal, some from Apple Music). For artists not in the library, only that source's top tracks are used as the base.

</details>

## Playlists

Playlists must be stored on a source. A music source's playlist can only contain tracks from that source. However, MA has a built-in provider with the ability to create playlists that have tracks from multiple music sources. In this case the playlist will be stored solely within the MA database. These options are automatically presented in the Add to Playlist dialog.

Playlists can be created or added to from various menus in the different views. They can also be created in the Playlist view by clicking on the icon in the top right.

[![Preview image](/assets/screenshots/playlist-create.png)](/assets/screenshots/playlist-create.png)

Playlists which consist solely of tracks from the filesystem source can be stored on the local filesystem if MA has write access. Music Assistant stores its own playlists inside its data storage; they are not written to your music folders.

User created playlists from streaming sources will be imported into the MA database and will remain synchronized regardless of whether changes are made from the MA UI or from the streaming source's native application (assuming the streaming source has the functionality for two way sync). Refer to the individual Music Source pages for any limitations.

Playlists can be copied from one source to another by opening the original playlist and selecting all of the tracks and then in the ACTIONS menu select `Add to Playlist` and can also be imported and exported as described below.

Automatically generated playlists from streaming sources may be supported. See the specific source documentation for further information.

MA automatically generates some dynamic playlists. These playlists will be updated at the sync interval set for the `Refresh playlist metadata` task in [**Settings → System → Background tasks**](/settings/core/#background-tasks) or they can be updated manually by navigating to the playlist and then pressing on the refresh icon ![refresh](/assets/icons/icon-refresh-plain.png) or by going to the ⋮ menu in the top right and selecting **Refresh item**.

There are also two pseudo-playlists, the Infinite Mixes (one based on the whole library and one on your favorites). Viewing these playlists shows no tracks; playing one results in an endless queue where 25 random tracks are added and refreshed as the queue comes to an end.

### Sharing a playlist

A playlist you create on Music Assistant itself, rather than on a music source, belongs to you, and starts out shared with **All users except guests**, so the other users, Home Assistant automations and voice requests can play it. This includes a [smart playlist](/plugins/smart_playlist/#sharing). To change who can see it, open the playlist and select the share icon, or **Share playlist** in its ⋮ menu. You can keep it to yourself with **Only me**, or share it with **Selected users**, **All users except guests** or **Everyone, including guests**. Turn on **Collaborative** to let them add and remove tracks too, or change the rules of a smart playlist. Administrators can also change who owns a playlist.

The page of a Music Assistant playlist shows who it belongs to and who it is shared with. A playlist that comes from a music source, such as one of your Spotify playlists, is visible to everyone who can use that source. Who can edit it depends on the source too. On a [personal source](/settings/user-management/#personal-and-shared-music-sources), only the owner can. On a source without an owner, every user who can use it can, as far as their role allows. **Add to Playlist** only offers the playlists you can edit.

### Changing the order

The tracks of a playlist can be put in a different order from its page, see [View - Playlist](/ui/#view---playlist). This works on playlists you can edit when their music source can store a new order. Today that is playlists stored by Music Assistant itself and [Tidal](/music-providers/tidal/) playlists. The new order is saved on the source straight away, so a reordered Tidal playlist shows it in the Tidal app too. Dynamic playlists, such as the ones Music Assistant generates, cannot be reordered.

### Playlist Artwork

MA will use the artwork supplied from the streaming providers. For local providers, an image which has the same prefix as the playlist will be used (eg. mix.m3u and mix.jpg). Otherwise the built-in [Playlist Metadata provider](/metadata-providers/playlist-metadata/) creates a cover, either a collage from the artists and albums in the playlist, in one of several layout templates, or an [AI generated cover](/metadata-providers/playlist-metadata/#ai-generated-covers) drawn by an image engine you have connected. It can also write a short [AI description](/metadata-providers/playlist-metadata/#ai-descriptions) for a playlist. Artwork a playlist already has of its own is never replaced. The built-in dynamic playlists, such as Recently Played and the Infinite Mixes, keep their own fixed artwork.

### Importing and Exporting

Music Assistant can export in-library playlists to M3U8 files and import them back, preserving far more detail than the standard M3U format allows. Use it to back up playlists, move them between MA instances, or migrate from one streaming provider to another.

Exports stay compatible with normal M3U players (VLC, Kodi, etc.), but MA adds extended tags that carry full metadata - ISRC (a unique ID that identifies a recording), MusicBrainz ID, artist/album info, provider mappings, and artwork. Other players ignore these; MA uses them to rebuild the playlist faithfully on import.

**Exporting a playlist**

Open the playlist to be exported, click the ⋮ menu in the header, and choose Export playlist. MA downloads a .m3u8 file named after the playlist.

Only playlists that live in the Music Assistant library can be exported; provider-owned playlists (e.g. ones that appear in Spotify or Tidal searches) do not show the option.

**Importing a playlist**

On the Playlists page, the ⋮ menu in the top right has **Import playlist**. Select it and then pick a .m3u or .m3u8 file. MA creates a new library playlist from it.

In the import dialog, you will see a `Search for tracks on` list with a checkbox for each installed music provider. These are the providers MA will search when a track in the file can't be played directly (for example, the file references a Spotify track but Spotify is no longer installed, or you are importing a M3U that someone else exported).

MA searches for the best available version on those providers, preferring exact matches on ISRC or MusicBrainz ID and falling back to title/artist/duration when those IDs aren't present. You will see a "Playlist created" notification as soon as the import finishes, with an Open playlist shortcut. If MA can't find a confident match for a track, the original reference is kept in the playlist so you can see what the original item was and fix it by hand.

**Getting the best results**

- **Export from MA whenever possible.** MA's exports carry ISRC and MusicBrainz IDs, which produce near-perfect matches on import. Third-party M3U files only have title/artist/duration, so matching is fuzzier.
- **Install the providers to be matched from before importing.** MA only searches providers that are currently available. If migrating from Spotify to Tidal, install Tidal first.
- **Use the provider checkboxes to scope matching.** Leaving everything checked gives MA the widest net; narrow it if you want matches to come from one or two specific services.

## Streaming Protocols

Music Assistant talks to your players using whichever streaming protocol suits them best; you do not normally need to think about this. Many devices can be reached in more than one way, for example through their own provider and over AirPlay. Such a device is one player, and every way Music Assistant reaches it is a protocol of that player. Playing to a player uses its preferred protocol, which is [selectable in the settings](/settings/individual-player/#output-protocols). When grouping players, Music Assistant will identify the most ideal protocol to use for grouping and playback, and will switch to that protocol without you needing to do anything. In some cases there might be an interruption to playback if the stream must be restarted.

An app from outside Music Assistant can also play on a speaker, for example music cast from a phone to the speaker's Chromecast receiver. While Music Assistant is not playing on that player and the player is not in a group, it shows what the app plays, and the player bar and the full-screen player name the app and the protocol it plays on, for example *YouTube • Chromecast*. The play, pause and skip buttons then control that app, as far as the app allows.

## Online Metadata Sources

Music Assistant relies on metadata (artist details, artwork, lyrics) to look its best. It reads this from your locally tagged files and from free online sources. The free online resources limit how fast MA may query them, so:

- MA queries online resources very slowly in the background
- If your local files are badly tagged or have no images in the music folders, there will be a significant delay until artist thumbs appear
- If a track has no album artist tag, MA will not attempt to retrieve one from a metadata provider. For [Local files](/music-providers/local-files/#tagging-files) it works out the album artist from the other tracks of the album

Music Assistant never modifies the tags in your local files; online metadata retrieval only fills gaps in what your tags provide. See the [Metadata](/metadata/) section for the full detail of which online sources are used and when.

If you have local files with local artwork as well as streaming sources, preferably add the local source first and allow the sync to complete and all artwork to appear before adding the streaming sources. Not doing so can result in the streaming source artwork being preferred, although this can be fixed by using the [images section](/ui/#view---individual-artist) in the artist view.

You can speed up the metadata retrieval for an individual item (including lyrics when a track is selected) by using the UPDATE METADATA option in the ⋮ menu in the top right corner of the [individual artist, album, or track view](/ui/#view---artist--album--track).
