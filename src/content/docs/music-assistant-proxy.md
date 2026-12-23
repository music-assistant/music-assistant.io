---
title: Music Assistant Proxy
description: Why Music Assistant looks up public music information through a shared cache run by the Open Home Foundation, what goes through it, and what it knows about your install
---

# Music Assistant Proxy

Every Music Assistant install asks the same online services for the same public information: the artwork of an album, the lyrics of a song, the details of a radio station. With many installs each asking on their own, those services limit Music Assistant, and Music Assistant has to slow itself down to stay under those limits. So Music Assistant asks for this information through the Music Assistant proxy, a shared cache at `proxy.music-assistant.io`, run by the Open Home Foundation. A question that thousands of installs ask goes to the service once, and the cache answers it for everyone after that.

## Why it exists

- **Fewer requests to the services.** One answer from the cache serves every install until it is due for a refresh, so the services see far fewer requests and limit Music Assistant less often.
- **Keys that stay on a server.** Some services only answer an app that brings a key of its own. A key inside an app that everyone can install can be copied, and when a service limits or blocks that key, it does so for every user at once. The proxy keeps the keys it uses on its own server.

## What goes through it

Lookups of public music information go through the proxy: artwork, lyrics, radio station details, and the public artist, album and track information of streaming services such as Spotify and Apple Music.

Your login to a music service, and an API key of your own, are never sent to the proxy. These stay between your install and the service:

- your own library, favorites and playlists
- the audio itself

## When the proxy cannot answer

When the proxy is down, too slow or does not handle a request, Music Assistant asks the service directly, as it would without the proxy. Nothing needs to be set up.

Each install has a fair share of the requests the proxy sends on to the services, so one busy install cannot use up what all installs share. Answers that come from the cache do not count towards it. When an install has used up its share, lookups at services that need the proxy's key wait until the share is back, and other lookups go to the service directly.

Music Assistant's log calls it the provider proxy.

## What the proxy knows about your install

Your install signs in to the proxy with a key it makes itself. There is no account. When the install signs up, the proxy keeps:

- the public half of that key, which tells the proxy which install it is talking to
- when the install signed up, and which version of Music Assistant it runs
- a hashed form of the internet address it signed up from

It also notes when the install last signed in.

With each lookup, the proxy sees what any server on the internet sees: the address the request comes from, and which public item is looked up, for example the lyrics of a song you are about to play. It does not receive your login, your library or the audio.

The proxy's code is open source: <a href="https://github.com/music-assistant/proxy" target="_blank" rel="noopener noreferrer">music-assistant/proxy</a> on GitHub.
