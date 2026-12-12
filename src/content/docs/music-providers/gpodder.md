---
title: "gPodder"
description: "Sync podcast subscriptions and listening progress between Music Assistant and other podcast apps, such as AntennaPod, using a gPodder compatible server."
---

# gPodder <img src="/assets/icons/gpodder-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for <a href="https://gpodder.github.io" target="_blank" rel="noopener noreferrer">gPodder</a>. Contributed and maintained by <a href="https://github.com/fmunkes" target="_blank" rel="noopener noreferrer">Fabian Munkes</a>

gPodder is a synchronisation service for podcast apps rather than a place to discover podcasts. It keeps a
shared record of the podcasts you subscribe to and how far through each episode you are, so that several apps
can stay in sync with one another.

This provider connects Music Assistant to that shared record. Your existing subscriptions turn up as podcasts
you can play, and your listening progress is written back as you go, so an episode started elsewhere can be
finished on a speaker, or the other way round.

Music Assistant does not host the shared record itself. You run a gPodder compatible server and point this
provider at it, as described under [Configuration](#configuration).

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media  | No |
| Media Types Supported | Podcasts |
| [Recommendations](/ui/#view---discover) Supported | Yes |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                      | 
| Maximum Stream Quality | Lossy variable bitrate |
| Login Method | Password or Nextcloud Login |

### Other
- Progress reporting and acquiring
- Populates libraries with podcasts
- Updates playlog on regular provider syncs
- Transcripts are shown for episodes where the podcast publisher provides one
- Adds a Newest Podcast Episodes row to the Discover view, showing the 20 most recent episodes across all your subscriptions. It is as current as the last provider sync

## Configuration
### gpodder.net compatible webservice
A <a href="https://github.com/gpodder/mygpo" target="_blank" rel="noopener noreferrer">mygpo</a> compatible web service is supported, and this provider is tested against
<a href="https://github.com/kd2org/opodsync" target="_blank" rel="noopener noreferrer">opodsync</a>
To setup this functionality you need:

- <b>gPodder Service URL.</b> For example, `http://192.168.1.20:14000` or `https://sync.yourdomain.com`
- <b>Username.</b>
- <b>Password.</b>
- <b>Device ID.</b>

> [!NOTE]
> The Device ID can be anything you like, as long as it is plain letters and numbers. What matters is that every app you want kept in sync uses exactly the same one.

> [!NOTE]
> `gpodder.net` is deliberately _not_ supported. This source checks in with the server often, and the service hosted there is known to be either slow or completely unresponsive, which would hold Music Assistant up. Run one of the alternatives yourself instead.

### nextcloud-gpodder
The provider supports <a href="https://apps.nextcloud.com/apps/gpoddersync" target="_blank" rel="noopener noreferrer">nextcloud-gpodder/gpoddersync</a>.

To setup this functionality, you need the `Nextcloud URL`, and then click the AUTHENTICATE WITH NEXTCLOUD button to start the authentication flow. Click save when finished

### Multi-user environment

gPodder keeps listening progress separately for each account, so each Music Assistant user needs a source of their own, signed in to their own gPodder account. A user can add one themselves, or an administrator can add it for them and set them as the owner. See [audiobook and podcast progress](/settings/user-management/#audiobook-and-podcast-progress).

### Settings

- <b>Maximum number of episodes.</b> Maximum number of episodes to sync per feed. Use 0 for unlimited
- <b>Advanced - Verify SSL.</b> Enable to verify the certificate of SSL/TLS connections. This is on by default

## Known Issues / Notes

- Nil

## Syncing with other podcast apps

Music Assistant does not talk to other podcast apps directly. Every app reads from and writes to the same
gPodder compatible server, and picks up whatever the others have left there, so anything that supports
gPodder sync can share a set of subscriptions and a listening position with Music Assistant.

What travels in each direction:

|           |                     |
|:-----------------------|:---------------------:|
| Subscriptions | To Music Assistant only |
| Playback progress and resume position | Both ways |
| Mark as unplayed | Both ways |
| Episode deleted in another app | To Music Assistant only |

> [!IMPORTANT]
> Subscriptions are only read from the server. Adding or removing a podcast inside Music Assistant is not
> sent back, so subscribe and unsubscribe from another app or on the server itself.

Podcast audio does not pass through the sync server. Music Assistant reads the podcast's RSS feed and streams
the episode from the feed's own address, so the server only ever holds feed addresses and listening progress.

If you connect through a [gPodder or opodsync server](#gpoddernet-compatible-webservice), pick one Device ID
and enter that same value in every app, Music Assistant included. It does not matter what you choose, only
that it is identical everywhere.

A mismatch is the usual reason syncing appears to do nothing: your podcasts still arrive, but episodes never
resume where another app left off, because each app can only see the progress it recorded itself. If that is
what you are seeing, compare the Device ID in each app before looking any further.

Connecting through [Nextcloud](#nextcloud-gpodder) has no Device ID, so there is nothing to set.

Apps that support gPodder sync include:

- <a href="https://antennapod.org" target="_blank" rel="noopener noreferrer">AntennaPod</a> (Android)
- <a href="https://gpodder.github.io" target="_blank" rel="noopener noreferrer">gPodder</a> (desktop)
- <a href="https://apps.kde.org/kasts/" target="_blank" rel="noopener noreferrer">Kasts</a> (Linux, Android and Windows)
- <a href="https://github.com/madeofpendletonwool/PinePods" target="_blank" rel="noopener noreferrer">PinePods</a> (self-hosted)
