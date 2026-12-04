---
title: "Pandora"
---


# Pandora <img src="/assets/icons/pandora.png" alt="Preview image" style="width: 70px; float: right;" loading="lazy" />

Music Assistant has support for personal radio stations from [Pandora](https://www.pandora.com/). This component is contributed and maintained by [Gavin](https://github.com/ozgav)

Pandora provides personalized radio stations that play an endless stream of songs based on the user's musical preferences.

Pandora is officially available in the United States only. This source brings the stations from your account into Music Assistant. An account with on-demand playback (Pandora Premium) can also search Pandora's catalogue and play any track or album it offers on demand.

> [!NOTE]
> Both the free and paid subscription options are supported

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media | No |
| Media Types Supported | Radio, and Albums and Tracks with on-demand playback |
| [Recommendations](/ui/#view---discover) Supported | No |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                      | 
| Maximum Stream Quality | MP3 192kbps (stations), AAC 192kbps (on demand) |
| Login Method | Password |

## Configuration:
- In the configuration, enter the user name and password
- Optionally select your music quality preference if you have a paid account
- Click the save button.

## Settings
- <b>Username and Password.</b> Account credentials for your Pandora account
- <b>Audio quality.</b> Select preference between standard (AAC 64kbps) and high quality (MP3 192kbps) audio. A paid account is required for high quality audio, free accounts will use standard quality audio despite this setting. The setting applies to stations, Pandora picks the quality of on-demand tracks
- <b>Take Over Stream.</b> Request that Pandora disconnect any other devices that are streaming and instead allow streaming via MA (See [Notes](#known-issues--notes) for more information)
- [Standard sync options](../#library-import-control) are available

## Known Issues / Notes

- Search finds stations in your own account by name, but cannot find new stations or create them. With on-demand playback it also finds tracks and albums in Pandora's catalogue
- Without on-demand playback this source is limited to radio stations
- Albums and tracks can be added to the library, but the albums and tracks collected in your Pandora account are not synced
- Tracks that Pandora does not offer on demand are left out of search results and albums
- Pandora does not tell Music Assistant which disc a track is on, so albums with more than one disc are listed by track number
- A like or dislike is only sent to Pandora for a track of a station that played recently
- Users must continue to create stations on the official Pandora app/website, and those stations will then automatically appear in MA after a sync
- Each track shows its title, artist, album and album art, although occasionally the album art is missing 
- Pandora only supports streaming to one device at a time per account. Starting a station in Music Assistant takes the stream over from another device, and so does playing an on-demand track, including each next track of a queue. Once a station plays, Music Assistant does not take the stream back by itself when another device takes it. A button in the provider configuration can be used to issue a takeover request if needed.
