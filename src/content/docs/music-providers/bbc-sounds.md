---
title: "BBC Sounds"
---

# BBC Sounds <img src="/assets/icons/bbcsounds-logo.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for streaming from BBC Sounds. Contributed and maintained by <a href="https://github.com/kieranhogg" target="_blank" rel="noopener noreferrer">Kieran Hogg</a>

BBC Sounds is the BBC's free audio service. It carries the live BBC radio stations, programmes to catch up on after broadcast, podcasts and music mixes.

This source brings all of that into Music Assistant. It works without an account, though signing in adds your personalised content and some programmes that are only available in the UK.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | Yes |
| Self-Hosted Local Media   | No |
| Media Types Supported | Tracks, Radio, Podcasts |
| [Recommendations](/ui/#view---discover) Supported | Yes |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | No |
| Artist Top Tracks Support                       |            No                      |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            No                      | 
| Maximum Stream Quality | AAC-LC 320kbps |
| Login Method | None or Password |

### Other

- Stream live BBC radio shows, podcast series and on-demand audio
- Access your personalised BBC Sounds content*
- Keeps your My Sounds listen history up to date with your Music Assistant activity*

*Requires a logged in BBC account

## Usage

You can access the main Sounds menu by navigating to *Browse > BBC Sounds*. Relevant content will also be shown on the homepage as recommended items, and available content can also be accessed through search.

### Rewinding the programme on air

To listen to the programme currently on air from its start, you can either go to:
- *Browse > BBC Sounds > Stations*, choose a station and open *Today*. 
- Click the ⋮ menu on a radio station item > *BBC Sounds > Listen from start*.

The programme on air can be played from its beginning and you can seek anywhere up to the live broadcast; seeking past it takes you back to live. When the programme ends, the station's live stream is added to the queue next so playback carries on live.

This uses the BBC's rewind window for the station, which covers roughly the last six hours.

## Configuration

The provider works without a login, but you will be restricted to a basic version of the Sounds content.

### Settings
- <b>Username and Password.</b> A BBC Sounds account is optional, but some UK-only content may not work without being logged in

## Known Issues / Notes

- Podcast transcripts are not available
- Now playing metadata can be displayed when rewinding a live programme when available from the API, or cached locally. But due to the availability of past data, it will sometimes default to the show's details when it is not available.

The full functionality is enabled when you are a UK-based listener, and signed in to your BBC account. The BBC has slowly been moving towards excluding non-UK listeners from using its Sounds platform, more details <a href="https://www.bbc.co.uk/sounds/help/questions/listening-outside-the-uk/outside-uk-changes" target="_blank" rel="noopener noreferrer">here</a>. This provider currently allows access to live and catch up radio to International listeners via the Sounds API, but this could be restricted in the future.

## Not Yet Supported

- Pausing and seeking the live station stream itself (the programme on air can be rewound, see [Rewinding the programme on air](#rewinding-the-programme-on-air))
- International accounts may work, but are not currently supported

