---
title: "Jellyfin"
description: Documentation for using the Jellyfin music source
---

# Jellyfin <img src="/assets/icons/jellyfin-logo.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for Jellyfin servers. This component was contributed by <a href="https://github.com/lokiberra" target="_blank" rel="noopener noreferrer">lokiberra</a>.

Jellyfin is a free, open source media server you run on your own hardware. It catalogues the music, films and other media you already have and streams them to apps on your devices, with nothing held on someone else's servers.

This source connects Music Assistant to the music libraries on your Jellyfin server, so what you have organised there becomes part of your Music Assistant library.

> [!CAUTION]
> Please be advised that this source currently has no dedicated developer. Issues may take longer to resolve as this will be maintained on a best effort basis. Consider sharing your music directly with MA instead. Want to look after it? See <a href="https://contributors.music-assistant.io/start/how-the-project-is-organized/#become-a-maintainer" target="_blank" rel="noopener noreferrer">Become a maintainer</a>.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media | Yes |
| Media Types Supported | Artists, Albums, Tracks, Playlists |
| [Recommendations](/ui/#view---discover) Supported | No |
| Lyrics Supported | Yes |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            Yes                     |
| Maximum Stream Quality | FLAC 192kHz 24 bit |
| Login Method | Password or Quick Connect |

### Other

- Search from 'Music' libraries on the Jellyfin server

## Configuration:

You will need to provide the following to Music Assistant:

- <b>Server.</b> For example, https://music.domain.tld/ or http://192.168.1.4:8096/ (for a local server)
- <b>Authentication.</b> Choose either username and password or Jellyfin Quick Connect to authenticate Music Assistant with your Jellyfin account.
- If using username and password, provide the username and password for the account Music Assistant should use to access the server.
- If using Quick Connect, authenticate using Jellyfin Quick Connect.

> [!NOTE]
> It is recommended that IP address is used instead of the domain name to avoid problems if IPv6 name resolution fails

### Settings

- <b>Advanced - Verify SSL.</b> Enable to verify the certificate of SSL/TLS connections. This is on by default

## Playlists

You can add tracks to an existing Jellyfin playlist from **Add to playlist**, and remove or reorder tracks from its playlist view. Changes are saved to Jellyfin, so other Jellyfin clients see the same playlist after refreshing.

Only playlists that the connected Jellyfin account owns or has permission to edit are editable. Other playlists remain available for listening. If the server cannot provide the account's edit permissions, Music Assistant keeps the playlist read-only. Edit permissions are cached for five minutes; Jellyfin still checks permissions on every change.

Reordering needs Jellyfin 10.11 or newer.

Jellyfin cannot tell two copies of the same track in a playlist apart. When a playlist holds a track more than once, Music Assistant can only remove all copies of it together, and cannot move a later copy or place a track right after one.

Creating Jellyfin playlists in Music Assistant is not supported yet. Create a playlist in Jellyfin or another compatible client first.

## Favorites

Marking a track as a Favorite in Music Assistant also marks it as a Favorite in the Jellyfin account connected to this source. Removing the Favorite removes it from that account too, so reopening a Jellyfin playlist keeps the updated status.

Only track Favorite changes are written back to Jellyfin. Album and artist Favorite changes are not supported.

## Not Yet Supported:
- Album types metadata

## Known Issues / Notes
- If something is not working, check first that the account you gave Music Assistant can reach your music through Jellyfin's own web interface. Problems there will show up here too
