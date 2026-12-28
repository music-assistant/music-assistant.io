---
title: "Deezer"
---

# Deezer <img src="/assets/icons/deezer-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for <a href="https://www.deezer.com/" target="_blank" rel="noopener noreferrer">Deezer</a>. Contributed originally by <a href="https://github.com/arctixdev" target="_blank" rel="noopener noreferrer">arctixdev</a> and <a href="https://github.com/micha91" target="_blank" rel="noopener noreferrer">micha91</a>.

Deezer is a French subscription streaming service with a catalogue of around 100 million tracks, plus podcasts and audiobooks. It is available in most countries and streams lossless on its higher tiers.

Connecting your account puts your Deezer favourites and playlists alongside the rest of your music in Music Assistant, with the whole catalogue there to search. Podcasts and audiobooks come across as well, and your place in them is kept in sync with Deezer's own apps.

> [!NOTE]
> Deezer's terms of service mean only HiFi, Premium and Family accounts can be used here. Free accounts will not work.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | No |
| Self-Hosted Local Media  | No |
| Media Types Supported | Artists, Albums, Tracks, Playlists, Podcasts, Audiobooks, Radio |
| [Recommendations](/ui/#view---discover) Supported | Yes |
| Lyrics Supported | Yes |
| [Endless Mix](/ui/#track-menu) | Yes |
| Artist Top Tracks Support                       |            Yes                     |
| Similar Artists Support                         |            Yes                     |
| Similar Tracks Support                          |            Yes                     | 
| Maximum Stream Quality | FLAC 192kHz 24 bit |
| Login Method | Cookie (ARL) |

### Other

- Searching the Deezer catalogue
- Items in your Deezer Favourites will be imported into the MA Library and automatically marked as a "Favorite" in MA
- If you add an item from Deezer to the MA library then nothing will happen in Deezer unless you also mark it as a favourite (at which time the item will be added to the Deezer favourites)
- Artist, Album, Track, Playlist, Podcast and Audiobook metadata is fully supported
- Playlist creation is possible as well as adding and removing tracks from existing playlists
- Synchronized (LRC) and plain text lyrics
- Podcast and audiobook progress (bookmark/resume) is synced both ways
- Personal (user-uploaded) songs are available via the "My Uploads" playlist
- Recommendations: Made For You, Explore (charts, new releases, editorial playlists), Recently Played, Music Together and dynamic Flow/mood/genre mixes
- Paste a Deezer share link into the search box and it will take you straight to that album, track or playlist
- Podcasts, radio and audiobooks depend on availability in your country (audiobooks are currently limited to Germany, the Netherlands and Austria)
- Played tracks are logged in Deezer, so albums, artists and playlists you play in MA also show up under recently played in the Deezer app

## Configuration

Deezer has no sign-in for outside apps, so Music Assistant needs a value from your account called an ARL token. You no longer need your browser's developer tools to get it:

1. In Music Assistant, go to **Settings → Music → Add a music source** and select `Deezer`.
2. In another browser tab, sign in at <a href="https://www.deezer.com/login" target="_blank" rel="noopener noreferrer">deezer.com</a>.
3. In the **same** browser, open the link shown in the Music Assistant setup dialog. It opens a Deezer page that shows a short piece of text containing your ARL token.
4. Copy all of that text and paste it into Music Assistant. It picks the token out of the text for you.

> [!NOTE]
> That text contains your ARL token, which is the key to your Deezer account. Do not share it.

If the page shows an error instead of a token, you are not signed in to Deezer in that browser: sign in, then open the link again. You can also copy the token straight from the cookie instead (these steps are for Chrome):

1. Navigate in another browser tab to <a href="https://deezer.com/" target="_blank" rel="noopener noreferrer">https://deezer.com/</a> and log in.
2. Right click on the browser window and select INSPECT. A new window will open
3. Click the 'Application' tab. You might need to expand your window or click the `>>` button
4. Under Storage > Cookies, click "https://www.deezer.com" and find the entry labelled "arl"
  [![Preview image](/assets/screenshots/deezer-arl.png)](/assets/screenshots/deezer-arl.png)
5. Copy the cookie value and paste it into Music Assistant as the 'ARL TOKEN'

**If this does not work ensure that you:**

- Are on the same network as Music Assistant
- Can access Music Assistant using its IP address
- Have a Hifi/Premium/Family account
- Are on the latest Music Assistant version
- Try different browsers
- Picked the right profile if you have Deezer Family, see [Deezer Family](#deezer-family)

### Deezer Family

Deezer Family members are either profiles, which log in with the owner's email and password, or independent accounts with their own login.

For a profile, use the owner's ARL. Music Assistant then asks which profile the source should use. To use several profiles, add Deezer once for each of them. To switch a source to another profile later, open its settings again and leave the ARL field empty to keep the saved one.

Independent accounts have their own ARL and are not in that list. Log in on deezer.com with their credentials and copy that ARL as described above.

### Settings

Refer to the [Library Import Control](/music-providers/#library-import-control) settings.

- **Continue in the Deezer app**: when you open a Deezer app, it continues where Music Assistant stopped. Off by default. If several people share one Deezer account, the app continues whatever played last.

## Known Issues / Notes

- Podcast transcripts are not available
