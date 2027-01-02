---
title: User Interface
description: A Walkthrough of the Music Assistant User Interface
---

# User Interface

## Take a tour

A short tour points out the main parts of the app: the menu, search, the settings, your profile, the player bar, picking a player and grouping players. It is offered at the end of the welcome, and at the end of the setup wizard when you chose **The full Music Assistant experience**. You can take it whenever you like by selecting your name at the bottom of the menu and choosing **Take a tour**. Stops for anything that is not on screen are skipped, so a phone shows fewer of them.

## Main Menu

![image](/assets/screenshots/UI-main-menu.png)

This menu's appearance can be configured by clicking on the ⋮ in the bottom right and selecting `Edit menu`. Items can then be re-ordered, shown or hidden and section titles renamed.

In [**Settings → Profile → This device**](/settings/profile/#display) there are Display options which affect the UI. On a desktop, the menu can be placed vertically on the left or right or horizontally at the bottom (by selecting "Force mobile layout"). In the mobile layout, Menu, Discover, Search, and Players will be seen. 

### Sidebar Shortcuts

Use shortcuts to pin frequently used library items to the main menu for quick access.

- Add a shortcut from an item's context menu (⋮ menu, right click, or long press) by selecting **Add to shortcuts**.
- Remove it from the same menu with **Remove from shortcuts**.
- Shortcuts are stored per user account.
- If a pinned item is updated (for example renamed), the shortcut is updated automatically.
- If a pinned item is deleted, it is removed from shortcuts automatically.

## Settings

The settings open on a list of sections, shown as cards or as a list (switch with the icon at the top). Which sections are listed depends on your role:

- **[Marketplace](/settings/marketplace/)**. Where music sources, player support, metadata, plugins and audio analysis are found and added. For administrators, and for users whose role lets them add music sources of their own
- **[Music](/settings/music-provider-settings/)**. Your music sources, and the settings of the library, genres, [metadata](/settings/metadata-provider-settings/) and audio analysis. Users whose role lets them have music sources see it too, with their own sources and the ones shared with them
- **[Players](/settings/individual-player/)**. The settings of each player, where group players are created, and the [Playback](/settings/playback/), [Play & queue](/settings/play-and-queue/) and [Player support](/settings/player-provider/) pages
- **[Plugins](/plugins/)**. The plugins that are set up. Its add button opens the Marketplace. For administrators
- **[AI](/settings/ai/)**. The default AI engines, what uses AI, the AI services and access for AI assistants. For administrators
- **[Profile](/settings/profile/)**. Your own account, and how the app looks for you. Every user has it
- **[User management](/settings/user-management/)**. For administrators
- **[System](/settings/core/)**. The network, [Remote Access](/settings/remote-access/), [Storage](/settings/storage/), Home Assistant, [Sign-in methods](/integration/sign-in/), background tasks and diagnostics. For administrators
- **[About](/settings/about/)**. Version information, credits and more

The settings pages all look alike. A header names the page, with its buttons on the right and, on some pages, a ⋮ menu with options such as **Reset to defaults**. A page that leads to other pages shows them as tiles at the top. A page with settings has one **Options** card with all of the settings, grouped under headings. As soon as there is something to save, a bar with **Save** appears at the bottom of the page; settings in a dialog or in a row that opens in place have their **Save** below them. The **Show advanced settings** toggle in the header of the Options card reveals the settings most people never need, and the choice is remembered for your user. Until you choose, it follows [Expert mode](/settings/profile/#preferences). Pages that also hold a list, such as Metadata, Audio analysis and Background tasks, put their settings and status in rows at the top that open in place, with the list below. The page of a music source, player support, plugin or player also has a **Documentation** button that opens the matching page here.

At the bottom of the list, administrators find **Run the setup wizard again**, which starts the wizard again at its first question, and other users **Show the welcome again**. A [paused setup](/first-run/#pausing-the-setup) continues where you left off with **Resume** on the **Setup paused** message.

## Global Search
[![image](/assets/screenshots/global-search.png)](/assets/screenshots/global-search.png)

Searches can be done via any combination of words or partial words and also via a URL to a source such as `https://open.spotify.com/album/0BwWUstDMUbgq2NYONRqlu` 

If nothing is found in your [library](/usage/#the-library) for what you typed, the closest matches are shown instead. Small typos are forgiven (`Hoodie Ellen` finds Hoodie Allen), and numbers can be written as digits or as words (`twenty one pilots` finds 21 Pilots). This also works when you search for an album or a track as artist - title.

Search opens as a pop-up in the middle of the screen, from **Search** in the sidebar or with Ctrl+K. Below the search box is a row of chips to choose what is searched: **Tracks**, **Artists**, **Albums**, **Playlists**, **Radio**, **Podcasts**, **Audiobooks** or **All**. It starts on **Tracks**. Choose **Audiobooks** to also get **Authors** and **Narrators**, and **All** to also find genres. The button at the end of the row limits which music sources are searched.

Results are shown as list rows, the closest matches first. **All** shows up to 5 for each type, with a **Show more** for each type to see the rest. Players, pages of the app and live sources with a matching name are listed below the results. Context sensitive menus are available for each. If the item desired is not found then narrow the search term.

### Search with AI

Use **Search with AI** when you can describe a song but don't know its title, or aren't sure how a name is spelled. Search for what you do know, such as `the theme song of titanic`, and select **Search with AI** below the results.

[![Below a single search result, the text Not what you were looking for? with the Search with AI button](/assets/screenshots/UI-search-with-ai-few-results.png)](/assets/screenshots/UI-search-with-ai-few-results.png)

The AI engine works out what you most likely mean, and Music Assistant searches your music sources for it. Above the results you see **Searching with AI…** until it has answered, which can take a few seconds, and then **AI results for** with what was searched for. Your own text stays in the search box. If the AI guessed wrong, select one of the other suggestions next to it, or **Back to results for "the theme song of titanic"**. Nothing starts playing until you choose something from the results.

[![A coloured bar above the search results says what the AI results are for, with the other suggestions as buttons](/assets/screenshots/UI-search-with-ai.png)](/assets/screenshots/UI-search-with-ai.png)

- The button only appears when Music Assistant has a [default AI engine](/settings/ai/#default-engines), and guests don't see it.
- It finds tracks, albums, artists, radio stations, podcasts and audiobooks. The button is hidden while you search only **Playlists**.
- Describe something specific. It can't tell you what is new or popular right now, or find music for a mood, an activity or a genre.
- You can use it a few times per minute. After that, the app tells you the AI engine is busy, and you can try again a minute later.

> [!NOTE]
> Nothing is sent to the AI engine until you select the button. Only the text you typed and the filter you chose are sent, and nothing about your library or what you have listened to. To see which AI engine is used, hover over the button.

## Player Bar
[![image](/assets/screenshots/UI-playercontrols-bar.png)](/assets/screenshots/UI-playercontrols-bar.png)

The [Audio Pipeline](/audiopipeline/) selectable label shows, via a colored icon and two letters, the sound quality of the audio output: LQ (Low Quality), SQ (Standard Quality), HQ (High Quality) or HR (Hi-Res). Select the label to see the full path the audio takes; what each quality level means is explained on the [Audio Pipeline](/audiopipeline/) page. For groups, where the quality varies between players, the highest quality available will be indicated.

The overflow menu holds a number of useful options. Of note, for podcasts and audiobooks, there is a `Change playback speed` option which when selected will open a dialog with five preset speeds and a slider. The slider ranges from 0.5x to 2.0x and a preset is available for a boosted speed of 3.0x.

When nothing plays on the selected player, the bar shows the player's name with **Nothing playing**.

### Moving or joining music

Every player has its own music, so selecting another player moves nothing: what plays on the other players keeps playing. When you select a player that is idle while another player is playing, a thin line above the player bar says what plays where. On a phone the line sits at the top of the mini player.

[![image](/assets/screenshots/UI-player-bar-move-or-join.png)](/assets/screenshots/UI-player-bar-move-or-join.png)

- **Move here** moves the music to the selected player. It takes over the queue, your place in it and the shuffle and repeat settings, and the other player stops.
- **Join** has the selected player play along with the other one, the same as [grouping](#grouping-players) the two. It is offered when the two players can be grouped.

The line is about the player you controlled before, or about the only player that is playing. The ✕ turns the offer off, in the player list as well. **Offer to move or join music** in the Display options of the [Player List](#player-list) turns it back on.

## Now Playing View
[![image](/assets/screenshots/now-playing-view.png)](/assets/screenshots/now-playing-view.png)

This view will change depending on screen width. With wider displays you will be able to see the track that is playing (and associated information) as well as the queue. With narrow displays you need to use the toggle in the bottom right to switch between the currently playing information and the queue. Adjustments to the queue can be done with the ⋮ menu on the right. This view can be cast to a TV or display as a [dashboard](/dashboards/), using the TV icon at the top.

The [Audio Pipeline](/audiopipeline/) selectable label is described above in the [Player Bar](#player-bar) section.

You can also access the [Now Playing view directly via URL](/faq/how-to/#open-the-ui-with-the-now-playing-view-showing)

The heart shows your own favorite state for the playing track: filled for a favorite, an outline for nothing, a thumbs-down for a dislike. Selecting it opens the same menu as everywhere else, to favorite or dislike the track or add it to a playlist. A change made from another view or device shows here straight away. See [Favorites and dislikes](/usage/#favorites-and-dislikes).

When lyrics are available for the track being played then the LYRICS selectable label will be shown in white. Upon selection, the queue will be replaced by the lyrics which will be in sync with the music when timing information is available. Accurate lyric selection is contingent upon the metadata providers and may not be accurate for alternate versions of a song. Adjustment to the lyric timing is available in the ⋮ menu.

The Autoplay and Crossfade toggleable buttons allow quick access to the behaviour configured at the global level or for the particular queue. [Playback settings for each player](/usage/#the-queue) are available in the ⋮ menu. Autoplay will be turned off and disabled if Repeat One or Repeat All is selected. The Autoplay button is hidden while the queue plays an [Endless Mix](/usage/#endless-mix). Crossfade is greyed out when the [Playback method](/settings/individual-player/#playback-method) of the player cannot crossfade. Crossfade is greyed out when the player's Playback method doesn't allow it. Hover over the button, or tap it, to see why. The message tells you to set the player's Playback method to **Continuous stream**. For a group, it tells you which player leads the group, because that's the one to change.

A small **Playing from** bar at the top of the queue shows the album or playlist the queue plays from. Tracks that [Autoplay](/usage/#autoplay) lined up sit in their own, slightly dimmed section, **Next: Autoplay**, below the tracks you queued. A line at the end of the queue says whether Autoplay keeps playing after the queue ends or playback stops there. During an [Endless Mix](/usage/#endless-mix) the bar reads **Endless mix of**, followed by its sources, and the line under the queue says that more tracks are added as it plays.

A sleep timer is also available in the ⋮ menu, which will stop playback after the selected period.

The contents of the ⋮ menu vary depending upon player and queue state. When a track is playing the full set of options are available and will look like:

[![image](/assets/screenshots/now_playing_menu.png)](/assets/screenshots/now_playing_menu.png)

## Player List

[![image](/assets/screenshots/UI-speakers-menu.png)](/assets/screenshots/UI-speakers-menu.png)

A **Play on this device** card at the top of the list offers to use the browser as a player, until you choose **Enable** or **No thanks**. See [The Web Player](/player-support/sendspin/#the-web-player).

The ⋮ menu at the top of the list holds the **Display options**. **Show active players first** is on to start with, and gives the list the headings **Active** and **Idle** when it has players of both kinds.

While the selected player has music, every idle player shows an arrow, **Move playback here**. It moves the music to that player and selects it, so there is no need to select the player first and choose **Move here** in the [player bar](#moving-or-joining-music). **Offer to move or join music** in the Display options turns both the arrow and the line above the player bar off or on.

[![image](/assets/screenshots/UI-player-list-move-here.png)](/assets/screenshots/UI-player-list-move-here.png)

> [!NOTE]
> The volume shown against a player group is the MAXIMUM of the volumes of the child players. When the group volume is changed then each player is changed by a proportionate amount such that all speakers reach 0 when the group slider hits 0 and 100 when it hits 100. The relative balance between speakers is preserved such that returning the group slider to the original value will revert each child player to their original volumes

When a [player group](/faq/groups/) is powered on, the members of that group will disappear from the player list and individual playback to those players will not be possible. To play to an individual player, either power off the group or remove the player from the group. With **Show grouped players** on in the Display options, grouped players stay in the list, marked **Grouped with** and the name of the player or group they are joined to. If you play something on one of these players, it leaves the group and plays on its own. This only happens when the setting [Play media overrides active group](/settings/individual-player/#general-settings) is on for that player.

Lights, screens and controllers are not in the list, as nothing can be played on them. You join them to the player that is playing with the group button in the player bar, and their settings are in [**Settings → Players**](/settings/individual-player/). A player with the [Hide this player in the user interface](/settings/individual-player/#general-settings) setting turned on is left out too.

> [!NOTE]
> The icon shown against each player (a <a href="https://pictogrammers.com/library/mdi/" target="_blank" rel="noopener noreferrer">Material Design Icon</a>) can be changed in the player settings.

## Grouping Players

There are four ways to group players

1.   **[GROUP PLAYER.](/faq/groups/#group-players)** Select **Add group player** in **Settings → Players**, name the group and tick its speakers. Music Assistant only offers the speakers that can play in sync together, so there is no type of group to choose. The group shows up as a player of its own and keeps its own queue.
2.   **[TEMPORARY SYNC GROUP.](/faq/groups/#temporary-sync-group)** Join other speakers to the one that is playing with the group button in the player bar. These players will then play in sync. It should be noted that when players are grouped in this way only the main player holds the queue.
3.   **[UNIVERSAL GROUP.](/faq/groups/#universal-groups)** This allows grouping of players that cannot play in sync, once the Universal Group Player provider is added, but carefully note the potential limitations on the linked page.
4.   **NATIVE GROUP.** Use the native functionality to group players offered by some player provider types (e.g. Google Cast)

> [!NOTE]
> If an attempt is made to power on a group and a member of that group is already a member of another powered on group then an error will be shown.

> [!NOTE]
> If a player is taken over by another app, MA will not have knowledge of that, and the group may no longer function correctly. Additionally, if a player of a sync group tries to join late (e.g. it was unpowered) it will not be synced to the group.

## Play Button ![image](/assets/icons/play-button.png)

The play button is used as a shortcut to play the various items in the UI. It is shown on hover for non-mobile devices or is always in view for mobile devices.  

Clicking/touching the Play Button will either execute the default play action for the item or show the play menu. To ensure the user doesn't accidentally play on the wrong player, the play menu will show:

- the first time the MA view is entered; or
- if the player is not playing (or paused)

The play menu offers three ways to play: **Play Now**, **Play Next** and **Add to the queue**. **Play Now** keeps or replaces the queue as set on [Play & queue](/settings/play-and-queue/#keeping-or-replacing-the-queue). With [Expert mode](/settings/profile/#preferences) on, the menu lists every way to play, such as **Play now (keep queue)** and **Play now (replace queue)**.

> [!NOTE]
> If there is ever uncertainty as to whether the item will immediately start playing use a right click or long press to bring up the menu.

## Multi Select ![image](/assets/icons/multiselect.png)

After you choose **Select multiple items**, a bar floats at the bottom of the screen reading **N selected · Select all · Actions · ✕**. **Select all** selects all of the items in the view (or section of the view as appropriate), **Actions** opens the menu of what can be done with the selection, and **✕** ends the selection. For large lists a confirmation dialog will appear, as selecting thousands of items can cause unresponsiveness depending on the resources of the host.

To select a run of items, tick the first one and then hold Shift while ticking the last one: everything in between is selected too. Holding Shift while unticking clears a run the same way.

CTRL-A will also select all items unless the search box is in view in which case it will select all text in that box. Also CTRL-A won't work on views that have multiple sections (e.g. the artist view has albums and tracks) so **Select multiple items** must be used in that case. 

Shift-Click is also available to select a range of items.

## Track Menu

In any of the following views, Right click or long press on a track to get the following menus

![image](/assets/screenshots/UI-track-menu.png)

The **View ... endless mix** option will only be seen if there is a music source that supports it. The wording follows what you selected, so it reads track, album or artist. [It populates the queue with tracks based on that selection](/usage/#endless-mix). The tracks are selected by the source not MA. 

Every item menu, for tracks, albums, artists, playlists and other items, has a **Dislike** entry between **Add to favourites** and **Add to playlist…**. See [Favorites and dislikes](/usage/#favorites-and-dislikes) for what a dislike does.

## View - Discover

[![image](/assets/screenshots/homescreen.png)](/assets/screenshots/homescreen.png)

The Discover view provides quick access to different media types and recommendations. Recommendation rows load independently, so content appears one row at a time as it becomes available. Each enabled music source can supply its own rows.

Select the pencil icon in the top right to enter edit mode. From there, show or hide rows and drag them into your preferred order. Each music source shows at most a few of its rows by default, such as personal mixes and new releases. Its other rows, and some specialized or slower-loading rows, are hidden to keep Discover fast and uncluttered; enable them in edit mode if you want to use them. Select `Leave edit mode` to return to the normal view.

[![image](/assets/screenshots/homescreen_edit.png)](/assets/screenshots/homescreen_edit.png)

Refer to the [Library Recommendations Plugin](/plugins/library-recommendations) for information about the available recommendations rows that are built into Music Assistant.

The **Statistics** row shows how much you played and your top artist, album and track. See [Statistics](/statistics/) for the full page behind it.

## View - Artist / Album / Track

[![image](/assets/screenshots/UI-artist-view.png)](/assets/screenshots/UI-artist-view.png)

The Album, Track and Playlist list views look similar to the above except there is no album artist filter option and the track view has an [ADD VIA URL](/music-providers/builtin/) option. Opening a single artist, album, track or playlist shows its detail page instead, with a large header (image, title, play button, **Shuffle** and endless mix) and, for albums and playlists, the tracks in a table below. The ⋮ menu on artist, album, track and playlist pages has **Edit rows**, which lets you choose which sections the page shows and in what order. Playlists have a `Create new playlist on` option as well as a `Import playlist` option which allows the manual importation of plain text M3U and M3U8 playlist files. 

A blue dot on any icon (e.g. search icon ![image](/assets/icons/search-icon.png) ) indicates that the viewed results are subject to filtering.

The source filter option will only show when there are two or more music sources installed that support the media type being viewed. Multiple sources can be selected as part of the filter.

Items in all views can be "right-clicked" or "long-pressed" to bring up an extensive menu of options which is the same as that accessed by the ⋮ menu on the right. In the image above the complete list of possibilities is shown and this will vary slightly depending on the current view.

Multiple selections of albums / artists / tracks is possible with [Select multiple items](#multi-select-). Once one or more items are selected then selecting **Actions** in the bar at the bottom

![image](/assets/screenshots/UI-actions.png)

will bring up this menu

![image](/assets/screenshots/UI-actions-menu.png)

The behavior described above will work on any view where the **N selected** bar appears.

## View - Playlist

The top of the playlist page shows the artwork, the number of tracks and the total length in hours and minutes, with the play and shuffle buttons and the ⋮ menu. On a phone, a small bar with the back button, favorite and menu stays at the top of the screen once you scroll down.

On wider screens the tracks are shown as a table with the columns **#**, **Title**, **Album**, **Year**, **Source** and the duration. The column picker icon at the end of the table header shows or hides **Album**, **Track number**, **Year**, **BPM**, **Key** and **Source**, and the choice is saved for your user. BPM and Key are off by default, because only tracks that have been through audio analysis, such as [Smart Fades](/audio-analysis/smart-fades/), have them. The key is shown in Camelot notation (for example `8A`), in its colour on the Camelot wheel. Columns drop out as the window narrows, and the column menu shows which ones are hidden at the current width. The artist and album names link to their pages.

The tracks can be sorted from the toolbar, including by date added, and the play button plays them in the order shown. Below the tracks a **Featured artists** row lists the artists with the most tracks in the playlist. Like other rows, it can be hidden or moved in **Edit rows**.

The order of the tracks can be changed on playlists you can edit whose music source can store a new order (see [Changing the order](/usage/#changing-the-order)). The tracks must be sorted by position, first to last, with no search or filter active. Each row then has a drag handle at its start: drag it to move the track, or focus it and press the up and down arrow keys to move the track one place at a time. In selection mode, dragging one of the selected tracks moves all of them together as one block, keeping their playlist order. The track menu, and the **Actions** menu for a selection, also have **Move to top** and **Move to bottom**, which work whatever the sort or filter.

The playlist ⋮ menu also has **Migrate playlist**, which copies the playlist to another music source and matches its tracks there. Choose the destination, a name for the new playlist and how strictly tracks are matched: **Exact release**, **Same recording** (the same recording from a different release is accepted) or **Best effort** (the closest available match). With the first two, tracks that cannot be matched are skipped.

## View - Individual Artist

[![image](/assets/screenshots/UI-individual-artist.png)](/assets/screenshots/UI-individual-artist.png)

From the top, the artist page has:

- A large header image with the artist name and biography, a **Play on this device** split button (the arrow picks another player or play option), **Shuffle** and **Artist endless mix**, and chips for the artist's genres and sources
- **Top tracks**, a numbered grid. The **All sources** chip chooses which source the top tracks come from, and a link opens the artist's tracks in your library
- **Albums** and **Singles & EPs**, both from your library
- **Discography**, the artist's releases according to MusicBrainz
- **Similar artists**
- **Source details** and **Images**, collapsible cards at the bottom of the page

Expanding the IMAGES section (only visible to users with the Administrators role) allows for the selection of Thumb, Fanart or Logo. The other types shown are not used in the UI at this time. If there are no or limited images shown or the Images section is missing then go to the ⋮ menu in the top right of the view and select UPDATE METADATA. Right click on an image to make it the primary to be used. (Similar functionality is also available in the album view for Thumb)

### Source Details

The SOURCE DETAILS section (read only for other than users with the Administrator role) shows what music sources are linked to the artist (albums and tracks have a similar section) across the available sources. It is normal to have multiple entries here if an artist has aliases or there are variant spellings, use of punctuation, etc. Thus there may be many entries showing matching links within a music source and across music sources. Cross linking across and within music sources occurs when the item is added to the MA library and can be triggered by using the <img src="/assets/icons/database-search.png" alt="icon" style="width: 20px;"  loading="lazy" />icon. Adding a new music source does not trigger linking across existing library items.

When an item is available from several sources, Music Assistant picks which one plays. See [Which Source Plays](/source-selection/) for how that choice is made.

The creation of links within the MA library to other identical items in the MA library (within or across sources) can occur when an item is added to the MA library. Links will be made automatically if internal matching logic is satisfied.

Incorrect mappings can be removed via the delete option in the ⋮ menu. For local files incorrect links may occur if the source file isn't [comprehensively tagged](/music-providers/local-files/#tagging-files).

Each row shows the source, a **Library** badge when the item is in your library at that source, and the hi-res icon for hi-res audio. Without [Expert mode](/settings/profile/#preferences), selecting a row opens the item's page at the source, when the source has one. With it, a row also shows the audio format of a track and the item's ID at the source. The ID may be used in automations and scripts and is obtainable by pressing the ⋮ icon on the right. Also in this menu, for streaming sources, is an external link which opens the page for the item on the source provider.

For a track or an album, every row has a play button that plays exactly that version, whichever one Music Assistant would choose by itself. Use it to hear the 5.1 version of an album you also have in stereo, or the copy on one streaming service rather than another. The row of a track in surround shows its speaker layout, such as **5.1**, and so does the row of an album from your local files. See [Playing a specific version](/source-selection/#playing-a-specific-version).

## View - Individual Track

[![image](/assets/screenshots/UI-track-show-info.png)](/assets/screenshots/UI-track-show-info.png)

The header has the **Play on this device** split button, **Track endless mix** and a quality badge such as `FLAC 16/44.1`. The in-library icon can be clicked to copy the track's URI to the clipboard. The favourite heart is at the top right, next to the ⋮ menu. A **Lyrics** section appears when lyrics are available for the track.

> [!NOTE]
> Any sample rate and bit depth shown in the SOURCE DETAILS section are as reported by the source and may differ during playback if transcoding is done before the audio data reaches MA.

## View - Audiobooks
The audiobooks view shows available audiobooks in your library.
[![image](/assets/screenshots/audiobooks/audiobooks_view_annotated.png)](/assets/screenshots/audiobooks/audiobooks_view_annotated.png)

1. Tabs for audiobooks, authors and narrators. These tabs are only shown if at least one of your configured music sources supports syncing of authors and/ or narrators to the Music Assistant library. Otherwise there is only the plain audiobooks view without tabs.
2. Collapse collections: If the music source supports syncing collections (e.g. audiobook series) to Music Assistant, using "Collapse collections" minimizes these collections to single items.
[![image](/assets/screenshots/audiobooks/audiobook_view_collections_collapsed.png)](/assets/screenshots/audiobooks/audiobook_view_collections_collapsed.png)

## View - Audiobooks Collection & Author/ Narrator details
The collection subview shows audiobooks in a collection. The items are sorted in the order given by the music source. When you play a collection, it will always enqueue the first not fully played item.
[![image](/assets/screenshots/audiobooks/collection_view.png)](/assets/screenshots/audiobooks/collection_view.png)

The author & narrator subview shows audiobooks belonging to the given artist. For library items it is possible to collapse collections.
[![image](/assets/screenshots/audiobooks/author_details_collapse_collections.png)](/assets/screenshots/audiobooks/author_details_collapse_collections.png)

## View - Radio

The Radio view shows streaming radio stations that are available in the MA library. Stations can be added to the library in the following ways:

* Add item from URL - A URL for a streaming radio station (e.g. self-hosted Icecast stations) can be added to the library by selecting `Add item from URL` from the menu in the top right of the Radio view. When filtering by source, they will be shown as provided by "Music Assistant". 

* Music sources that support Radio items will have those items shown here when they are added to the library

## View - Browse

Entering the Browse view will present a list of the installed [Music Sources](/music-providers/) that have a browse capability. Selecting one of those will show a relevant list of the items from that source that can be browsed. 

When the selected player can play a live source, the list also has a **Live sources** folder, see [Live Sources](/live-sources/).

When viewing a source which has a native library then only what is in that library will be seen. For the local sources and other sources that do not have a native library, you will see all items available from the source. For local sources, if a folder is visited that is not already in the MA Library it will be automatically added even if it has been previously removed.

> [!CAUTION]
> Be careful once browsing within the source as selecting PLAY on a folder will play everything in that folder and all subfolders. Attempting to play thousands of tracks may consume an excessive amount of system resources on the host and cause MA to crash or become unresponsive.
