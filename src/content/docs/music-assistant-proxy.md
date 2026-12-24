---
title: Music Assistant Proxy
description: Why Music Assistant looks up public music information through a shared cache run by the Open Home Foundation, what goes through it, and what it knows about your server
---

# Music Assistant Proxy

Every Music Assistant server asks the same online services for the same public information: the artwork of an album, the lyrics of a song, the details of a radio station. With many servers each asking on their own, those services limit Music Assistant, and Music Assistant has to slow itself down to stay under those limits. So Music Assistant asks for this information through the Music Assistant proxy, a shared cache at `proxy.music-assistant.io`, run by the Open Home Foundation. A question that thousands of servers ask goes to the service once, and the cache answers it for everyone after that.

## Why it exists

- **Fewer requests to the services.** The proxy asks a service once, then gives every server that same answer until the metadata is due for a refresh. The services see far fewer requests, so they limit Music Assistant less often.
- **Better protected keys.** Some services only answer apps that identify themselves with a key. A key that is included in an app can be copied by anyone who installs it, and if the service then limits or blocks that key, every user is affected at once. The keys the proxy uses are never included in Music Assistant; they stay on the proxy.

## What goes through it

Lookups of public music information go through the proxy: artwork, lyrics, radio station details, and the public artist, album and track information of streaming services such as Spotify and Apple Music.

Your login details for a music service, and any personal API keys, are never sent to the proxy. The following also stay between your server and the service:

- your own library, favorites and playlists
- the audio itself

## When the proxy cannot answer

When the proxy is down, too slow or does not handle a request, Music Assistant asks the service directly, as it would without the proxy. Nothing needs to be set up.

There is a limit on how many requests the proxy will send to the services for each server, so that one busy server cannot use up the capacity everyone shares. Answers that come from the proxy's cache do not count towards this limit. If your server reaches its limit, what happens next depends on the service:

- **Services that use Music Assistant's shared access,** such as fanart.tv or Spotify: new lookups have to wait until the limit resets.
- **Services that need no key,** such as LRCLIB or RadioBrowser: Music Assistant asks the service directly. Background lookups wait.

Music Assistant's log calls it the provider proxy.

## What the proxy knows about your server

Your server signs in to the proxy with a key it makes itself. There is no account. When the server signs up, the proxy keeps:

- the public half of that key, which tells the proxy which server it is talking to
- when the server signed up, and which version of Music Assistant it runs
- a hashed form of the internet address it signed up from

It also notes when the server last signed in.

With each lookup, the proxy sees what any server on the internet sees: the address the request comes from, and which public item is looked up, for example the lyrics of a song you are about to play. It does not receive your login, your library or the audio.

The proxy's code is open source: <a href="https://github.com/music-assistant/proxy" target="_blank" rel="noopener noreferrer">music-assistant/proxy</a> on GitHub.
