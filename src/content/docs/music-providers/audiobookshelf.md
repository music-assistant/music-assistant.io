---
title: "Audiobookshelf"
---

# audiobookshelf <img src="/assets/icons/audiobookshelf-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for <a href="https://www.audiobookshelf.org/" target="_blank" rel="noopener noreferrer">audiobookshelf</a>.

Audiobookshelf is a free, self-hosted server for your own audiobooks and podcasts. You run it on your own hardware, it organises the files and remembers where you are in each one, and its apps let you listen from anywhere.

This source points Music Assistant at that server so the same collection is available to play. Progress travels in both directions, which means a book started in the Audiobookshelf app can be picked up again in Music Assistant, or the other way round.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media   | Yes |
| Media Types Supported | Audiobooks, Podcasts, Playlists |
| [Recommendations](/ui/#view---discover) Supported | Yes |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                      | 
| Maximum Stream Quality | 192kHz 24 bit |
| Login Method | Password or API key |

### Other

- Populates Audiobooks from all libraries accessible by the supplied user
- Populates Podcasts from all libraries accessible by the supplied user
- Populates Playlists from all libraries accessible by the supplied user
- Has support for dedicated author and narrator tabs in the audiobooks view
- Syncs audiobooks series enabling "collapse collections" in the audiobooks view. Note that the provider *does not sync* native audiobookshelf collections, only book series. These are then mapped to Music Assistant's collections.
- Browse Feature has the following structure:

```
        Library_Name_A (Audiobooks)
            Authors
                Author_1
                    Series_1
                    Audiobook_1
                    Audiobook_2
                Author_2
                    Audiobook_3
            Narrators
                Narrator_1
                    Audiobook_1
                    Audiobook_2
            Series
                Series_1
                    Audiobook_1
                    Audiobook_2
                Series_2
                    Audiobook_3
                    Audiobook_4
            Collections
                Collection_1
                    Audiobook_1
                    Audiobook_2
                Collection_2
                    Audiobook_3
                    Audiobook_4
            Playlists
                Playlist_1
                Playlist_2
            Audiobooks
                Audiobook_1
                Audiobook_2
        Library_Name_B (Podcasts)
            Playlists
                Playlist_1
                Playlist_2
            Podcasts
                Podcast_1
                Podcast_2
```

- The Audiobook search function supports searching for Authors and Narrators
- Progress is synced both ways and obtained just ahead of playing
- Changes you make in Audiobookshelf show up in Music Assistant straight away, including anything you add or delete. If Music Assistant was switched off at the time, run a sync to pick those changes up
- Single and multi-file audiobooks are supported
- Supports recommendations on the [Discover view](/ui/#view---discover)
- Playlists can only be created and edited if Audiobookshelf has just one audiobook library and one podcast library. With more than one, Music Assistant has no way of knowing which library a new playlist belongs in

## Configuration

The setup first asks how you want to sign in: with a <b>username and password</b>, or with an <b>API key</b>. Choose the API key when <a href="https://www.audiobookshelf.org/guides/oidc_authentication/" target="_blank" rel="noopener noreferrer">OIDC</a> is configured. After that it asks for:

- <b>Server.</b> The address of your Audiobookshelf server, for example `https://abs.domain.tld/`, or `http://192.168.1.4:13378/` for a local server
- <b>Username</b> and <b>Password.</b> The account of an Audiobookshelf user, or
- <b>API key.</b> On Audiobookshelf 2.26 or newer, create one by following the <a href="https://www.audiobookshelf.org/guides/api-keys/" target="_blank" rel="noopener noreferrer">Audiobookshelf guide</a>. On older versions, an admin can get a token for any user from the Audiobookshelf settings under Users, which goes in the same field

> [!NOTE]
> The user must be of type user, admin or root. Guest users are neither tested nor supported

> [!NOTE]
> Do not use one of the older tokens if you are on 2.26 or newer. They still work for now, but Audiobookshelf will drop them eventually and this source will stop working when it does.

### Multi-user environment

Audiobookshelf keeps listening progress separately for each of its own users, so each Music Assistant user needs a source of their own, signed in to their own Audiobookshelf account. A user can add one themselves, or an administrator can add it for them and set them as the owner. See [audiobook and podcast progress](/settings/user-management/#audiobook-and-podcast-progress).

### Advanced Settings

- <b>Verify SSL.</b> Enable to verify the certificate of SSL/TLS connections. This is on by default
- <b>Hide empty podcasts.</b> Podcasts with no episodes yet downloaded may be skipped when syncing
- <b>Nest series.</b> Shows a series inside a larger one, when the larger one has all of its audiobooks. For example, Mistborn is shown inside Cosmere. This is off by default and takes effect with the next sync
    - These series are no longer merged with the same series from other music sources
    - If you added several accounts of the same server, set this the same for all of them
    - Automations that play one of these series need to be updated after you change this setting

## Known Issues / Notes

- For audiobooks made up of several files, Music Assistant shows the format as PCM rather than the format the files are actually in. The audio itself is unaffected
- Tested currently against ABS >= 2.19.0
- In the first instance of any problems ensure the server is running the <a href="https://github.com/advplyr/audiobookshelf/releases" target="_blank" rel="noopener noreferrer">latest version of the audiobookshelf software</a>
- Podcast transcripts are not available

## Not Yet Supported

- Editing from within Music Assistant works for playlists only, and only under the restriction described above
- Adding or removing a whole library in Audiobookshelf does not show up on its own. Run a sync afterwards and it will appear. Changes to the contents of a library you already have are picked up straight away
