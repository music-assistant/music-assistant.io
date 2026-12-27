---
title: ListenBrainz Metadata Provider
description: Features and Notes for the ListenBrainz Metadata Provider
---

# ListenBrainz <img src="/assets/icons/listenbrainz-icon.png" alt="ListenBrainz logo" style="width: 70px; float: right;"  loading="lazy" />

<a href="https://listenbrainz.org" target="_blank" rel="noopener noreferrer">ListenBrainz</a> is a free and open service that keeps track of what people all over the world listen to. Music Assistant can use those counts to show which tracks of an artist are played the most.

## Features

- Fills the **Top Tracks** of an artist in your library when none of your music services has a ranking for that artist, for example when the artist is only in your local files
- Tracks you already have are shown as your own copy. Other tracks are listed too if you have a music service that Music Assistant can look them up on. The lookup happens when you play or open the track

## Configuration

ListenBrainz requires a personal token, so you need a free ListenBrainz account.

1. Sign in on <a href="https://listenbrainz.org" target="_blank" rel="noopener noreferrer">listenbrainz.org</a> and copy your user token from <a href="https://listenbrainz.org/settings/" target="_blank" rel="noopener noreferrer">your settings</a>
2. In Music Assistant, add **ListenBrainz** from the [Marketplace](/settings/marketplace/)
3. Paste the token in **User token**

## Known Issues / Notes

- Music Assistant can only get a ranking for an artist that has a MusicBrainz ID, which it normally finds by itself
- ListenBrainz has no ranking for artists that few people listen to
- If [LastFM Recommendations](/metadata-providers/lastfm-recommendations/) is added as well, the longer of the two rankings is shown
- To send what you play to your ListenBrainz account, add the [Listenbrainz Scrobbler](/plugins/listenbrainz_scrobble/). It needs the same token
