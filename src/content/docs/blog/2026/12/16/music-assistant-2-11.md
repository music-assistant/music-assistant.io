---
head:
  - tag: meta
    attrs:
      property: "og:image"
      content: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/16/music-assistant-2-11"
  - tag: meta
    attrs:
      name: "twitter:image"
      content: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/16/music-assistant-2-11"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "Music Assistant 2.11: Make yourself at home"
  - tag: meta
    attrs:
      property: "og:image:title1"
      content: "What’s new in"
  - tag: meta
    attrs:
      property: "og:image:title2"
      content: "Music Assistant 2.11"
  - tag: meta
    attrs:
      property: "og:image:author"
      content: "Marvin Schenkel"
  - tag: meta
    attrs:
      property: "og:image:category"
      content: "Announcements"

title: "Music Assistant 2.11: Make yourself at home"
description: "Music Assistant 2.11 is here! Fresh artist and album pages, music sharing for the whole household, a Marketplace, a setup wizard, and more. Come on in 🏡"
cover:
    image: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/16/music-assistant-2-11"
    alt: "Music Assistant 2.11: Make yourself at home"
excerpt: "Kick off your shoes and grab a spot on the couch, because Music Assistant 2.11 is here and everyone’s invited! 🏡 For the past three months we’ve been working with the community on big changes to help users feel more at home. From updated artist and album pages to new sharing settings for music sources, 2.11 has something for the whole household. In fact, it has a lot."
date: 2026-12-16T00:00:00.000Z
authors:
  - marvin
tags:
  - release
  - announcement
---

Kick off your shoes and grab a spot on the couch, because Music Assistant 2.11 is here and everyone’s invited! 🏡 For the past three months we’ve been working with the community on big changes to help users feel more at home. From updated artist and album pages to new sharing settings for music sources, 2.11 has something for the whole household. In fact, it has *a lot.*

This release sees more than 2,500 changes made by more than 150 amazing community members – talk about a team effort! 🙌 The volume of contributions means, as always, there are far too many upgrades to fit in one blog post – so head to the <a href="https://github.com/music-assistant/server/releases/tag/2.11.0" target="_blank" rel="noopener">release notes</a> for all the updates. But if you want the highlights tour, let’s jump in.

<!--more-->

## “Step by Step”

**A setup wizard for new users**

<video controls autoplay loop muted playsinline preload="metadata" width="1440" height="960" poster="/images/blog/2026/12/16/music-assistant-2-11/image3.webp" aria-label="Animation of the Music Assistant setup wizard: the welcome screen, the question 'How would you like to use Music Assistant?', the 'Add your music sources' step and the 'Finish setup' recap.">
  <source src="/images/blog/2026/12/16/music-assistant-2-11/image3.webm" type='video/webm; codecs="av01.0.08M.08"' />
  <source src="/images/blog/2026/12/16/music-assistant-2-11/image3.mp4" type="video/mp4" />
</video>

*From first launch to first song.*

Setting up Music Assistant used to mean trawling through a bunch of settings pages and figuring out what order to follow them in (we’re sorry 😅). Thankfully, new users get a *much* warmer welcome in 2.11 with our new setup wizard, built by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> and <a href="https://github.com/pierosavi" target="_blank" rel="noopener">@pierosavi</a>.

It opens with a simple question: how would you like to use Music Assistant? For example, you might want to work with your own local library, or keep it simpler and just connect your music apps to your speakers. Your answer determines how much Music Assistant shows you, a clean standard view or an “expert” one with every option. From there, the wizard walks you through adding your music and your players, one step at a time, and a short tour shows you around when you’re done. Once everything’s connected, the browsing can begin…

## “Hey, Good Lookin’”

**A new look for artists, albums, tracks, and playlists**

<video controls autoplay loop muted playsinline preload="metadata" width="1440" height="960" poster="/images/blog/2026/12/16/music-assistant-2-11/image1.webp" aria-label="Animation cycling through the redesigned artist, album and track pages in Music Assistant: the Queen artist page, the album News Of The World and the track We Will Rock You, each with a full-width artwork header above rows such as top tracks, albums, the track list and lyrics.">
  <source src="/images/blog/2026/12/16/music-assistant-2-11/image1.webm" type='video/webm; codecs="av01.0.08M.08"' />
  <source src="/images/blog/2026/12/16/music-assistant-2-11/image1.mp4" type="video/mp4" />
</video>

*Your music, front and center.*

The artist, album, track, and playlist pages are where listeners spend a lot of their time in Music Assistant, so that’s where <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a> got to work.

Each page now features a full-width header with artwork, and has been redesigned throughout for a better browsing experience. An artist page shows top tracks, albums, singles and EPs, similar artists, and a biography. A track page has lyrics, other versions, and similar songs, and it tells you the audio quality at a glance.

The best part is, all this information is organized in customizable rows, so you get to choose your layout. Just press “Edit rows,” and you can arrange them in the order you like, or hide the ones you never look at, and Music Assistant will remember your choices for every page of that type.

This was a team effort. <a href="https://github.com/dmoo500" target="_blank" rel="noopener">@dmoo500</a> brought the new look to the radio, genre, and audiobook pages, <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a> took care of podcasts, and <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> did collections.

Now your music looks the part. But how do you find more of it?

## “I Want It All”

**The Marketplace and the community catalog**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image4.webp" alt="Screenshot of the Marketplace in Music Assistant, with Sonos as the top pick found on the network and a 'Found on your network' row with AirPlay, Bluesound, Chromecast and WiiM.">

*Everything you can add, on one page.*

Music Assistant now comes with more than 140 music sources, players, and plugins. While finding what you want used to mean scrolling through a long list, the new Marketplace by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> puts everything on one page at the top of the settings, with cards and a tidy toolbar from <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a> to boot.

The Marketplace also has a “Discover” section that suggests what to add next. It shows the speakers already found on your network, and lists providers that pair with the services you use. For example, if you’ve added Spotify as a music source, the Discover feature will point you to Spotify Connect, the plugin that lets you start playback from the Spotify app. You’ll also see an overview of what’s new in the most recent Music Assistant release. Each suggestion says why it’s there, and all of it is worked out on your own server, so nothing about your setup leaves your home.

Then there’s the community catalog. As much as we’d like to include every provider – whether that be music sources, player providers, or plugin providers – some are better placed outside the default install, for example because they serve a small niche, or don’t quite fit the default Music Assistant experience. The community catalog gives those providers somewhere to live within Music Assistant. Each provider lives in its author’s own repository rather than in Music Assistant, but you install, update, and remove them from the Marketplace like anything else.

The catalog is opt-in, and every provider in it is clearly labeled, so everyone knows that the author maintains it and that the Music Assistant team doesn’t test or support it. Caveats aside, there are already plenty of cool providers to check out in the catalog. A few that caught our eye: Roku SoundBridge support by <a href="https://github.com/pgenera" target="_blank" rel="noopener">@pgenera</a>, myNoise soundscapes by <a href="https://github.com/eyecreate" target="_blank" rel="noopener">@eyecreate</a>, DJ sets from hearthis.at by <a href="https://github.com/HearthisAt" target="_blank" rel="noopener">@HearthisAt</a>, and 5.1 and 7.1 audio output by <a href="https://github.com/iVolt1" target="_blank" rel="noopener">@iVolt1</a>. One catalog entry, by <a href="https://github.com/ChrisMisker" target="_blank" rel="noopener">@ChrisMisker</a>, even recognizes the song that’s playing on your turntable – a nice match for that new Sendspin source (but more on that in a minute 😉).

Built something yourself and want to add it to the catalog? Check out this <a href="https://github.com/music-assistant/community-provider-template" target="_blank" rel="noopener">provider template</a> to get started.

## “Happy Together”

**Music for the whole household**

Until now, Music Assistant was built around one person running the show. Whoever connected a streaming account shared everything that came with it – the library, the recommendations, the listening history – with everyone else in the home.

In 2.11, thanks to <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>, every music source has an owner and a sharing setting. This means you can choose to keep your account to yourself, share it with the people you pick, or open it up to everyone, guests included. Everyone in the home can connect their own accounts. When you press play, it’s your account doing the playing, so your listening history is the only one that changes. This keeps your recommendations yours, even when, for example, the kids find a new favorite song and play it 40 times in a row.

The rest of your library works the same way. Playlists you make are shared with the household unless you keep them to yourself, favorites are personal, and a new thumbs-down feature keeps the music you dislike out of your radio, mixes, and Autoplay. With everyone’s preferences sorted, it’s time to talk hardware.

## “Put Your Records On”

**Sendspin devices get audio inputs**

Last release, we announced that any Sendspin device could now stream audio into Music Assistant, which then distributes it to your other speakers. The problem was, there were no devices that supported the feature – *until now* 🎉

Before we dive into details, a quick explainer for anyone new: <a href="https://www.sendspin-audio.com/" target="_blank" rel="noopener">Sendspin</a> is the open audio standard Music Assistant uses to talk to your speakers, developed by the <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a>, the nonprofit behind our project. A “Sendspin device” is any piece of hardware that supports the open standard, whether that’s a speaker with Sendspin built in, or an adapter that adds it to your classic audio gear. Both of those send audio *out* to a speaker. What was missing was a device that works the other way around, taking audio *in* and streaming it to Music Assistant – and that now exists.

So what devices can you actually use? You can build your own with an ESP32 chip and <a href="https://esphome.io/" target="_blank" rel="noopener">ESPHome</a>, which now supports audio in, or buy a ready-made box like the <a href="https://apolloautomation.com/products/cast-pro-1" target="_blank" rel="noopener">Apollo Automation CAST PRO-1</a>. Either one gives you a line-in to plug your gear into. And if the music is already on your Mac, the <a href="https://github.com/Sendspin/sendspin-mac" target="_blank" rel="noopener">Sendspin app for Mac</a> can stream it to your speakers too.

Whatever you plug in – a turntable, a CD player, a TV – shows up in Music Assistant under Live sources. You can give the input a name, say “Record player,” then play it on any speaker or group you own, AirPlay, Cast, and Sonos included. The music from a record spinning in the living room can fill every room of the house, and on devices that can detect an incoming signal, you can choose a speaker for it to start on automatically.

Sendspin speakers have also learned a few other tricks. Two of them can now form a stereo pair, with a subwoofer if you like, and Squeezebox and squeezelite players can play in sync with your Sendspin speakers. New devices can also pair automatically through Home Assistant. All this is thanks to the hard work of <a href="https://github.com/maximmaxim345" target="_blank" rel="noopener">@maximmaxim345</a>, <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>, <a href="https://github.com/chrisuthe" target="_blank" rel="noopener">@chrisuthe</a>, and <a href="https://github.com/arturpragacz" target="_blank" rel="noopener">@arturpragacz</a>.

More sources, more speakers, more music playing – which makes it a good moment to look at what you’ve been listening to 👀

## “Counting Stars”

**Your listening habits, by the numbers**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image2.webp" alt="Screenshot of the Statistics page in Music Assistant showing 2,487 plays over the last 365 days with a chart of plays over time, and cards for the number one artist, the hours you listen, the top genre and release years.">

*Your year in music, any day of the year.*

Many of us are partial to a good end-of-year recap (guilty 🙋), but why wait 12 months to see your listening habits in numbers? Well, now you don’t have to! Music Assistant now keeps its own stats, thanks to <a href="https://github.com/dmoo500" target="_blank" rel="noopener">@dmoo500</a>, with help from <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> and <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a>.

The new statistics page shows your total plays, busiest day, and peak listening hour, along with the genres and release years of the music you play. It also displays top lists for your most played tracks, albums, artists, and playlists, and a heatmap shows when in the week you listen most. All of this can be filtered by week, month, or year.

These numbers cover everything you play in Music Assistant, whichever source it came from. And in keeping with the rest of this release, statistics are kept per person: everyone in the home gets their own page, with a snapshot on the Discover page to click into.

## “Pocketful of Sunshine”

**The official app arrives on Android and iOS**

<video controls autoplay loop muted playsinline preload="metadata" width="1440" height="960" poster="/images/blog/2026/12/16/music-assistant-2-11/image5.webp" aria-label="Animation of the Music Assistant mobile app on Android and iOS, each with three phone screens side by side: the Discover page, the artist page of Queen and the player with the album News Of The World.">
  <source src="/images/blog/2026/12/16/music-assistant-2-11/image5.webm" type='video/webm; codecs="av01.0.08M.08"' />
  <source src="/images/blog/2026/12/16/music-assistant-2-11/image5.mp4" type="video/mp4" />
</video>

*Your music, in your pocket.*

The official Music Assistant app for Android is now available on <a href="https://play.google.com/store/apps/details?id=io.music_assistant.client" target="_blank" rel="noopener">Google Play</a>, and the iOS version on the <a href="https://apps.apple.com/app/id6799323687" target="_blank" rel="noopener">App Store</a> 🎉

It’s a native app, built by <a href="https://github.com/formatBCE" target="_blank" rel="noopener">@formatBCE</a>, <a href="https://github.com/seadowg" target="_blank" rel="noopener">@seadowg</a>, and <a href="https://github.com/teancom" target="_blank" rel="noopener">@teancom</a> with a growing group of contributors – all working to give you greater control of your home music setup.

The new app turns your phone into a remote control for every speaker in the house, making it easier than ever to access all of Music Assistant’s features so you can finetune the vibe. Your phone is also a player of its own. Music keeps playing when you lock the screen or switch apps, with controls accessible from the lock screen.

It also works outside your home network with [remote access](/settings/remote-access/), so your library can come with you when you leave the house. If you want to blast some tunes on your commute, for example, the app also supports Android Auto and Apple CarPlay, so you can browse your library and manage the queue from the dashboard in your car. Android Auto also takes voice requests through Google Assistant.

And believe it or not, there’s still more to unpack…

## “More Than a Feeling”

**An update dreams are made of**

Here’s a rundown of everything else in 2.11:

**New music sources**

* **Yoto:** play your Yoto cards on any speaker (by <a href="https://github.com/pantsman0" target="_blank" rel="noopener">@pantsman0</a>)
* **iHeartRadio:** live radio, podcasts, and artist stations (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>)
* **Global Player:** UK radio like Capital, Heart, and Classic FM (by <a href="https://github.com/scarrington76" target="_blank" rel="noopener">@scarrington76</a>)
* **CBC Listen:** Canadian public radio and podcasts (by <a href="https://github.com/iwismer" target="_blank" rel="noopener">@iwismer</a>)
* **DR LYD:** Danish public radio and podcasts (by <a href="https://github.com/mikkelke" target="_blank" rel="noopener">@mikkelke</a>)
* **VRT MAX:** live radio from the Flemish public broadcaster (by <a href="https://github.com/bollewolle" target="_blank" rel="noopener">@bollewolle</a>)
* **FIP:** Radio France’s FIP and its webradios, with live song details (by <a href="https://github.com/culmat" target="_blank" rel="noopener">@culmat</a>)
* **Sunshine Live:** German electronic music radio (by <a href="https://github.com/jordiboehme" target="_blank" rel="noopener">@jordiboehme</a>)
* **Telmore Musik:** stream from the Danish music service (by <a href="https://github.com/math625f" target="_blank" rel="noopener">@math625f</a>)
* **BookOrbit:** audiobooks from your own BookOrbit server (by <a href="https://github.com/justinwoodland" target="_blank" rel="noopener">@justinwoodland</a>)
* **Yandex Disk:** music, audiobooks, and podcasts from your cloud drive (by <a href="https://github.com/trudenboy" target="_blank" rel="noopener">@trudenboy</a>)
* **FeiNiu Music:** your FeiNiu music library in Music Assistant (by <a href="https://github.com/neqq3" target="_blank" rel="noopener">@neqq3</a>)

**New player support**

* **Teufel Raumfeld:** control your Raumfeld multiroom speakers (by <a href="https://github.com/Simanias" target="_blank" rel="noopener">@Simanias</a>)
* **Stereo pairs and home theaters:** Sonos, HomePod, and WiiM sets show up as one player (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Sonos and HEOS line-in:** play one speaker’s input on the others (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Sonos portables:** sleeping portable speakers wake up automatically (by <a href="https://github.com/MarvinSchenkel" target="_blank" rel="noopener">@MarvinSchenkel</a>)

**Other noteworthy changes**

* **Smart Fades:** smoother blends on tricky transitions, and Smart Shuffle now lines up tracks by tempo and key (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> and <a href="https://github.com/leonkdk" target="_blank" rel="noopener">@leonkdk</a>)
* **Autoplay on by default:** the music keeps going when your queue ends, and Autoplay’s picks wait in their own section below the tracks you queued (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Playlist reordering:** rearrange playlists on Spotify, Tidal, Qobuz, Deezer, YouTube Music, Jellyfin, and more (by <a href="https://github.com/pcc0x" target="_blank" rel="noopener">@pcc0x</a>, <a href="https://github.com/apophisnow" target="_blank" rel="noopener">@apophisnow</a>, <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>, <a href="https://github.com/jdaberkow" target="_blank" rel="noopener">@jdaberkow</a>, <a href="https://github.com/MarvinSchenkel" target="_blank" rel="noopener">@MarvinSchenkel</a>, <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> and <a href="https://github.com/tobernguyen" target="_blank" rel="noopener">@tobernguyen</a>)
* **Playlist migration:** move a playlist from one music service to another (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Smart playlists from folders:** point a smart playlist at a folder and it keeps up as you add music (by <a href="https://github.com/DerGary" target="_blank" rel="noopener">@DerGary</a>)
* **AI playlist covers:** generate artwork for the playlists you make, plus a short description for each one (by <a href="https://github.com/ryanmac8" target="_blank" rel="noopener">@ryanmac8</a>)
* **Share links:** send a track, album, or artist to a friend, whatever service they use (by <a href="https://github.com/dmoo500" target="_blank" rel="noopener">@dmoo500</a>)
* **Built-in MCP server:** let AI assistants search your music and control playback (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **AI DJ talk-over:** your radio host talks over the intro of the next song (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> and <a href="https://github.com/jpittelkow" target="_blank" rel="noopener">@jpittelkow</a>)
* **Music Quiz Title Reveal:** a new game for quiz night (by <a href="https://github.com/justinladwig" target="_blank" rel="noopener">@justinladwig</a>)
* **Better podcasts:** seek back and forward buttons, synced transcripts, chapters, full descriptions, season and episode numbers, and a page for every episode (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>, <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> and <a href="https://github.com/pierosavi" target="_blank" rel="noopener">@pierosavi</a>)
* **Bookmarks:** save your spot in audiobooks and podcast episodes (by <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a>)
* **Chapter sleep timer:** stop playback when the chapter ends (by <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a>)
* **Lights that follow along:** the new WLED Audio Sync and LIFX plugins move your lights to the music (by <a href="https://github.com/netmindz" target="_blank" rel="noopener">@netmindz</a> and <a href="https://github.com/sonic1200" target="_blank" rel="noopener">@sonic1200</a>)
* **Jump to a letter:** skip straight to “S” in your artists, albums and tracks (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>)
* **Local metadata:** serve your own artist images and biographies from a folder (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>)
* **BPM, key and energy:** see the tempo, Camelot key, and energy level of your tracks (by <a href="https://github.com/MarvinSchenkel" target="_blank" rel="noopener">@MarvinSchenkel</a> and <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a>)
* **AudioMuse-AI:** similar tracks and free-text search from your AudioMuse-AI server (by <a href="https://github.com/NeptuneHub" target="_blank" rel="noopener">@NeptuneHub</a>)

Want the full list? Head over to the <a href="https://github.com/music-assistant/server/releases/tag/2.11.0" target="_blank" rel="noopener">release notes</a> for everything that’s new 👀

## “Thank You for the Music”

**What would life be without a song or a dance?**

Music Assistant 2.11 gives everyone in the home a place for their own music, with new pages to browse, a Marketplace to explore, and a wizard to smooth the setup process. For brand new users, our [getting started guide](/get-started/) is the best place to begin.

A new release lands every three months, and the next one is already underway. If you’d like to try new features while we build them, head over to our <a href="https://discord.com/channels/753947050995089438/1083643113484070953" target="_blank" rel="noopener">beta channel</a>, or share your ideas on our <a href="https://github.com/orgs/music-assistant/discussions/categories/feature-requests-and-ideas" target="_blank" rel="noopener">feature requests page</a>. And as always, the doors to our <a href="https://discord.com/invite/kaVm8hGpne" target="_blank" rel="noopener">Discord</a> are open for anyone who’d like to stop by. Happy listening!
