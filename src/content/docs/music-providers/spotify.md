---
title: "Spotify"
---

# Spotify <img src="/assets/icons/spotify-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has full support for Spotify media listing and playback.

Spotify is the largest of the music streaming services, with a catalogue of around 100 million tracks alongside podcasts and audiobooks.

Connecting your account puts your saved music and playlists into Music Assistant and makes the catalogue searchable.

> [!NOTE]
> A Spotify Premium account is required, including Duo and Family. Free accounts will not work.

## Playback engines

Spotify audio can be played through two different engines. You choose one while adding the provider and can switch later by re-running the setup.

**Spotify Soloist (official)** — Spotify's own playback engine for devices without a screen, and the default. It works with **every** Premium account and can deliver lossless audio. Setting it up needs a personal API key from the Spotify developer website and a one-off pairing with your Spotify app; the setup guides you through both.

> [!NOTE]
> Music Assistant may not distribute Soloist as part of its own installation, so it is downloaded from Spotify's servers on your behalf (after your consent in the setup) and updated automatically.

**librespot (deprecated)** — a community-built, reverse-engineered engine that Spotify is phasing out. The setup is a bit easier and it starts playing quicker, but it only works for accounts that already used it in the past year, and Spotify can refuse it at any time.

> [!WARNING]
> librespot will be removed in Music Assistant 2.12. If your Spotify source still uses it, re-run the setup and choose Spotify Soloist.

### Which one should I pick?

|  | Spotify Soloist | librespot |
|:--|:--|:--|
| Accounts | Every Premium account | Only accounts that used it in the past year |
| Best audio quality | Lossless, up to 24-bit/44.1 kHz | Ogg Vorbis 320kbps |
| Setup | Download consent, an API key and pairing | A one-time playback approval |
| Starting a queue, and seeking | Takes a little longer | Quick |
| Playing on two players at once | One at a time, per Spotify account | Supported |

With Soloist, the **first** song of a queue takes a little longer to start than with librespot, and so does seeking. Songs after it follow on without a break — though a podcast episode or an audiobook chapter start fresh.

Spotify Soloist is preselected for a new setup; setups added before this choice existed stay on librespot.

## Features

|           |                     |
|:-----------------------|:---------------------:|
| Subscription FREE | No |
| Self-Hosted Local Media | No |
| Media Types Supported | Artists, Albums, Tracks, Playlists, Podcasts, Audiobooks |
| [Recommendations](/ui/#view---discover) Supported | Yes |
| Lyrics Supported | No |
| [Endless Mix](/ui/#track-menu) | Yes |
| Artist Top Tracks Support                       |            Yes                     |
| Similar Artists Support                         |            No                      |
| Similar Tracks Support                          |            Yes                      |
| Maximum Stream Quality | Lossless, up to 24-bit/44.1 kHz (Soloist) |
| Login Method | OAuth |

### Other

- Searching the Spotify catalogue is possible
- "New Releases", "Genres and Moods", "Recently Played", and "Recently Played Albums & Playlists" folders are available in the Browse view
- A **Recently played on Spotify** row can be turned on in the Home/Discover view, and is also under Browse as **Recently Played**. This shows what has been played on Spotify from all sources, not just Music Assistant — if you only play Spotify from Music Assistant, it may appear to duplicate the existing **Recently played** row
- A **Recently played albums and playlists on Spotify** row can be turned on in the Home/Discover view, and is also under Browse as **Recently Played Albums & Playlists**. This shows the albums and playlists those recently played tracks were started from, most recent first. Spotify only reports the last 50 tracks, and a track only appears once it has finished playing. Tracks started from search, the queue or a radio, and tracks played through Music Assistant, have no album or playlist attached and are not represented
- Items in your Spotify library (including the Liked Songs playlist) will be added to the Library in Music Assistant
- Your Liked Songs also show up as favourites in Music Assistant if the account has an owner, or if you are the only user
- Adding an item from Spotify to the Music Assistant Library will also add it to "Your Library" in Spotify
- Marking an item as a favourite in Music Assistant will also add it to the MA Library and "Your Library" in Spotify. Removing a track from your favourites, or disliking it, removes it from your Liked Songs (with **Sync back library additions/removals** on, the default)
- Multiple Spotify accounts can be added. All playlists from all accounts will be shown. If a playlist is selected for playback the source Spotify account will be used

## Configuration

### Basic setup

> [!NOTE]
> Do the setup while your browser is on the same network as the Music Assistant server. After you sign in, Spotify sends your browser back to the server's local address, so the setup cannot finish over [Remote Access](/settings/remote-access/).

1. Add the Spotify source via **Settings → Music → Add a music source**.
2. Follow the on screen instructions which should take you through the initial flow shown here
<a href="/assets/screenshots/spotify-phase1.png"><img src="/assets/screenshots/spotify-phase1.png" alt="Preview image" style="width: 800px;"  loading="lazy" /></a>

3. Choose how Spotify audio should be played. `librespot (deprecated)` continues with the one-time playback approval below; `Spotify Soloist (official)` continues with [its own steps](#setting-up-spotify-soloist) instead.

### librespot: the one-time playback approval

Playing audio needs a separate approval from Spotify, on top of the sign-in you just completed.

**Use the Spotify app for this.** It is a couple of taps and it is the smoother of the two routes. The web browser alternative is there for networks where your phone cannot reach the Music Assistant server, and it is more fiddly.

<details>
<summary>I clicked - Use the Spotify App (recommended)</summary>
<div>

> [!NOTE]
> Your mobile device must be on the same network as the MA server for this to work

<a href="/assets/screenshots/spotify-phase2a.png"><img src="/assets/screenshots/spotify-phase2a.png" alt="Preview image" style="width: 800px;"  loading="lazy" /></a>
</div>
</details>

<details>
<summary>I clicked - Use a web browser instead (only if the app route will not work)</summary>
<div>

> [!NOTE]
> The webpage error is shown in step 3 is normal. You then need to copy the entire URL from that browser tab and paste it into the dialog shown in the MA UI

<a href="/assets/screenshots/spotify-phase2b.png"><img src="/assets/screenshots/spotify-phase2b.png" alt="Preview image" style="width: 800px;"  loading="lazy" /></a>
</div>
</details>

Spotify will now work, but consider the optional step further below or click `Finish` and then `Done`.

### Setting up Spotify Soloist

Choosing Soloist replaces the playback approval above with three steps of its own:

1. **Allow the download.** Soloist is downloaded from Spotify's servers and run on your behalf. You have to agree to this before the setup continues.
2. **Create your API key.** Open the <a href="https://developer.spotify.com/dashboard/soloist" target="_blank" rel="noopener noreferrer">Soloist API key page</a>, sign in, accept Spotify's terms if asked, choose `Generate API Key` and paste the key into Music Assistant. Creating the key needs a Premium account. Music Assistant stores it encrypted and only shares it with the Soloist app — your Spotify password is never asked for.
3. **Pair with your Spotify app.** Music Assistant advertises itself as `Music Assistant Pairing`. In the Spotify app, start playing anything, tap the speaker icon and choose `Music Assistant Pairing`. The setup then continues by itself and you can switch back to your usual speaker straight away.

> [!IMPORTANT]
> Pair from a Spotify app signed in to the **same account** you connected in the first step, so your music library and the audio come from the same place. Music Assistant checks this and will ask you to pair again if the accounts do not match.

> [!NOTE]
> Not seeing `Music Assistant Pairing`, or stuck on "Connecting"? Make sure the device running the Spotify app is on the same network as the Music Assistant server.
>
> If it is, the likely cause is Docker networking. Both the Home Assistant app and the Docker container share their host's networks, and these usually include internal Docker networks your phone or computer cannot reach. Soloist cannot be limited to one network, so it announces `Music Assistant Pairing` on all of them, and the Spotify app may try one of the unreachable addresses. The device then never appears, or it hangs on "Connecting" until the setup times out.
>
> Which address gets used varies, so it is worth another go. Run the setup again and pair from a different device: a phone instead of a computer, or the other way round. Keep trying until one connects. You only need to pair once.

### Optional: add a personal Client ID

Music Assistant shares one allowance from Spotify with everybody else using it, and Spotify limits how fast that allowance can be used. With a Client ID of your own, your library sync and most of your browsing count against an allowance of your own instead.

Spotify has tightened its rules for personal apps, so weigh this before adding one:

- The Spotify account that owns the app needs Premium, and at most 5 Spotify accounts can use the app.
- Spotify gives a personal app a limited allowance, counted for all the apps of one developer account together. When it is used up, Spotify holds the app back, sometimes for hours. Music Assistant then uses the shared allowance for browsing and playback, and the library sync waits until the app is allowed again.
- A personal app cannot read everything. Playlists you do not own, an artist's top tracks and the playlist search always use the shared allowance.

Most people do not need a personal Client ID.

1. Complete the basic setup above, then check `Use my own Spotify developer key (advanced, optional)` and click finish.
2. A new dialog will open where you must add your own Client ID. 
3. Create an app on Spotify's <a href="https://developer.spotify.com/documentation/web-api/concepts/apps" target="_blank" rel="noopener noreferrer">developer dashboard</a>. When filling in the app details, the only field that matters is the `Redirect URL`. Set it exactly to `https://music-assistant.io/callback`.
4. Enter the Client ID from your new app in the dialog you saw after completing step 2, then click `Finish` and then `Done`.

### Settings

Refer to the [Library Import Control](/music-providers/#library-import-control) settings.

Three extra settings appear when Spotify Soloist is the playback engine:

- **Streaming quality** — the highest quality Spotify is asked to stream, defaulting to `Lossless`. This is a ceiling rather than a promise: Spotify still picks something lower on a slow connection, when a song has no file at that quality, or when your plan does not include it. Podcasts and audiobooks are always Ogg Vorbis. Takes effect the next time playback starts.
- **Enable Spotify's volume normalization** — on by default. Spotify evens out the loudness between songs using values computed for its whole catalogue, and Music Assistant then leaves the level alone instead of correcting it twice, which also makes songs start noticeably quicker. Turn it off to have Music Assistant do it instead, the same way it does for every other music source. Either way it only applies while volume normalization is enabled for the queue.
- **When this account is already playing on another device** — Spotify plays an account in one place at a time. When the account is already playing somewhere else, such as on a phone or in a car, Music Assistant first plays the track from another account or music source you can use, for example a Spotify account shared with you that is set to step in when your own account is busy (see [Which account plays](/settings/user-management/#which-account-plays)). This setting decides what happens when there is none: `Take over playback`, the default, starts it here and stops it on the other device. `Leave it playing` does not start, and Music Assistant tells you which device the account is playing on.

Crossfade is not set here — enable it for the player as usual, and it works the same as for every other music source.

## Known Issues / Notes

- Premium is required, including Duo and Family. Free accounts will not work
- Spotify can hold a personal Client ID back for hours once its allowance is used up. See [Optional: add a personal Client ID](#optional-add-a-personal-client-id)
- Spotify is phasing out librespot: only accounts that already used it in the past year can still play through it. When Spotify refuses your account, tracks fail with `Key Error` messages in the log, and after three tracks in a row Music Assistant marks the Spotify source as needing attention. Re-run the setup and choose Spotify Soloist instead
- On Docker and Home Assistant installs, Soloist pairing can fail because `Music Assistant Pairing` is also announced on internal Docker networks. See the note under [Setting up Spotify Soloist](#setting-up-spotify-soloist)
- Each Spotify Soloist account plays one thing at a time. Starting Spotify on a second player asks you to stop the first one; a second Spotify account added as its own source has a session of its own
- While Spotify Soloist is playing, Music Assistant shows up in your Spotify app as a device called `Music Assistant Playback`. Pausing or skipping there interferes with playback, so use Music Assistant's own controls
- With Spotify Soloist, starting a queue or seeking takes a little longer than with librespot
- When you first save the source, Music Assistant checks whether your account has audiobooks. If it does, audiobook options appear the next time you open the settings
- Spotify does not provide personalized recommendation mixes or radio stations; only the **Recently played on Spotify** and **Recently played albums and playlists on Spotify** rows are available in Discover/Home. Both are hidden by default; turn them on in [edit mode](/ui/#view---discover)
- Spotify does not tell Music Assistant what genre anything is
- Podcast transcripts are not available
