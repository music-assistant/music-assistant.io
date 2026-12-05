---
title: Dejavu Fingerprint Recognizer
---

# Dejavu Fingerprint Recognizer

The **Dejavu Fingerprint Recognizer** identifies music playing through selected live inputs, such as a Sendspin line-in, and shows the recognized track on the player. It is experimental and needs access to a compatible fingerprint server.

The provider creates fingerprints locally and sends them to the server for matching. Audio is held temporarily in memory and is not sent to the server. Recognition only works for recordings already known to the server, and a match is not guaranteed.

## Configuration

1. Add the **Dejavu Fingerprint Recognizer** audio analysis provider.
2. Enter the fingerprint server URL and a recognition API key with read access. An application key is also needed if the server uses an APISIX gateway. HTTPS is required, except for a server on localhost.
3. In the provider settings, select the live inputs to recognize. Only inputs that allow audio analysis can be recognized.

The fingerprint server address and credentials must be obtained separately. Hosting by the Open Home Foundation is still under discussion; no hosted service is assumed here.

## Recognition

The provider starts with a short sample and tries longer samples if it cannot identify the music. When a track is recognized, its title, artist and album are shown when available. Duration and position may also be shown, and Music Assistant can look up artwork if metadata lookup is enabled.

After a match, the advanced **Recognition interval** setting controls how often the provider checks again. It defaults to 60 seconds and can be set between 20 and 60 seconds. Shorter intervals can detect unexpected track changes sooner but send more requests to the fingerprint server. When track timing is known, the provider also checks near the expected end.

If the server is unavailable or asks clients to wait, recognition is delayed before another attempt. Authentication failures disable recognition until the provider is reconfigured or reloaded.
