---
title: Smart Playlists
description: Create dynamic playlists based on rules from your library, from selected sources, or from music discovered via seed tracks, artists, albums, or playlists.
pluginGroup: discover
---

# Smart Playlists

The Smart Playlists plugin lets you create rule-based playlists from your Music Assistant library.

Smart playlists are **dynamic**: the tracks are re-evaluated whenever you play the playlist, based on your saved rules and current library/provider state.

:::caution[Beta]
This plugin is currently marked as **BETA**. Behaviour may change before the final release.
:::

## Installation

Enable the **Smart Playlists** plugin via **Settings → Plugins → Add a plugin**. No additional configuration is required.

![Smart Playlists plugin entry](/assets/screenshots/smart_playlist/add_plugin.png)

## Creating a Smart Playlist

In the Playlists view, open the ⋮ menu in the top right and choose **Create new playlist on** → **Create Smart Playlist**.

![Create Smart Playlist menu](/assets/screenshots/smart_playlist/menu_entry.png)

![Create Smart Playlist dialog (Discover mode)](/assets/screenshots/smart_playlist/create_smart_playlist_discover.png)

The screenshot above shows a **Discover mode** setup.

![Create Smart Playlist dialog (From my library / rule-based mode)](/assets/screenshots/smart_playlist/create_smart_playlist_rulebased.png)

The screenshot above shows **From my library** mode (rule-based setup).

Enter a name and choose a source mode:

- **From my library**: build from tracks already in your MA library.
- **From selected sources**: choose individual tracks, albums, saved playlists, and folders from file-based music sources. Tracks and albums can also come directly from your music sources. The playlist draws from those items rather than finding similar music.
- **Discover mode**: use one or more seed items (tracks, artists, albums, or playlists) and fetch similar content from supported music sources.

![Create Smart Playlist dialog with From selected sources selected](/assets/screenshots/smart_playlist/create_smart_playlist_selected_sources.png)

## Rule model

Smart playlists use include/exclude style rules. In **From my library** and **From selected sources** modes they are added with **Add a rule**, and in **Discover mode** with **Add a filter**:

- **Genre**: is / is not (one or more genres)
- **Artist**: is / is not (library and selected sources, one or more artists)
- **Album**: is / is not (library and selected sources, one or more albums)
- **Album type**: is / is not (filter by album type: album, single, EP, compilation, etc.)
- **Explicit**: filter tracks by explicit content marker (three options: allowed, explicit only, not allowed; provider-dependent)
- **Favorite**: **Only favorites** (library and selected sources) or **Exclude favorites** (all modes)
- **Year**: between from/to (it is possible to use only `from` or only `to`)
- **Duration**: between from/to in MM:SS format (filter tracks by length)
- **Last played**: filter tracks by how recently they were played (e.g., "1 days ago", "2 weeks ago")
- **Folder**: is (library and selected sources, one or more folders of a file-based music source, such as a local or network folder)

Album type examples:

- **Album type is "Album"**: only full-length albums (excludes singles, EPs, compilations)
- **Album type is not "Single"**: excludes all single releases
- **Album type is "Album" or "EP"**: includes full albums and EPs (excludes singles and compilations)
- **Album type is "Live"**: only live recordings/concerts

Available album types: **Album**, **Single**, **EP**, **Compilation**, **Live**, **Soundtrack**, **Audiobook**, **Podcast**, **Unknown album type** (albums without a specific type classification or where the music provider does not provide type information).

Favorite rule:

- **Only favorites**: include only your liked tracks. Available in **From my library** and **From selected sources** modes.
- **Exclude favorites**: leave out your liked tracks in any mode. Tracks you have disliked or not rated remain eligible.
- Excluding favorites always takes priority, even with **Match any** selected and a liked track matching another rule.

In **From my library** mode, add a **Favorite** rule and choose **Exclude favorites**:

![Favorite rule with Only favorites and Exclude favorites options in From my library mode](/assets/screenshots/smart_playlist/exclude_favorites_library.png)

In **Discover mode**, add a **Favorite** filter. It is set to **Exclude favorites**:

![Exclude favorites filter in Discover mode](/assets/screenshots/smart_playlist/exclude_favorites_discover.png)

Folder rule:

The folder rule turns a folder structure into a playlist that stays up to date. It is meant for music that is organized by folder rather than by tags, for example:

- **Your own groupings**: a folder like `80s` holds what you file under that decade, which does not always match the year tag (remasters, compilations). Folders like `Party`, `Christmas` or `Kids` describe something no tag does.
- **Moving over from a folder-based player** such as foobar2000, MPD or Winamp: the folder structure you already have becomes your playlists, without rebuilding it in Music Assistant.
- **Folders filled from outside**, for example synced from a phone with Syncthing: new files show up in the playlist on their own.

How it works:

- **Folder is "My Music/80s"**: all tracks in the `80s` folder of that music source, including every subfolder.
- New files added to the folder show up in the playlist after the next library sync.
- Open a music source and choose `Use this folder` at its top level to use its whole library, or browse further in and choose `Use this folder` at the level you want.
- Combine it with the other rules, for example **Folder is "My Music/80s"** while excluding tracks played in the last 30 days (**Last played**), or **Folder is "My Music/Party"** and **Favorite**.

Explicit content filter options:

- **Allowed**: include both explicit and non-explicit tracks (no filtering)
- **Explicit only**: include only tracks marked as explicit content
- **Not allowed**: exclude all tracks marked as explicit content

**Note:** Explicit content filtering depends on your music provider supplying explicit markers in their metadata. Not all music providers include this information, and availability varies by provider and region. If your provider does not supply explicit markers, this filter will have no effect.

Year examples:

- `from: 1969` means 1969 or newer.
- `to: 1980` means 1980 or older.

Duration examples:

- `from: 0:30` means 30 seconds or longer (excludes very short tracks such as interludes).
- `to: 5:00` means 5 minutes or shorter.
- `between: 3:00 and 6:00` means tracks between 3 and 6 minutes.

Last played examples:

- `1 days ago` means tracks played within the last day.
- `7 days ago` means tracks played within the last week.
- Use this to create "recently played" playlists or to exclude tracks played recently.

In **From my library** and **From selected sources** modes you can choose whether tracks must match **all** rules or **any** rule.

In **Discover mode**, filters are applied to the provider result after similar content is fetched.

![Rule examples in From my library mode](/assets/screenshots/smart_playlist/rules_example.png)

## Selected sources

Choose any combination of tracks, albums, saved playlists, and folders, then add the same filters available for your library. Tracks and albums do not have to be in your library, and selecting them does not add them to it. By default, the smart playlist presents a changing sample and continues to add tracks during playback.

Some providers do not supply all the metadata needed for every filter. Where a rule cannot be checked, the track is kept. Playlists must be saved in your library before they can be used as sources; individual tracks and albums can also be chosen directly from providers. A dynamic source playlist supplies its own changing sample, rather than a complete list. Individual provider tracks are cached for up to three hours.

When the only selected sources are albums and no filters are applied, playback continuously loads complete albums in shuffled cycles, with tracks in album order. Queue shuffle is off for this album feed.

Enable **Preserve album and playlist track order** to shuffle other source combinations while keeping each album and playlist in its own track order. Filters remove tracks without reshuffling the rest, and duplicates are kept only at their first occurrence. These combinations prepare the full matching tracklist once, without the dynamic sample limit; audio is streamed as needed. Dynamic playlists cannot be used as sources in this mode. Queue shuffle can override their order. You can only enable this option when all saved sources are visible to your account.

![Two albums selected with album and playlist track order preserved](/assets/screenshots/smart_playlist/selected_sources_album_order.png)

Folders include music tracks that have been synced to the library, including tracks in subfolders. In ordered mode, albums found in folders are shuffled as groups, with their tracks ordered by disc and track number. Tracks without sufficient album or track information, or without a matching local album folder, are grouped by folder and sorted by filename. Recognized disc subfolders stay together in disc-number order. Album matching is best effort when a track has copies from multiple sources. Audiobooks and podcasts are not supported as folder sources.

### Removing deleted sources

If a selected source has been deleted, open the smart playlist's rules and choose **Remove deleted sources**. Hidden and temporarily unavailable sources are kept. If no sources are visible, add a replacement first; otherwise the playlist could lose its source restriction. The cleanup adds selected sources but discards other unsaved changes.

The example below shows a playlist after its only source was removed from the library. Add a replacement before choosing **Remove deleted sources**.

![Smart playlist editor with no visible sources and the option to remove deleted sources](/assets/screenshots/smart_playlist/selected_sources_cleanup.png)

## Discover mode

Discover mode fetches similar content from your music sources based on seed items.

:::note[Best Effort Service]
Discover mode relies on external music provider APIs for content recommendations. Results depend on:
- Provider availability and API limits
- Seed track/artist/album recognition by the provider
- Provider-specific recommendation algorithms

Quality and availability of results may vary between providers and over time.
:::

When using **Discover mode**:

- Add one or more seeds from tracks, artists, albums, or playlists.
- Seed lookups depend on provider support for the selected seed types.
- Results are sampled from provider output and refreshed on each play.

## Track count and duration hint

The dialog shows a live estimate while you edit rules:

- **From my library mode**: live matching track count + duration estimate, updated as rules change.
- **From selected sources**: no live matching count; tracks are selected when the playlist is played.
- **Discover mode**: no live matching-count calculation; the UI only shows guidance that up to 50 tracks are fetched from your music sources.

The screenshot below shows **From my library** mode (rule-based smart playlist).

![Track count indicator (From my library mode)](/assets/screenshots/smart_playlist/track_count.png)

The screenshot below shows the Track Count hint for **Discover mode**.

![Track count indicator (Discover mode)](/assets/screenshots/smart_playlist/track_count_discover.png)

## Playlist detail

After saving, open the smart playlist to view a current sample output based on your rules. The **Smart playlist rules** button on the playlist's page opens the rules again.

![Smart Playlist detail view](/assets/screenshots/smart_playlist/playlist_detail.png)

## Sharing

A new smart playlist belongs to you, and starts out shared with **All users except guests**. Sharing works the same as for other Music Assistant playlists, see [Sharing a playlist](/usage/#sharing-a-playlist). Smart playlists that existed before sharing was added stay shared with the whole home.

For a smart playlist:

- With **Collaborative** on, the people you share it with can change its rules. Only you or an administrator can rename it.
- **Only favorites** and **Exclude favorites** use the favorites of whoever plays or opens the playlist, so everyone gets their own.
- An automation in Home Assistant plays as the user Home Assistant is connected with. With the Music Assistant app that is the **Home Assistant Integration** user, which can not see a smart playlist you keep private, so the automation fails. Share the playlist with **All users except guests**, **Everyone, including guests** or that user, or set your **Username** in the `music_assistant.play_media` action.
- You can not add your private smart playlist to a queue someone else is playing. Share it with them first.

## AI descriptions

The Smart Playlists provider settings have an **AI descriptions** option. With it switched on, Music Assistant writes a short description for each smart playlist from the rules you gave it, so the playlist says what it holds without you having to write that yourself.

This needs an **AI engine**, which comes from another plugin. Switching **AI descriptions** on reveals an **AI engine** picker directly beneath it. It follows the default AI engine from [**Settings → AI**](/settings/ai/) unless you pick one, and you can change it at any time.

## Notes

- Smart playlists only exist as long as the Smart Playlists plugin is installed. Removing the plugin also removes associated smart playlists from the MA library.
