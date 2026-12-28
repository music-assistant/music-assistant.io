---
title: "Qobuz"
---

# Qobuz <img src="/assets/icons/qobuz-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has full support for <a href="https://www.qobuz.com/" target="_blank" rel="noopener noreferrer">Qobuz</a>, including Qobuz's excellent HiRes catalogue!

Qobuz is a French subscription streaming service aimed at people who care about sound quality. Everything streams lossless, and it also sells albums as downloads you keep.

Sign in and your Qobuz favourites appear in Music Assistant, along with the whole catalogue to search through.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | No |
| Self-Hosted Local Media | No |
| Media Types Supported | Artists, Albums, Tracks, Playlists |
| [Recommendations](/ui/#view---discover) Supported | Yes |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            Yes                     |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                     | 
| Maximum Stream Quality | FLAC 192kHz 24 bit |
| Login Method | Password |

### Other

- Searching the Qobuz catalogue
- Items in your Qobuz Favourites will be marked as "in library" in Music Assistant, and the tracks in it show up as favorites when the account belongs to one user (it has an owner, or you are the only user)
- Marking an item as "in library" or as a favorite from the Music Assistant interface will also mark it as a favorite in Qobuz. Removing a track from your favorites, or disliking it, removes it from your Qobuz Favourites (with **Sync back library additions/removals** on, the default)
- On playback, the highest quality is preferered automatically
- Qobuz's editorial album lists appear as rows on the [Discover](/ui/#view---discover) page. New Releases and Editor's Picks are shown by default. Best Sellers, Most Streamed, Press Awards, Qobuzissime and Ideal Discography are hidden until you turn them on in edit mode. These lists are picked by Qobuz and are the same for everyone, not based on your listening
- A New From Your Artists row on the [Discover](/ui/#view---discover) page, shown by default, lists the latest releases of the artists you follow on Qobuz

## Configuration

In the configuration, you need to enter your Qobuz username and password

### Settings

Refer to the [Library Import Control](/music-providers/#library-import-control) settings.

## Known Issues / Notes

- Qobuz only fetches images for artists/albums that have been directly added to the library (eg not albums of artists) to prevent too many API calls
