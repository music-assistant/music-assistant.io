---
title: "Local Audio"
description: The Local Audio app plays to the soundcard, USB DAC or built-in audio output of the machine it runs on
---

# Local Audio <img src="/assets/icons/loudness-analysis-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

The **Local Audio** app plays to soundcards, USB DACs and built-in audio outputs of the machine it runs on. It runs alongside Music Assistant rather than inside it.

The app appears in Music Assistant as a [Sendspin](/player-support/sendspin/) player, found over mDNS on its own. There is no provider to add in Music Assistant. If the player needs pairing before it plays, pair it as described under [Setting Up a Device](/player-support/sendspin/#setting-up-a-device). The pairing code is in the app's log.

> [!NOTE]
> The app is experimental. It works, but it has not been through wide testing on real hardware.

## Installation

- **On Home Assistant**, install **Local Audio** from the Music Assistant app repository, the same one Music Assistant itself comes from. Choose the output it plays through in the app's own **Audio** panel; nothing in its configuration picks an output.
- **On any other Linux machine**, run the container with Docker Compose, using the `docker-compose.yml` attached to the <a href="https://github.com/music-assistant/local-audio-addon/releases/latest" target="_blank" rel="noopener noreferrer">latest release</a>. Both it and the app are built from <a href="https://github.com/music-assistant/local-audio-addon" target="_blank" rel="noopener noreferrer">music-assistant/local-audio-addon</a>, whose README covers pairing, the environment variables and how to name an ALSA output.

## Audio Input

The app can also send audio from the machine it runs on to Music Assistant, such as a record player on a line-in, a microphone or a USB audio interface. The input then appears under **Live sources** in Music Assistant, like the input of any other [Sendspin device](/player-support/sendspin/#audio-inputs), and can play on any player, stereo pair or group. Nothing is captured until you play it.

Input is off by default. On Home Assistant, set **Audio input** in the app's configuration to one of these options.

- **audio_panel** uses the input chosen in the app's own **Audio** panel. Restart the app after changing it
- **named_source** captures the PulseAudio source or sink named in **Input source name**, for an input the Audio panel does not offer. If the name is not found, the app's log lists the names it can use
- **test_tone** sends a 440 Hz tone, to check that the input reaches Music Assistant before any hardware is involved

Some sound cards offer no input until something is plugged into them. **Input card profile** switches such a card to a profile with an input when the app starts. It changes the card for every app on the machine.

A Bluetooth audio receiver that connects over USB and shows up as a USB sound card works like any other input. Your phone pairs with the receiver, not with Music Assistant, and the receiver's input is then chosen in the Audio panel. To play from a phone with a plain USB Bluetooth adapter instead, see [I Want To Stream To](/faq/stream-to/#music-assistant).

With Docker Compose, set `SENDSPIN_INPUT` instead, as described in the <a href="https://github.com/music-assistant/local-audio-addon#streaming-an-input" target="_blank" rel="noopener noreferrer">repository README</a>.

## The Retired Local Audio Out Provider

The app replaces the **Local Audio Out** player provider that used to be built into Music Assistant. That provider can no longer be added. Where one is already configured it fails to load, and its documentation link leads here. The only thing left to do with it is press **Remove** in its settings.
