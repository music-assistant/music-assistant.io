---
title: "MPD Library"
description: Documentation for using the MPD Library music source
---

# MPD Library <img src="/assets/icons/mpd-icon.svg" alt="MPD icon" style="width: 70px; float: right;" loading="lazy" />

Music Assistant has support for the music library of a <a href="https://www.musicpd.org/" target="_blank" rel="noopener noreferrer">Music Player Daemon (MPD)</a> server.

MPD is a free, open source music player that runs as a server, often on a small always-on machine or a NAS. It keeps a database of your music files and their tags, along with your stored playlists, and is controlled from any of a large number of MPD client apps.

This source puts the artists, albums, tracks and stored playlists of that database into Music Assistant, so you can play them on any of your Music Assistant players. Music Assistant uses the tags MPD has already read, so a large library on a network share does not have to be scanned a second time. If you want to play Music Assistant's music on an MPD device instead, that is the [MPD player provider](/player-support/music-player-daemon/).

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media | Yes |
| Media Types Supported | Artists, Albums, Tracks, Playlists |
| [Recommendations](/ui/#view---discover) Supported | No |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                      |
| Maximum Stream Quality | FLAC, Unlimited |
| Login Method | None or Password |

### Other

- Searching the MPD database and the stored playlists
- Browsing the music directory folder by folder
- Creating stored playlists, and adding, removing and reordering their tracks
- Changes to the MPD database or its playlists show up in Music Assistant by themselves

## Configuration

MPD does not hand out the audio files themselves, only their tags and pictures. Music Assistant therefore needs its own way to reach MPD's music directory, and setting up the source has two steps.

**Connect to MPD.**

- <b>MPD server.</b> The host name or IP address of the MPD server. When MPD runs on the same machine as Music Assistant, you can give the path of its unix socket instead, such as `/run/mpd/socket`
- <b>Port.</b> The port MPD listens on. Defaults to 6600, and is not used for a unix socket
- <b>Password.</b> Only needed if your MPD server asks for one

**Read the audio files.** Pick how Music Assistant gets at the music:

- <b>From a folder on this machine.</b> Use this when Music Assistant can see MPD's music directory, because it runs on the same machine or the directory is mounted where Music Assistant runs. Give the <b>Music directory</b>, the folder that holds it. The folder has to be inside a [storage location](/settings/storage/) you can use, the same as for [Local files](/music-providers/local-files/). A network share or a folder such as `/var/lib/mpd/music` has to be added as a storage location first. When you connected over MPD's unix socket, the folder is filled in for you
- <b>From a web server that serves the music directory.</b> Use this when the music is on another machine that also runs a web server, such as a NAS, with the music directory published at an address. Give the <b>Base URL</b> it is served at, such as `http://nas.local/music`

Before finishing, Music Assistant picks a song from the MPD database and checks that it can actually read it from the folder or fetch it from the web server. If that fails, the message names the song, which usually shows that the folder or address points at the wrong place.

You can add more than one MPD Library source, one for each MPD server.

## Playlists

The stored playlists of MPD appear as playlists in Music Assistant. You can create new ones, add tracks to them, and remove or reorder their tracks, and the changes are saved on the MPD server, so your other MPD clients see them too.

This needs MPD to allow it. If your MPD server does not let this connection change playlists, for example because the password you gave does not have the permissions for it, the playlists stay read-only in Music Assistant.

Removing a playlist from your Music Assistant library does not delete it on the MPD server.

A stored playlist can also hold internet radio streams. These play as they are.

## Known Issues / Notes

- MPD 0.21 or newer is needed
- Music Assistant only knows the tags MPD keeps. If MPD is set up to store only some tags (`metadata_to_use` in `mpd.conf`), the others are missing in Music Assistant too. Keep the MusicBrainz tags in particular, as they help Music Assistant match your music with other sources
- Albums are put together the way most MPD clients do it, from the album artist and the album name, not from the folder the files are in. Two different albums with the same name and album artist show up as one
- Music Assistant does not tell MPD to look for new files. Update the database from your usual MPD client; Music Assistant picks up the changes about half a minute after MPD has finished
- With the web server option, the web server has to serve the files exactly as they are laid out in MPD's music directory
