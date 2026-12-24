---
title: Genres
description: A Walkthrough of the Music Assistant Genre Functionality
---

# Genres

Music Assistant includes a genre system that automatically categorises your library. Genres are split into three categories: **Music**, **Podcasts**, and **Audiobooks**. Genres from each stay separate, even when two categories share a name (like "Comedy" or "History"). Genres are used to organise and discover content across all your providers, making it easy to browse by style, find similar content, and keep your library well-structured.

## The Genre Library

The genre library is accessible from the main navigation and displays your genres as three collapsible sections: Music, Podcasts, and Audiobooks. By default, only genres that have media items linked to them are shown.

![image](/assets/screenshots/genres/genre-library.png)

Each section loads a batch of genres at a time. Select **Load more items** at the bottom of a section to load more.

### Sorting

Each section (Music, Podcasts and Audiobooks) has its own sort, search and collapse buttons and its own ⋮ menu, so the sections can be sorted, filtered and searched independently. The sort button offers:

- **Sort name**
- **Alphabetically**
- **Date added**
- **Date updated**
- **Last played**
- **Play count**
- **Date favorited**
- **Random**
- **Random (least played first)**

together with **Ascending** or **Descending**.

### Filtering

Filters are in each section's ⋮ menu, for example:

- **Only show favourites**: Show only genres marked as favorites
- **Show only default genres**: Hides any custom genres you've added, showing only the built-in ones

![image](/assets/screenshots/genres/genre-toolbar.png)

### Search

Use the search button of a section to find genres by name. Genre names are matched against both the original name and any translated display names.

### Adding a Genre

Administrators can add new genres manually using **Add genre** in the page's ⋮ menu at the top right. This opens a dialog where you can provide:

- **Genre name** (required)
- **Sort name** (optional, used for custom sort ordering)
- **Media type**: which category the genre belongs to (Music, Podcasts, or Audiobooks). Defaults to Music
- **Description** (optional)

![image](/assets/screenshots/genres/add-new.png)

## Genre Detail Page

Selecting a genre from the library opens its detail page. This page provides an overview of the genre and all media associated with it.

![image](/assets/screenshots/genres/genre-overview.png)

### Genre Header

The header displays:

- **Genre name**: Translated to the user's language for built-in genres
- **Description**: Sourced from built-in genre descriptions or custom metadata. Clicking the description expands it to full length
- **Play button**: Shows the player it plays on, for example **Play on this device**
- **Favorite toggle**: Mark or unmark the genre as a favorite
- **Provider icon**: Indicates where the genre is stored

### Admin Actions

Administrators see additional action buttons in the header:

- **Merge**: Merge this genre into another genre (see [Merging Genres](#merging-genres))
- **Delete**: Delete this genre from the library (see [Deleting Genres](#deleting-genres))

These actions are also available in the three-dot overflow menu.

![image](/assets/screenshots/genres/info-header.png)

### Overview Rows

Below the header, the detail page displays media items associated with the genre, grouped by type:

- Artists
- Albums
- Tracks
- Playlists
- Radio Stations

Artists, Albums and Tracks are collapsed sections rather than carousels. Expand a section to browse the linked items.

### Genre Aliases

Administrators can manage genre aliases from the detail page. Aliases allow multiple names to resolve to the same genre, which is useful when different providers use different names for the same style of music.

![image](/assets/screenshots/genres/alias-mappings.png)

The alias manager supports:

- **Add Alias**: Create a new alias for this genre
- **Link Alias**: Search for and link an existing alias from another genre
- **Promote Alias**: Convert an alias into its own standalone genre
- **Remove Alias**: Unlink an alias from this genre

A promoted alias always stays in the same category (Music, Podcasts, or Audiobooks) as the genre it came from.

## Genre Actions

### Merging Genres

Merging allows you to combine two or more genres into one. All aliases and media mappings from the source genres are transferred to the target genre, and the source genres are deleted.

To merge genres:

1. Select one or more genres in the library (or open a genre's detail page)
2. Choose **Merge into existing genre** from the context menu or the header action
3. In the dialog, search for and select the target genre
4. Confirm the merge

![image](/assets/screenshots/genres/genre-merge.png)

NOTE: Merging is a destructive action. The source genres will be permanently deleted. All their aliases and media mappings are transferred to the target.

NOTE: Genres can only be merged within the same category. The target picker only shows genres from the same category as the one(s) you're merging, and the **Merge into existing genre** option won't appear at all if your selection spans more than one category.

### Deleting Genres

Administrators can delete genres from the library. Deleting a genre removes it and all its associated aliases and media mappings.

To delete genres:

1. Select one or more genres in the library, or open a genre's detail page
2. Choose **Delete genre** from the context menu or the header action
3. Confirm the deletion in the two-step confirmation dialog

![image](/assets/screenshots/genres/delete-genre.png)

![image](/assets/screenshots/genres/delete-genre-sure.png)

CAUTION: Deleting a genre is permanent and cannot be undone.

### Linking Media Items to a Genre

You can manually link library media items (artists, albums, tracks, playlists, radio stations) to a genre. This is useful when automatic genre detection has not assigned the correct genres, or when you want to create custom genre groupings.

To link items to a genre:

1. Right-click a media item (or select multiple items and open the actions menu)
2. Choose **Link to genre**
3. In the dialog, search for and select the target genre
4. Confirm the link

![image](/assets/screenshots/genres/genre-link-media.png)

NOTE: The link to genre option is only available for items that are in your library. Items from external providers that have not been added to the library cannot be linked.

## Managing Genres

Administrators can manage genres in bulk from [**Settings → Music → Genre management**](/settings/music-provider-settings/#genre-management).

### Genre Library Administration

This table lists every genre in your library across all three categories, and supports:

- **Search**: Find a genre by name
- **Media type filter**: Narrow the table to Music, Podcasts, or Audiobooks, or view **All** categories at once. When viewing All, a media-type icon next to each genre shows which category it belongs to
- **Show all genres**: Toggle between all genres, non-empty genres only, or default genres only
- **View**: Choose which columns are shown

![image](/assets/screenshots/genres/genre-management-mediatype-filter.png)

Selecting one or more genres in this table gives you the same actions available from the genre library: merge, delete, and restore excluded genres.

Excluded (globally hidden) genres are listed below the active ones, greyed out, with an option to restore them.

### Restoring Default Genres

Two options are available if you want to bring back genres that were removed or excluded:

- **Restore Missing Defaults**: Adds back any missing default genre, without touching your existing genres or custom mappings. Choose to restore All categories at once, or just Music, Podcasts, or Audiobooks.

![image](/assets/screenshots/genres/restore-missing-defaults.png)

- **Full Restore (Reset All)**: Deletes every genre and alias, recreates only the defaults, and remaps all existing media items to the new genres. All custom genres, alias mappings, and media associations are lost. This always restores every category. There's no option to limit it to just one.

![image](/assets/screenshots/genres/full-restore.png)

CAUTION: Full Restore is permanent and cannot be undone. You'll be asked to confirm twice before it runs.

![image](/assets/screenshots/genres/full-restore-sure.png)

## Keeping Genres Exactly as Tagged

By default, Music Assistant folds the genres of your media into its built-in genres. Tags such as `Alternative Rock`, `Acid Rock` or `rock` become aliases of **Rock**, so genres that differ in spelling or detail end up as one genre.

To keep every genre as it is tagged instead, turn on **Keep genres exactly as tagged** under [**Settings → Music → Library settings**](/settings/music-provider-settings/#library-maintenance). It is off by default and only visible when the advanced toggle is on. With it on:

- Each genre tag becomes its own genre, so `Alternative Rock` and `Rock` are two genres. Tags that differ only in case, spacing, punctuation or accents still end up as one genre: `Hip-Hop`, `Hip Hop` and `hip hop` are one genre. Words are not swapped for symbols, so `R&B` and `R and B` stay two genres
- The built-in genres are not added. A genre only exists when one of your tags uses it
- Aliases are not used, so adding, linking and promoting aliases, merging genres and **Restore Missing Defaults** are not available. Genre management shows a notice while the setting is on
- **Full Restore (Reset All)** rebuilds the genres from your tags without adding the default genres

This applies to genres from music services and online metadata as well as to the tags of your files. To keep online genres off items that already have a genre from a file tag, also switch on **Use local genre metadata only when available** in the [metadata settings](/settings/metadata-provider-settings/#metadata-settings).

CAUTION: Changing this setting, in either direction, deletes every genre and rebuilds them from your tags in the background. Your own genres, aliases, genres linked to media items by hand, excluded genres, genre favorites and dislikes, and custom genre images and descriptions are lost. On a large library the rebuild takes a while.

## Genres on Media Items

When viewing an artist, album, or track detail page, the genres associated with that item are shown as small text in the header image area, near the top of the page.

![image](/assets/screenshots/genres/mediaitem-infoheader-chips.png)
