---
title: "Rainy Mood"
---


# Rainy Mood <img src="/assets/icons/rainy-mood-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for Rainy Mood. This component is contributed and maintained by <a href="https://github.com/jlpouffier" target="_blank" rel="noopener noreferrer">jlpouffier</a>.

This source offers the rain ambience from <a href="https://rainymood.com" target="_blank" rel="noopener noreferrer">rainymood.com</a> as a sound effect. It can be played directly like any other item, or used as the source for the queue [audio overlay](#using-rainy-mood-as-audio-overlay) feature to mix the sound of rain underneath the music.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media | No |
| Media Types Supported | Sound Effects |
| [Recommendations](/ui/#view---discover) Supported | No |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                      |
| Maximum Stream Quality | MP3 128kbps |
| Login Method | None |

### Included sounds

| Sound | Description |
|:------|:------------|
| Rain | Looping rain ambience from rainymood.com |

### Other

- The sound is streamed from rainymood.com, it is not generated or stored locally
- Can be used as the audio overlay source for a queue, mixing the sound of rain underneath the music

## Configuration:
- Go to **Settings → Music → Add a music source** and select `Rainy Mood`
- There is nothing to configure, no account is needed

## Usage

The rain sound is not added to the library and does not show up in search. It can be found by browsing:

1. Go to **Browse** in the main menu
2. Open **Rainy Mood**

From there it can be played directly on any player, just like a track.

### Using Rainy Mood as audio overlay

The audio overlay mixes a looping sound effect into the audio of a queue while the music keeps playing. It is enabled by an option in the settings of the Now Playing view. Pick the Rainy Mood rain sound as the overlay source for a queue and set the overlay volume (relative to the music) to taste. Changes take effect immediately. When the queue is playing, playback restarts from the current position so the change is heard right away instead of after the player's buffer has drained.

Note that the overlay needs **Continuous stream** as the [Playback method](/settings/individual-player/#playback-method) of the player, because the overlay has to keep playing across track boundaries.

<img src="/assets/screenshots/audio-overlay.png" alt="Preview image" loading="lazy" />

## Known Issues / Notes

- Support for Rainy Mood is still experimental, please <a href="https://contributors.music-assistant.io/without-code/report-a-bug/" target="_blank" rel="noopener noreferrer">report</a> if you experience any issues or unexpected behaviour
- An internet connection to rainymood.com is required, the sound is not available offline
- The rain sound cannot be favorited or added to a playlist
- The audio overlay only works on a player set to a continuous stream, so the player's own app or screen may not show which song is playing
- If the overlay source cannot be resolved or its stream fails, playback continues without the overlay rather than stopping the music
- For locally generated noise and ocean wave loops, see [Ambient Sounds](/music-providers/ambient-sounds/)
