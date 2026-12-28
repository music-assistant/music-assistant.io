---
title: "Local Files"
description: Features, Configuration, Issues and More for the File System Music Sources
---

# Filesystem Sources <img src="/assets/icons/localfiles-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has full support for reading music files on a disk, a NAS or another server and will catalog them into the library, allowing playback to all player providers supported by Music Assistant. The **Local files** source reads a folder on the server itself, on a drive or on an SMB or NFS network share. WebDAV and the cloud storage services Google Drive and Microsoft OneDrive each have a source of their own.

When streaming sources are also available in MA linking will only occur when the same item is found in the "Library" of that streaming source. However, additional tracks and albums will be seen in various views or via the global search which can then be added separately to the MA Library.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media   | Yes |
| Media Types Supported | Artists, Albums, Tracks, Playlists, Audiobooks, Podcasts |
| [Recommendations](/ui/#view---discover) Supported | No |
| Lyrics Supported | Yes |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            Yes with Sonic Similarity Plugin                      | 
| Maximum Stream Quality | FLAC, Unlimited |
| Login Method | None or Password |

### Other

- Searching for tracks is possible
- Local music is automatically included in the MA Library
- Files are not favourited by default. All items can be seen if the "favourite" filter (the heart) is deselected. Items can then be favourited as desired, or by the [star ratings](#star-ratings) in the files
- If streaming sources are also connected, then the media will be automatically linked and completed with info from those streaming source(s)
- On playback, when tracks are linked across sources (or within the same source) Music Assistant picks which copy plays. See [Which Source Plays](/source-selection/)
- It is possible to add multiple filesystem sources

## Configuration

Separate sources must be added for Music, Audiobooks and Podcasts.

**Audio files are in a folder, on a drive or on a network share**

Select the **Local files** music source. It asks what you want to add: music, audiobooks, podcasts or sound effects. It also asks for the folder. To choose the folder, open one of the [storage locations](/settings/storage/) in the list and browse to the folder you want. The folder you have open is the one used, including the folders inside it, so select **Finish** once you are there. **All locations** takes you back to the list.

<img src="/assets/screenshots/local-files-folder-picker.png" alt="The setup of a Local files source with the list of storage locations" style="width: 560px;" loading="lazy" />

Which locations are listed depends on how Music Assistant is installed:

- <b>Home Assistant App.</b> The Home Assistant media folder and every network share added to it
- <b>Docker.</b> Every folder or volume mapped into the container

Music on a NAS? The share has to be a storage location. On the Home Assistant App, an administrator adds it with **Add network share** right below the list, and the new share becomes the chosen folder. A share added on the [Storage](/settings/storage/#adding-a-network-share) page shows up in the list, ready to pick. Where the Home Assistant App cannot connect network shares itself, the button is not there. The picker then explains how to get a share through Home Assistant, with **How to set this up**. On Docker, mount the share on the host and map it into the container, as described under [Your music files](/installation/#your-music-files).

With nothing to pick from yet, the picker says how to get a location. Users who are not administrators can add a Local files source of their own when their role allows it. They pick from the same storage locations. See [Adding your own music sources](/settings/user-management/#adding-your-own-music-sources).

> [!CAUTION]
> Music Assistant assumes your NAS is on your local network. It adds no encryption or access control of its own, so a network share should not be reached over the internet.

**Audio files are on a remote share served via WebDAV**

Music Assistant has support for WebDAV shares. Select the music source "WebDAV" and configure the full web address of the WebDAV share including the full path to the content folder (e.g. `https://example.com/webdav/music`). Provide username and password if authentication is required. SSL certificate verification is optional and disabled by default.

**Audio files are on a remote share served via Google Drive**

Music Assistant has support for Google Drive. Follow the Home Assistant documentation to [obtain a Client ID and Secret](https://www.home-assistant.io/integrations/google_drive/) but use `https://music-assistant.io/callback` as the `Authorized redirect URI`. Then add the music source `Google Drive` and put the client ID and secret in the required fields before pressing `AUTHORIZE WITH GOOGLE`. Finally, add the `Drive Folder ID to Scan` which is the sequence of characters seen at the end of the URL when the drive folder is visited in a browser. For example: `https://drive.google.com/drive/u/0/folders/`<b>abcfJhfIilxCtMj6rItMmAdA3rDz1ab1c</b>

> [!CAUTION]
> Make sure the OAuth consent screen is set to `In production` (not `Testing`), otherwise Google revokes access after 7 days and you will need to re-authorize weekly.

**Audio files are on a remote share served via One Drive**

Music Assistant has support for Microsoft One Drive personal accounts (business accounts are not supported). Setup instructions are below.

<details>
<summary><b>Setting up OneDrive for Music Assistant</b></summary>
<div>
<br>
You need two things from Microsoft: a <b>Client ID</b>, and a <b>Client Secret</b>. Setup takes about 15 minutes.

#### 1. Get an Azure directory (first time only)

Microsoft won't let you register an app without a directory.

- Go to https://azure.microsoft.com and **sign up for a free Azure account**
- The free tier is enough. You may be asked for a card for identity verification, but you won't be charged

#### 2. Register the application

1. Go to the **Microsoft Entra admin portal** > **App registrations** > **New registration**.
2. **Name:** anything, e.g. `Music Assistant`.
3. **Supported account types:** choose **"Accounts in any organizational directory and personal Microsoft accounts"**.
4. **Redirect URI:** set type to **Web** and URL to `https://music-assistant.io/callback`
5. Click **Register**.

#### 3. Fix the manifest (important - two settings)

Personal Microsoft accounts won't work until you change two values.

1. In your app, open **Manifest** (left menu).
2. Set these two properties:
   ```json
   "signInAudience": "AzureADandPersonalMicrosoftAccount",
   "requestedAccessTokenVersion": 2
   ```
3. **Save.** Wait ~2 minutes for the change to propagate.

> If you skip this you'll get: *"unauthorized_client: The client does not exist or is not enabled for consumers."*

#### 4. Copy the Client ID

- On the app's **Overview** page, copy **Application (client) ID**.
- This is your **Client ID**.

#### 5. Create the Client Secret

1. Left menu > **Certificates & secrets** > **New client secret**.
2. Add a description, pick an expiry (max ~2 years).
3. **Copy the Value column immediately** - not the Secret ID. The Value is hidden once you leave the page. This is your **Client Secret**.

> The secret **expires**. When it does, create a new one and re-authorise in Music Assistant.

#### 6. (Optional) Choose a folder

Leave the folder as `root` to scan your whole drive, or enter a folder **path** to limit the scan, for example, `Music` or `Documents/Music`

Use the folder name(s) as they appear in OneDrive.

#### 7. Setup provider in Music Assistant

1. Add the OneDrive provider.
2. Paste **Client ID** and **Client Secret**, set **Folder to scan** (or `root`).
3. Click **Authorize with Microsoft**, sign in, approve access.
4. Save.

#### Common errors

| Error | Fix |
|---|---|
| "unable to create app outside a directory" | Sign up for Azure (step 1) |
| "unauthorized_client ... not enabled for consumers" | Manifest settings (step 3), wait 2 min |
| "Property api.requestedAccessTokenVersion is invalid" | Set `requestedAccessTokenVersion` to `2` (step 3) |
| "Folder not found" | Check the folder path spelling (step 6), or use `root` |
| Authorize shows callback but MA won't save | Try and click `Authorize with Microsoft` again |
</div>
</details>

### Settings

In addition to the settings outlined above to configure this source, there are additional settings available (note certain options will be greyed out depending upon the content type selected):

- <b>Content type in media folder(s).</b> This setting defines the content type of the source and is necessary for Music, Audiobooks and Podcasts to be correctly identified
- <b>Ignore playlists with album tracks within album folders.</b> Some users have a playlist per album. For large collections this results in an unusable Playlist View. To avoid this situation, this setting, which is enabled by default, ignores a playlist that sits next to the tracks in an album folder, and every playlist two or more folders below the root folder of the source. Playlists in the root folder, or in a folder without tracks (such as a Playlists folder), are kept
- <b>Sync library artists/albums from this source to Music Assistant.</b> Whether to synchronize all artists/albums from the local source. 
- <b>Import tracks/files into the Music Assistant library.</b> Define if the import of tracks/files is desired. When not importing into the library, tracks can still be manually browsed using the Browse feature. Note that by adding a Track into the Music Assistant library, the track artists and album will always be imported as well
- <b>Import playlists (m3u files) into the Music Assistant library.</b> Define if the import of playlists (m3u files) is desired. When not importing into the library, they can still be manually browsed using the Browse feature.
- <b>Import podcast/audiobook files into the Music Assistant library.</b> Define if the import of Podcasts/Audiobooks is desired. When not importing into the library, items can still be manually browsed using the Browse feature.
- <b>Propagate track genres to albums and artists.</b> Derive albums and artist genres from their tracks when album/artist have no genre metadata of their own
- <b>Like and dislike tracks by their star rating.</b> Uses the [star ratings](#star-ratings) stored in your music files: a track with a high rating is liked and one with a low rating is disliked. It starts out disabled. A new music source also offers it while you add it
- <b>Like tracks rated / Dislike tracks rated.</b> Which ratings count as a like and which as a dislike. They start out at 4 stars or more for a like and 1 star or less for a dislike. A rating in between does neither
- <b>Read all files again.</b> A button that reads every file of the source again, instead of only the new and changed ones. Use it when your library does not match your files, for example after an update that reads tags better. On a large library this takes about as long as the first import

## Known Issues / Notes

- Write access to the share is required in order to edit or create playlists which are stored locally. Playlists can still be saved to the MA built-in provider if only read access is granted
- When a Local files source is on a storage location that is unavailable, for example a NAS that is switched off, the source is unavailable too. It returns by itself once the location is reachable again, and nothing is removed from the library while it is away
- On an SMB network share, be aware that the very old SMB 1 is not recommended. If the connection keeps failing, look at the NAS settings to see if SMB 1 can be disabled
- WebDAV, Google Drive and OneDrive are reached over the internet rather than over your own network, so library sync is slower than local, SMB or NFS, particularly for large libraries. The first sync of a cloud source reads the tags of every file over the internet
- Writing to WebDAV, Google Drive and OneDrive sources is not supported. Playlists can be read but not created or edited. Use the MA built-in provider for playlist management

> [!NOTE]
> **Cloud sources (Google Drive / OneDrive)**
>
> - Expect a 1-2 second delay when playback starts or when seeking as the audio has to be fetched from the cloud service on demand
> - Folder listings are cached for up to five minutes to keep browsing snappy, so changes made on the cloud service can take up to five minutes to appear in the BROWSE view. Library sync always reads fresh listings, so new content is never missed by a sync

- In regard to folder and filenames note the following:
    - Folders commencing with an underscore will be ignored
    - Music Assistant requires all file and folder names to be valid UTF-8. Files with non-UTF-8 characters in their names will be skipped during library sync and a warning will be logged identifying the affected file. This most commonly affects files originally tagged or named on Windows using legacy encodings such as Windows-1252, where characters like curly quotes or accented letters may have been written as non-UTF-8 bytes
    - Emoji and other special characters in folder or file names are not supported on SMB/CIFS network shares. Items with these characters will be skipped during library sync
- Podcast transcripts are not available
 
## Organising Your Files

How you name and arrange your folders decides how much Music Assistant can work out about your collection. The sections below cover each kind of content, and artwork.

### Music

- Local tracks and albums will be linked to the same tracks or albums on any source (local or streaming). Note that same is not simply same name. The tags are reviewed to ascertain whether it is indeed the exact same track. Without tag information MA will attempt to identify identical tracks based on the other information it has such as artist name, album, and track length. However, poor tag information may lead to poor matches
- If a file has no title, artist or track number tag, MA reads what is missing from the filename. See [Files Without Tags](#files-without-tags) for the exact rules and their limits. Tagging the files is always the better answer
- Text files containing song lyrics are supported. These files must be named identically to the track filename and in the same folder but with a `.lrc` file extension. The lyrics will be loaded when playback commences
- To minimise the chance of problems, music folders should follow the /artist/album structure and the folder names should match the artist and album names as tagged with any non-[alphanumeric characters](https://en.wikipedia.org/wiki/Alphanumericals) removed (e.g. AC/DC should be in a folder ACDC)
- Files placed into a random structure will be imported but no other data will be able to retrieved from the folder names and other problems may occur

### Audiobooks

- Supported file formats are: `.aa`, `.aax`, `.m4b`, `.m4a`, `.mp3`, `.mp4`, `.flac`, `.ogg`, `.opus`
- Audiobooks in their own folder are always supported and is the preferred option. For untagged files this is mandatory, and filenames must sort in chapter order. Numbers in filenames sort by their value, so `Part 2` comes before `Part 10`
- A single file with embedded chapters (e.g. `.m4b`) works in any folder
- The files of a book can also be split over disc folders inside the book's folder, whose names start with `Disc`, `Disk`, `CD` or `DVD` and a number (e.g. `CD1`, `Disc 2`). They are read as one book, disc by disc. Folders named `Volume` or `Part` hold books of their own
- Multiple books can share a single folder if each file has an album tag (used as the book title to group chapters) and a track number tag. The title tag is used as the chapter name if present
- For a book split over several files, the chapters follow the disc and track number tags. If the track numbers start again without a disc number tag, the chapters follow the filenames instead
- Authors and narrators are read from the file tags and become artists in Music Assistant, so the audiobooks view offers author and narrator tabs. Optional but recommended
- The series tags map to a collection, which enables "collapse collections" in the audiobooks view
- Cover art will be obtained from an embedded image, or an image file (`.jpg`, `.jpeg`, `.png`, `.gif`) in the folder
- A `.txt` file in the folder will be used as the book description

#### Audiobook Tags

| Value | Read from | Notes |
|:--|:--|:--|
| Book title | `album` | Groups the files of a multi-file book. Falls back to the folder name  |
| Chapter name | `title` | For a multi-file book, the name of each file's chapter |
| Chapter order | track number, then disc number | Track numbers run through the book, or start again per disc with a disc number on every file |
| Author | `writers`, `writer`, then `albumartist`, then `artist` | For untagged files the name taken from the filename is not used as an author |
| Narrator | `narrators`, `narrator`, `narratedby`, then `composer` | Many audiobooks name the narrator in the composer field, hence the fallback |
| Series | `series` | Title of the collection the book belongs to |
| Series part | `seriespart` | Position within the series |

Tag names are matched regardless of case and separators, so `NARRATEDBY`, `Narrated By` and `narrated-by` all work. Multiple authors or narrators are separated like [multiple artists](#multi-artist-tracks). Names are used as written, so spelling one differently across books creates separate entries.

> [!NOTE]
> These are not part of the standard Picard tag set, so Picard will not fill them in for you. You can still add them in Picard yourself as custom tags, or use another tagger such as Mp3Tag.

> [!NOTE]
> A library that was indexed before author and narrator support existed is reparsed once, automatically, during the first sync after the upgrade. That sync takes longer than usual.

### Podcasts

- Supported file formats are: `.aa`, `.aax`, `.m4b`, `.m4a`, `.mp3`, `.mp4`, `.flac`, `.ogg`, `.opus`
- Podcasts must be placed in their own folder. Every file in the folder is an episode of that podcast
- Podcast name is obtained from the `album` tag of the episodes; if absent, the folder name is used
- Episode name is obtained from the `title` tag. Episode order is set by the track number tag
- Embedded chapters within individual episode files are supported
- A `metadata.json` file in the folder can provide additional podcast-level metadata: title, sorttitle, description, publisher, genres, and image URL.
- Cover art will be obtained from an embedded image, or an image file (`.jpg`, `.jpeg`, `.png`, `.gif`) in the folder

### Artwork

Artwork embedded in your audio files is supported and will be extracted. Artwork stored alongside your files as separate images is also supported, and is the better option.

- Use the following naming convention for local artwork
    - Artist thumb: cover.jpg, folder.jpg or artist.jpg (or jpeg/png)
    - Album thumb: cover.jpg, folder.jpg or album.jpg (or jpeg/png)
    - Fan Art (used as background in banners): fanart.jpg (or jpeg/png)
    - Logo (used on Artist view): logo.png
    - Playlist thumb: Name the image file the same as the playlist file (e.g. rock.m3u & rock.jpg)
- Artist thumb, Fanart and Logo should be in the folder with the artist name. Album thumbs should be in the folder with the album name or in the disc folders below that. More about artwork file types can be found here https://kodi.wiki/view/Artwork_types
- Artwork which needs to be downloaded will be done very slowly in the background. It is possible to force the download by selecting "Update Metadata" from the ⋮ menu in the banner at the top of a view

> [!TIP]
> **Local Artwork is Optimal**
>
> Using embedded images on every track of the same album is suboptimal for both disk space and performance. Use a single folder.jpg in the album's folder instead

## Tagging Files 

- It is very important that all audio files contain correct, and ideally, extensive tag information. The more comprehensive the tagging the better the results will be when using MA. Note the following:
    - Universal Tag Support: Music Assistant reads tags from all the common file formats
    - Your tags win: Embedded tags are treated as the definitive source for artist, album, and track names. External metadata providers (like MusicBrainz or Fanart.tv) are only used to supplement missing info, such as high-resolution artwork or artist bios
    - Cross-Platform Linking: MA uses identifier tags such as MusicBrainz IDs (MBID) and ISRC codes to seamlessly link local files with matching tracks on streaming services like Spotify or Tidal
    - Recommended Tagger: For the best results in Music Assistant, it is strongly recommended to use <a href="https://picard.musicbrainz.org" target="_blank" rel="noopener noreferrer">MusicBrainz Picard</a> to ensure the files contain the specific IDs needed for library linking. Other programs such as <a href="https://www.mp3tag.de/en/" target="_blank" rel="noopener noreferrer">Mp3Tag</a> are often also based on the Musicbrainz catalog and can work as well provided they include the tags shown in the [Tags used by MA](#tags-used-by-ma) table. If Picard cannot find an album, see <a href="https://contributors.music-assistant.io/without-code/improve-musicbrainz-data/" target="_blank" rel="noopener noreferrer">Improve MusicBrainz data</a> on the contributors site.

- Fields with multiple values can be handled as follows:
    - For ID3v2.3 and MP4 tags, multiple items should be separated by a semi-colon (this is the only tag splitter supported). In Picard this is an option in OPTIONS >> TAGS >> ID3.
    - For Vorbis (FLAC, OGG), use multiple fields per the [Vorbis spec](https://xiph.org/vorbis/doc/v-comment.html)
    - For ID3v2.4 and APEv2 tags, multiple artists and album artists can be separated by the null character
- Tag every track with its Album Artist, as that is the most reliable way to keep an album together. When the tag is missing, MA works out the album artist from all tracks of the album: the audio files in the album folder (including disc subfolders) that name the same album. When files of the album are added, changed or removed, the next scan works it out again for the whole album. MA uses the first of these that applies:
    - The album artist in an `album.nfo` file in the album folder
    - The album artists of the album on MusicBrainz, when MA recognised it there, see [Files Without Tags](#files-without-tags)
    - Various Artists, when every track of the album is marked as a compilation
    - The artist that all tracks share as their first artist. A name that every track's artist starts with counts, so an album with tracks by `Queen` and by `Queen & David Bowie` gets `Queen`
    - Various Artists, when the tracks have several different artists. When tracks of different artists have the same disc and track number, the folder holds separate albums with the same name, such as two `Greatest Hits`, and each artist's tracks become an album of their own
- `.nfo` files with enhanced metadata are supported
- For multi disc albums it is recommended (but not required) to add folders named “Disc 1”, “Disc 2”, etc beneath a folder with the album name. Artwork for the album can be added to the top level album folder or in the disc folders
- If there is nothing added to the disc tag then the disc number will not be shown in the display

![image](/assets/screenshots/no-disc-tag.png)

- To minimise the chance of problems with MA the <a href="https://kodi.wiki/view/Music_tagging" target="_blank" rel="noopener noreferrer">Kodi guidelines</a> should be followed. Just about all the tips, tricks and suggestions on that page are applicable to MA and if it is followed to the letter the UX will be much better

### Multi-Artist Tracks

For tracks with multiple artists, the simple summary is: tag your files with MusicBrainz Picard and let it write the ARTISTS tag (plus the ALBUMARTISTS tag, which Picard writes from version 3.0) and the MusicBrainz IDs; MA will then link the artists correctly. If your artists are being split incorrectly (or not split at all), the details below explain exactly how MA reads multi-artist tags for each file format.

<details>
<summary>How MA parses multi-artist tags (per file format)</summary>

For tracks with multiple artists, MA supports several approaches. The most reliable way is to provide a semi-colon delimited list of MusicBrainz IDs for ARTIST ID and RELEASE ARTIST ID alongside your artist tags. When the MBID count matches the parsed artist count, the tag names are used as-is. If the counts disagree (for example an artist whose real name contains a separator character), MA will query MusicBrainz to resolve the canonical names from the IDs instead.

Whether or not MBIDs are present, the artist names themselves need to be encoded in your tags using one of the following:

1. ID3v2.3: Use an ARTISTS tag, and optionally an ALBUMARTISTS tag for album artists - A dedicated field listing each artist delimited by a semi-colon. (It is not possible to have artists with a semi-colon in their name with this method)
2. MP4: Use an ARTISTS tag, and optionally an ALBUMARTISTS tag for album artists. Picard stores each artist as a separate value within the one tag. A single value listing each artist delimited by a semi-colon also works
3. FLAC/OGG/Opus: Use multiple ARTIST fields. The Vorbis comment spec allows multiple ARTIST fields (one per artist). MA reads all of these. (Note that taggers may add multiple ARTISTS or ALBUMARTISTS (plural) fields. This is not standard according to the Vorbis spec but MA will handle this case)
4. ID3v2.4 and APEv2: Use a null separated list of names in the ARTIST tag
5. ARTIST tag parsing - If none of the above are present, MA will attempt to parse the ARTIST string. Semicolons are treated as the primary separator. Featuring-style separators (e.g. feat., vs., presents, etc.) are always split. Other separators (&, comma, +, "with") are only used when MusicBrainz Artist IDs indicate multiple artists are expected

> [!NOTE]
> - If artist tags are split undesirably then use the ARTISTS tag, multiple ARTIST fields, or Musicbrainz identifiers to control exactly how artists are added to the database
>
> - The album artist tag is parsed the same way as ARTIST - same multi-value rules, same splitters (including featuring-style and MBID-guided), and the same MusicBrainz fallback when the parsed count doesn't match the MBID count
>
> - The ALBUMARTISTS tag works the same way for album artists as the ARTISTS tag does for track artists. It is read from MP3 (ID3), MP4, Vorbis (FLAC, OGG, Opus) and APEv2 (WavPack, Musepack, etc.) files and, when present, is used instead of the Album Artist tag. MusicBrainz Picard writes this tag from version 3.0. The tag is optional: files without it (for example, files tagged with an older Picard) are read from the Album Artist tag as before

> [!NOTE]
> As the semi-colon is the standard delimiter for multi-value tags, an artist with the semi-colon in their name requires special handling. One of the following options must be used:
> - All formats: Single MusicBrainz Artist ID
> - Vorbis (FLAC, OGG): Multiple (more than 1) ARTIST fields (one per artist)
> - MP4: Multiple (more than 1) separate values in the ARTISTS tag
> - ID3v2.4 (MP3): Multiple (more than 1) null-separated values in TPE1
> - APEv2 (WavPack, Musepack, etc.): Multiple (more than 1) null-separated values in Artist field

</details>

### Tags used by MA

<div class="tag-table">

| Tag | Importance | Why it matters |
|:--|:--|:--|
| Title<br />Artist<br />Album<br />Track number | Mandatory | Required for basic functionality of Music Assistant |
| Album Artist | Strongly recommended | Without it MA works out the album artist from the tracks of the album, which is only a best guess for an album with several artists |
| Artists | Strongly recommended<br />for ID3 tags | Required for ID3 tags to disambiguate multiple artist names on the one item |
| Album Artists | Recommended<br />for MP4 tags | Disambiguates multiple album artist names on the one item |
| Album Artist Sort Order<br />Artist Sort Order | Strongly recommended | Required for some sorting options in the UI |
| ISRC | Strongly recommended | Required for linking identical streaming provider items to streaming and local items |
| Barcode<br />Catalogue Number | Recommended | Can be used for linking identical streaming provider items to streaming and local items |
| Genre | Strongly recommended | Required for the Genre view in the UI |
| MusicBrainz Artist ID<br />MusicBrainz Recording ID<br />MusicBrainz Release Artist ID<br />MusicBrainz Release Group ID<br />MusicBrainz Release ID<br />MusicBrainz Track ID | Strongly recommended | Required to link identical tracks across local providers. Eliminates same named tracks, artists or albums from being incorrectly linked together |
| Release Type | Strongly recommended | Used as a filter and displayed in the UI |
| Disc Number<br />Total Discs | Strongly recommended | Used in the UI |
| Disc Subtitle | Optional | Shown next to the disc number in the album's track list |
| Date | Recommended | Used as the album date and fallback for track date and used in the UI |
| Original Release Date<br />Original Release Year | Recommended | Used as the track date and fallback for album date and used in the UI |
| Rating | Optional | Can like or dislike the track, see [Star Ratings](#star-ratings) |
| Record label<br />Release country<br />Release status | Optional | Can be used in future UI updates as sorting or search options |

</div>

<style>
  /* Keep each tag name and each importance level on one line. That sets a
     minimum width, so the table scrolls inside its own box on a narrow
     screen rather than being cut off or dragging the page sideways. */
  .tag-table { overflow-x: auto; }
  .tag-table table { min-width: 34rem; }
  .tag-table td:nth-child(1),
  .tag-table td:nth-child(2) { white-space: nowrap; }
</style>

The left column corresponds to the TAG NAME shown in the <a href="https://picard-docs.musicbrainz.org/en/latest/_static/MusicBrainz_Picard_Tag_Map.html" target="_blank" rel="noopener noreferrer">MusicBrainz Picard Tag Mapping</a> table. Refer then to the appropriate tag name for the format of the file being tagged

Loudness tags are read as well. If a file is tagged with ReplayGain or R128 loudness values, Music Assistant uses them for [volume normalization](/faq/tech-info/#volume-normalization) instead of measuring the track itself. Both track and album values are read, and album values are the only way to normalize an album as a whole. Tags added or changed after a track was scanned are picked up with **Refresh item** on the track.

### Star Ratings

Music Assistant reads the star rating that programs such as MusicBee, MediaMonkey, Windows Media Player and MusicBrainz Picard store in a music file. Every way of writing a rating is read as the same half a star to 5 stars, so there is nothing to set up for the program you use. A file without a rating counts as not rated.

With the setting **Like and dislike tracks by their star rating** enabled, the ratings become likes and dislikes:

- A rating gives a track a like or a dislike only when you have not chosen for that track yourself. It does not change a track you liked, disliked or cleared in Music Assistant
- When you change the rating in a file, the like or dislike follows the new rating, also one you set in Music Assistant. A new rating that is neither high nor low clears it
- Removing the rating from a file changes nothing
- Ratings come in when the source is synced, for every file that is new or has changed. Use **Read all files again** to bring in the ratings of the files that are already in your library
- The likes and dislikes go to the owner of the source, or to every user it is shared with when it has no owner

Ratings are read from the files of a **Local files** source. Tracks from a [CUE sheet](#cue-sheet-support) have none, and neither have the files of a WebDAV or cloud storage source. Ratings given in Apple Music (iTunes) stay in its own library and are not written to the files.

### Two Releases of the Same Album

MusicBrainz counts a remaster as the same recording as the original. With Picard's tags, an album and its remaster, say the 1969 release and the 2009 remaster, are two albums in your library, while each of their tracks is merged into one library track that holds both files. Each album still plays its own tracks: from your files, those are the files in that album's folder, so the two releases are not mixed. A track of the album that is not in that folder plays from another copy, which can be the other release, and with **Which source plays** set to **Best quality for every track** each track plays its best copy. [Which Source Plays](/source-selection/) explains how the source of an album is chosen.

To also have the remastered tracks as tracks of their own, there is no need to remove any tags. Turn on [Keep remastered versions apart](/source-selection/#keep-remastered-versions-apart) and name the remaster in the album title, for example `Abbey Road (2009 Remaster)`. Tracks that were merged before you turned it on stay merged.

### Manually Adjusting Tags

> [!WARNING]
> Manual tag editing is for users who deliberately want different behaviour from the MusicBrainz defaults. Making manual changes to the tags can have undesired effects to the MA library if mistakes are made. Additionally, matching may not occur or may occur incorrectly between sources

Normally it is best to leave the Picard tags unchanged. However, some people do not agree with MusicBrainz that <a href="https://musicbrainz.org/doc/Style/Recording#Recordings_with_different_mastering" target="_blank" rel="noopener noreferrer">remasters are the same as the original recording.</a> For an album and its remaster, see [Two Releases of the Same Album](#two-releases-of-the-same-album) first, which needs no tags removed. The technique below is for other versions that should be kept apart, and can also be used for personally ripped albums or tracks that are not in the MusicBrainz database. To separate these out the tags can be edited as follows:

- Remove MusicBrainz Release ID and Recording ID (Refer to the [Picard tag mapping documentation](https://picard-docs.musicbrainz.org/en/latest/appendices/tag_mapping.html#id39) for the exact tag name as it changes with the music file format)
- Keep MusicBrainz Artist ID
- Remove ISRC (as that is also used as strong identifier for tracks)
- Remove barcode (as that is also used as strong identifier for albums)
- Because there is no version specific tag, place the version between brackets in the title, for the Album, Track, or both (when using the Album tag, make sure it is identical on all tracks of that release). For example, Great Song (Vinyl Rip Version). Regardless of what other text is in the brackets ensure the word `Version` is also there
- If the AcoustID Lookup provider is in use, disable it, as it will re-add the Recording ID that was just removed

### Files Without Tags

Tags are always preferred. When a music file has no `title`, `artist` or `track` tag, MA reads what is missing from the filename. A tag that is there always wins, the filename only fills the gaps. This is a last resort: `01 - Title.ext` in an album folder and `Artist - Title.ext` for loose tracks are the names that work best.

<details>
<summary>How MA reads untagged filenames</summary>

- The name is the filename without its extension, so a period in a name is fine (`Mr. Brightside.mp3`). Underscores are read as spaces when the name has no space at all
- A number at the start of the name is the track number: `01 - Title`, `01. Title`, `01_Title`, `01 Title`, or `1-01 Title` for disc 1, track 1. It only counts when all files in the folder that miss one of these tags start with a number and no number occurs twice. That way `50 Cent - In Da Club.mp3` in a folder of loose tracks keeps its name
- A number that could just as well be the start of a name has to fit the folder too: a number of three digits, or of two digits followed by only a space, may be at most 10 higher than the number of files. A single digit followed by only a space is never a track number
- When the names do not start with a number but all end with one, as in `Track 01`, that number is the track number and the name stays whole
- `Artist - Title` gives the artist and the title. The separator must be a hyphen with a space either side: `Artist-Title.mp3` is not split, and the whole name becomes the title with no artist
- Everything after the first ` - ` is the title, so `Nirvana - Come As You Are - Live.mp3` gives the artist `Nirvana` and the title `Come As You Are` with the version `Live`
- After a track number, `Artist - Title` is only read when all those files are named that way, as in `01 - Queen - Bohemian Rhapsody.mp3` and `02 - ABBA - Waterloo.mp3`. When only some names hold a ` - `, when all names end in the same words such as ` - Live`, or when there is only one such file, the rest of the name is the title
- A number on its own is never an artist
- The **album** name is never read from a filename. A track number belongs to an album, so it only shows for files that are on an album

</details>

A music file without an `album` tag joins the album of the other files in its folder, when those files agree on the album and the folder is named after it. A folder of loose tracks stays a folder of loose tracks.

<details>
<summary>How MA finds the album and artist of a file without those tags</summary>

- All files in the folder that have an album tag must name the same album. A folder with files of two albums gives no album
- The album must have a folder of its own: the folder the file is in is named after the album, or the folder above it when the file is in a disc folder such as `CD1`
- The file is added to that same album. The album and its artist stay as the tagged files give them, and the file keeps the track number from its own tag or filename
- A file without any artist, no tag and none in its filename, gets the artist of its album, when that is one artist and a folder is named after that artist, as in `Queen/Jazz/`. On a Various Artists album it stays without an artist
- A folder name alone never gives an album or an artist: a tagged file must confirm it, or MusicBrainz as described below

</details>

A folder in which no file has an `album` tag can still become an album. MA looks up the name of the folder on MusicBrainz and only takes a release when its track list is exactly the files in the folder. An album on several discs, with its files in disc folders such as `CD1` and `CD2`, will also be looked up as one album. The files then get the album with its year and album artist, and the titles, artists and track numbers they are missing. A folder with one track too many or too few stays a folder of loose tracks.

<details>
<summary>How MA recognises an album when no file has an album tag</summary>

- The folder name is what MA searches for. `In Rainbows`, `In Rainbows (2007)`, `2007 - In Rainbows` and `Radiohead - In Rainbows` all search for the album `In Rainbows`
- The artist is the artist that all files share. When the files name no artist, it is the artist in the folder name, or else the name of the folder above, as in `Radiohead/In Rainbows/`. Files of different artists are looked up by the album name alone
- Every file must be one track of the release, by its title (from the tag or the filename) and, where the file has them, its length, disc number and track number. A tag that says something else, such as another track number, means the folder is not that release
- The folder must hold the whole album and nothing else: every track of the release, and no other music files
- Your tags always win. MA only fills in what is missing: the album, its year, the album artist, and the title, artists, disc and track number of a file that has none. A title or artist that MA read from the filename is replaced by the one on MusicBrainz
- An `artist` tag that names the same artists as MusicBrainz stays as you wrote it, and each artist is linked to its MusicBrainz entry. When the tag names several artists in one text, such as `Brian Eno & David Byrne`, and MusicBrainz lists them as separate artists, the track gets each of them. A band that MusicBrainz knows as one artist, such as `Earth, Wind & Fire`, stays one artist. An `artist` tag that says something else is left as it is
- An album folder is looked up together with its disc folders: the folders directly in it whose name starts with `CD`, `Disc`, `Disk` or `DVD` and a number, such as `CD1`, `Disc 2` or `Disc 1 - Title`. A file without a disc number takes the number of its disc folder
- A folder needs at least two music files. The main folder of your music and a folder with a CUE sheet are not looked up. Neither is a disc folder outside an album folder: one directly in the main folder, or one named after its album, such as `Jazz CD1`
- This happens during a sync, and only when **Enable metadata retrieval from online metadata sources** is on, see [Online Metadata Sources](/usage/#online-metadata-sources). When MusicBrainz cannot be reached, MA tries again at the next sync
- A folder that MusicBrainz has no release for is looked up again when its files change, or when you use **Read all files again**. If MusicBrainz does not know your album, tag the files, or see <a href="https://contributors.music-assistant.io/without-code/improve-musicbrainz-data/" target="_blank" rel="noopener noreferrer">Improve MusicBrainz data</a> on the contributors site

</details>

An album whose files do have an `album` tag is looked up on MusicBrainz as well when other tags are missing: a file without a title, artist or track number, or no `album artist` on any file while the tracks are by different artists. When a release has exactly the same track list, the files get what they are missing. An album of several artists then gets the album artists of that release, instead of Various Artists.

<details>
<summary>How MA completes an album with missing tags</summary>

- MA treats the files in one folder and its disc folders that share the same `album` tag as one album. Files in that same folder but without an `album` tag are added to it. When a folder holds two albums, each one is looked up separately, and files without an `album` tag are added to neither
- MA searches for the album tag and the artist that all files share, or for the album name alone when the files are by different artists
- The same rules apply as for a folder without album tags: every file must be one track of the release, the album must be complete with nothing extra, and your tags always win
- The `album` tag and an `album artist` tag stay as you wrote them, and so does the album artist in an `album.nfo` file in the album folder
- An album whose files all have a title, an artist and a track number is not looked up, unless its tracks are by different artists and no file has an `album artist` tag. An `artist` tag that names several artists in one text, such as `Brian Eno & David Byrne`, is not a missing tag
- An album that became a Various Artists album because its files have no `album artist` tag is looked up at the next sync. An album that only misses titles, artists or track numbers is looked up when one of its files changes, or when you use **Read all files again**
- An album needs at least two music files. An album in the main folder of your music, in a disc folder outside an album folder, or in a folder with a CUE sheet is not looked up

</details>

A file that has no `title` tag and that MA found no artist for can still get its name from its sound. With [AcoustID Lookup](/audio-analysis/acoustid/) enabled, MA takes the title and artists of the recording that AcoustID recognises in the file. A file such as `track07.mp3` in a folder of loose tracks then shows up under its real name.

<details>
<summary>How MA names a file by its sound</summary>

- AcoustID Lookup has to be enabled. It listens to your files in the nightly analysis, files without an artist first, and whenever you play one. The track gets its name at the next sync after that
- MA only takes a name that AcoustID leaves no doubt about. A recording counts when it is about as long as your file and at least two submissions to AcoustID link it to this sound. All recordings that count must have the same title and the same artists, otherwise the file stays as it is
- Your tags always win. A `title` tag stays as you wrote it, and a file only gets artists this way when it has none from a tag, its filename or its album
- A version in the filename, such as `(Live)`, stays with the title
- A file that has a `title` tag but no artist gets the artists of the recording, when AcoustID finds a recording with that title for its sound
- A file gets a title and artists this way, never an album
- To correct a name that is wrong, give the file a `title` and an `artist` tag

</details>

---

## CUE Sheet Support

When the filesystem provider encounters a `.cue` file, each track described by the sheet becomes its own library track. The referenced audio file itself is not imported as a separate track.

Information for each track is built from two sources: the CUE Sheet and the tags in the referenced audio file. Where both describe the same album-level field, the CUE Sheet wins.

A standard CUE sheet produced by a mainstream ripping tool (EAC, CUETools, foobar2000, XLD) will just work, and the section below shows the minimum MA needs. To get the best experience, provide the additional fields in the [full field reference](#full-field-reference). They give MA the same rich metadata that the [strongly recommended tags](#tags-used-by-ma) provide for regular audio files.

### Minimum viable CUE sheet

Assuming the audio file has proper `album`/`albumartist` tags of its own:

```
FILE "album.flac" WAVE
  TRACK 01 AUDIO
    TITLE "First Song"
    INDEX 01 00:00:00
  TRACK 02 AUDIO
    TITLE "Second Song"
    INDEX 01 03:45:00
```

Each track requires:

- `TRACK NN AUDIO`
- `TITLE "..."` - tracks without a title are skipped with a warning
- `INDEX 01 MM:SS:FF`

The sheet requires:

- `FILE` - can be omitted if the CUE Sheet shares the audio file's stem (e.g. `album.cue` alongside `album.flac`).

Only CUE Sheets that describe a single audio file are supported. A CUE Sheet with more than one `FILE` line (for example one left behind by a rip to one file per track) is ignored, and its audio files are imported as regular tracks using their own tags.

Everything else (album title, artist, year, genre, cover art, MBIDs) is inherited from the audio file's own tags.

If the audio file also has no album/artist tags, the minimum grows to:

```
PERFORMER "The Band"
TITLE "Album Name"
FILE "album.flac" WAVE
  TRACK 01 AUDIO
    TITLE "First Song"
    INDEX 01 00:00:00
  TRACK 02 AUDIO
    TITLE "Second Song"
    INDEX 01 03:45:00
```

Without either a CUE `TITLE` or an audio-file album tag, tracks are still imported but without an album attachment - a warning is logged.

### Full field reference

<details>
<summary>Every directive Music Assistant parses, and how metadata is combined</summary>

The original Cue Sheet specification only had [13 directives](https://web.archive.org/web/20160201021136/http://digitalx.org/cue-sheet/syntax/). These are not sufficient for Music Assistant to work optimally, so additional support has been added through various REM fields to allow the provision of the equivalent [tags listed above](#tags-used-by-ma). This metadata can be provided through any combination of tags in the file and fields in the Cue Sheet as described below. Because mainstream CUE Sheet authoring tools do not emit these REM fields (they follow the original 13-directive spec), users who want the full metadata available to Music Assistant will need to add them manually to the CUE Sheet - or, for album-level metadata, tag the audio file itself. The naming follows [Picard's variable conventions](https://picard-docs.musicbrainz.org/en/latest/_static/MusicBrainz_Picard_Tag_Map.html), so anyone already tagging their library with Picard will find the fields familiar.

**Multi-value strategy**

Multi-value fields follow the Vorbis convention: repeat the line rather than delimiter-joining. This keeps names like `AC/DC` or `Wait, Wait... Don't Tell Me!` intact. Multi-value capable directives are indicated in the table below.

Where both artists and a companion field (sort names, MB artist IDs) are multi-value, Music Assistant aligns them by index - the Nth `REM ARTISTSORT` goes with the Nth `PERFORMER`.

**Fields read from the CUE sheet (album level)**

Written at the top of the file, before any `TRACK`. The **Standard** column indicates whether the directive is commonly emitted by mainstream ripping/authoring tools (EAC, CUETools, foobar2000, XLD), not necessarily part of the original 13-directive CDRWIN spec. Fields marked **No** are Music Assistant extensions - other players may ignore them.

Standard directives FLAGS, PREGAP, POSTGAP, SONGWRITER, and CDTEXTFILE are accepted but ignored.

| Directive | Standard | Multi? | Feeds |
|-----------|:---:|:---:|-------|
| `FILE "..." WAVE\|MP3\|...` | Yes | no | Path to the referenced audio file |
| `TITLE "..."` | Yes | no | Album title (overrides audio album) |
| `PERFORMER "..."` | Yes | yes | Album artists (overrides audio albumartist(s)) |
| `CATALOG <upc>` | Yes | no | Disc UPC/EAN - album barcode |
| `REM DATE YYYY` | Yes | no | Album year |
| `REM GENRE "..."` / `GENRE "..."` | Yes | yes | Album genres |
| `REM ALBUMSORT "..."` | No | no | Album sort name |
| `REM ALBUMARTISTSORT "..."` | No | yes | Album artist sort names (aligned with `PERFORMER`) |
| `REM MUSICBRAINZ_ALBUMARTISTID ...` | No | yes | Album artist MBIDs (aligned with `PERFORMER`) |
| `REM MUSICBRAINZ_ALBUMID <uuid>` | No | no | Album MBID also known as the RELEASE ID |
| `REM MUSICBRAINZ_RELEASEGROUPID <uuid>` | No | no | Release group MBID |
| `REM RELEASETYPE ...` | No | yes | Album type (e.g. `album`, `compilation`, `live`) |

**Fields read from the CUE sheet (track level)**

Written inside each `TRACK NN AUDIO` block:

| Directive | Standard | Multi? | Feeds |
|-----------|:---:|:---:|-------|
| `TRACK NN AUDIO` | Yes | no | Track number |
| `INDEX 01 MM:SS:FF` | Yes | no | Track start position (`INDEX 00` pregap is ignored) |
| `TITLE "..."` | Yes | no | Track name |
| `PERFORMER "..."` | Yes | yes | Track artists (falls back to sheet-level `PERFORMER`) |
| `ISRC ...` | Yes | yes | Track ISRCs |
| `REM GENRE "..."` / `GENRE "..."` | Yes | yes | Per-track genres (overrides album genre for this track) |
| `REM TITLESORT "..."` | No | no | Track sort name |
| `REM ARTISTSORT "..."` | No | yes | Track artist sort names (aligned by index with `PERFORMER`) |
| `REM MUSICBRAINZ_ARTISTID ...` | No | yes | Track artist MBIDs (aligned by index with `PERFORMER`) |
| `REM MUSICBRAINZ_RECORDINGID <uuid>` | No | no | Unique identifier for the original recording of the track |
| `REM MUSICBRAINZ_TRACKID <uuid>` | No | no | Unique identifier for the track on this release |
| `REM COPYRIGHT "..."` | No | no | Track copyright metadata |
| `REM GROUPING "..."` | No | no | Track grouping metadata |
| `REM COMMENT "..."` | No | no | Track description metadata |
| `REM ITUNESADVISORY 0\|1` | No | no | Explicit flag |

Track duration is computed from the next track's `INDEX 01` minus this track's `INDEX 01`. For the final track, it is computed from the audio file's total duration.

**Fields read from the audio file**

Tags on the referenced audio file supply everything that applies to the album as a whole, plus the technical format used for playback:

- **Format** (shared by every CUE track) - sample rate, bit depth, channels, bit rate, container/codec, embedded cover art, disc number, disc subtitle.
- **Album metadata** (used unless overridden by the CUE sheet) - album, albumsort, albumartist/albumartists, albumartistsort, musicbrainzalbumartistid, album_type, date/year, genre, barcode, musicbrainzalbumid, musicbrainzreleasegroupid.
- **Loudness normalisation** - run a ReplayGain scanner against the audio file (e.g. `metaflac --add-replay-gain album.flac` or `rsgain easy album.flac`). Music Assistant reads `REPLAYGAIN_ALBUM_GAIN` from the audio file tags automatically; for a single-file CUE rip, file gain *is* album gain.

Track-specific audio tags (title, artists, lyrics, per-track loudness, etc.) are not applied per CUE track - a single-file rip only carries one copy of those, so Music Assistant relies on the CUE sheet for anything that varies between tracks.

Track artists (PERFORMER) fall back to sheet-level PERFORMER rather than audio tags. If there are no PERFORMER directives found then [unknown] will be applied.

**Reference CUE sheet**

Every directive Music Assistant currently parses:

```
PERFORMER "Pink Floyd"
TITLE "The Dark Side of the Moon"
CATALOG 5099902987620
FILE "pink_floyd_dsotm.flac" WAVE
REM GENRE "Progressive Rock"
GENRE "Art Rock"
REM DATE 1973
REM RELEASETYPE album
REM ALBUMSORT "Dark Side of the Moon, The"
REM MUSICBRAINZ_ALBUMID a1b2c3d4-e5f6-7890-abcd-ef1234567890
REM MUSICBRAINZ_RELEASEGROUPID rg000000-0000-0000-0000-000000000000
REM ALBUMARTISTSORT "Pink Floyd"
REM MUSICBRAINZ_ALBUMARTISTID aa000000-0000-0000-0000-000000000000
  TRACK 01 AUDIO
    TITLE "Speak to Me"
    REM TITLESORT "Speak to Me"
    PERFORMER "Pink Floyd"
    REM ARTISTSORT "Pink Floyd"
    REM MUSICBRAINZ_ARTISTID aa000000-0000-0000-0000-000000000000
    ISRC GBCEN0500001
    REM MUSICBRAINZ_TRACKID 11111111-1111-1111-1111-111111111111
    REM COPYRIGHT "(P) 1973 Pink Floyd Music Ltd"
    REM GROUPING "Part I"
    REM COMMENT "Opening collage"
    REM ITUNESADVISORY 0
    INDEX 01 00:00:00
  TRACK 02 AUDIO
    TITLE "Breathe (In the Air)"
    PERFORMER "Pink Floyd"
    PERFORMER "Clare Torry"
    REM ARTISTSORT "Pink Floyd"
    REM ARTISTSORT "Torry, Clare"
    REM MUSICBRAINZ_ARTISTID aa000000-0000-0000-0000-000000000000
    REM MUSICBRAINZ_ARTISTID ab000000-0000-0000-0000-000000000000
    REM MUSICBRAINZ_RECORDINGID ef000000-0110-0000-0000-000222000000
    REM GENRE "Ambient Rock"
    ISRC GBCEN0500002
    INDEX 01 01:05:50
  TRACK 03 AUDIO
    TITLE "On the Run"
    PERFORMER "Pink Floyd"
    ISRC GBCEN0500003
    GENRE "Ambient Rock"
    INDEX 01 03:52:15
```

</details>

---

