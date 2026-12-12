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
description: "Music Assistant 2.11 is here! Fresh artist and album pages, music sharing for the whole household, a Marketplace and a setup wizard. Come on in 🏡"
cover:
    image: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/16/music-assistant-2-11"
    alt: "Music Assistant 2.11: Make yourself at home"
excerpt: "Kick off your shoes and grab a spot on the couch, because Music Assistant 2.11 is here and the whole household is invited! 🏡 For the past three months we've been renovating together with the community, and this release is all about feeling at home: a warm welcome at the door, freshly decorated pages, and room for everyone's music under one roof."
date: 2026-12-16T00:00:00.000Z
authors:
  - marvin
tags:
  - release
  - announcement
---

Kick off your shoes and grab a spot on the couch, because Music Assistant 2.11 is here and the whole household is invited! 🏡 For the past three months we've been renovating together with the community, and this release is all about feeling at home: a warm welcome at the door, freshly decorated pages, and room for everyone's music under one roof.

It's a big one, too. Around 2,000 changes went into 2.11, made by more than 150 contributors. That's a lot of hands carrying furniture, and we're grateful for every single one of them 🙌

As always, there's far more in here than one blog can hold, so consider this the guided tour of the best rooms. The full list is waiting in the release notes at the end. Let's start with the first thing you'll notice when you walk in...

<!--more-->

## “Hey, Good Lookin’”

**A new look for artists, albums, tracks and playlists**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image1.webp" alt="Animation cycling through the redesigned artist, album and track pages in Music Assistant: the Queen artist page, the album News Of The World and the track We Will Rock You, each with a full-width artwork header above rows such as top tracks, albums, the track list and lyrics.">

*Your music, front and center.*

The artist, album, track and playlist pages are where you spend most of your time in Music Assistant, so that's where <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a> got to work. Each page now opens with a full-width header built around the artwork, with the play button right where you expect it. Below that, everything is organized in rows. An artist page shows top tracks, albums, singles and EPs, similar artists and a biography. A track page has lyrics, other versions and similar tracks, and it tells you the audio quality at a glance.

The best part is that you're the interior designer. Choose "Edit rows" to put the rows in the order you like, or hide the ones you never look at. Music Assistant remembers your layout for every page of that type.

This was a team effort. <a href="https://github.com/dmoo500" target="_blank" rel="noopener">@dmoo500</a> brought the new look to the radio, genre and audiobook pages, <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a> took care of podcasts, <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> did collections, and <a href="https://github.com/pierosavi" target="_blank" rel="noopener">@pierosavi</a> made sure every page shares the same header. With the house looking this good, it's time to invite the family in...

## “Happy Together”

**Music for the whole household**

Until now, Music Assistant worked best when one person ran the show. Whoever connected the Spotify account shared it with everybody in the house, listening history included. In 2.11, <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> taught Music Assistant how a household really works.

Every music source now has an owner and a sharing setting. Keep your streaming account to yourself, share it with the people you pick, or open it up to everyone, guests included. Household members can connect their own accounts too, and Music Assistant always plays from your own account first. Your recommendations stay yours, even when the kids find a new favorite song and play it forty times in a row.

The same goes for the rest of your library. Playlists you make are shared with the household unless you keep them to yourself, favorites are personal, and a new thumbs-down keeps the music you dislike out of your radio, mixes and Autoplay. With everyone's music sorted, there's one question left: who is listening to what?

## “Counting Stars”

**Your listening, by the numbers**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image2.webp" alt="Screenshot of the Statistics page in Music Assistant showing 2,487 plays over the last 365 days with a chart of plays over time, and cards for the number one artist, the hours you listen, the top genre and release years.">

*Your year in music, any day of the year.*

Ever wondered which artist really runs your house, or at what hour the music gets turned up? You no longer have to wait for a streaming service to tell you once a year. Music Assistant now keeps its own listening statistics, thanks to <a href="https://github.com/dmoo500" target="_blank" rel="noopener">@dmoo500</a>, with help from <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> and <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a>.

The new Statistics page shows your total plays, your busiest day and your peak listening hour, for today, the last week, month or year, or all time. It names your number one artist and their share of your listening, your top genre, and the release years of the music you play. Prepare to find out you never really left the nineties. A heatmap shows when in the week you listen most, and your most played tracks, albums, artists and playlists each get their own top list.

Music Assistant sits in front of all your music sources, so these numbers cover everything you play through it, whichever source it came from. And in keeping with the rest of this release, statistics are personal. Everyone in the house gets their own, and admins can look at the whole household together. You'll find a summary on the Discover page, with the full picture one click away. From counting plays to counting down...

## “The Final Countdown”

**Sendspin 1.0 is almost here**

The source role we teased in 2.10 is no longer a promise. Back then Music Assistant was ready for devices that send audio *in*, but none existed. Now ESPHome, the Sendspin app for Mac and the Sendspin command line client can all act as a source. Connect a turntable or another line-in to a Sendspin device, name the input "Record player", and it appears under Live sources, ready to play on any speaker or group in the house. That includes your AirPlay, Cast and Sonos speakers. You can even choose a speaker that starts playing by itself when the needle drops.

Sendspin speakers learned a few more tricks. Two of them can now form a stereo pair, with a subwoofer if you like, and Squeezebox and squeezelite players play in sync with your Sendspin speakers. New devices can pair automatically through Home Assistant. Our thanks go to <a href="https://github.com/maximmaxim345" target="_blank" rel="noopener">@maximmaxim345</a>, <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>, <a href="https://github.com/chrisuthe" target="_blank" rel="noopener">@chrisuthe</a> and <a href="https://github.com/arturpragacz" target="_blank" rel="noopener">@arturpragacz</a> for all of this. So much for the seasoned listeners. What about someone opening Music Assistant for the very first time?

## “Step by Step”

**A setup wizard for new arrivals**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image3.webp" alt="Animation of the Music Assistant setup wizard: the welcome screen, the question 'How would you like to use Music Assistant?', the 'Add your music sources' step and the 'Finish setup' recap.">

*From first launch to first song.*

Remember your first day with Music Assistant? Plenty of settings pages, and you had to work out the right order yourself. New users get a much warmer welcome in 2.11, thanks to a setup wizard by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> and <a href="https://github.com/pierosavi" target="_blank" rel="noopener">@pierosavi</a>.

It opens with a simple question: how would you like to use Music Assistant? Go for the full experience with your own library, or keep it simple and connect your music apps to your speakers. Your answer also decides how much Music Assistant shows you, a clean Standard view or an Expert one with every option. From there, the wizard walks you through adding your music and your players, one step at a time, and a short tour shows you around when you're done. And once you know your way around, there's a new place to pick up some extras...

## “I Want It All”

**The Marketplace and the community catalog**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image4.webp" alt="Screenshot of the Marketplace in Music Assistant, with Sonos as the top pick found on the network and a 'Found on your network' row with AirPlay, Bluesound, Chromecast and WiiM.">

*Everything you can add, on one page.*

Music Assistant now comes with more than 140 music sources, players and plugins, and finding the right one used to mean scrolling through a long list. The new Marketplace by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>, with a tidy toolbar and cards from <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a>, puts everything on one page at the top of the settings. Leave your wallet in your pocket, by the way. Everything on the shelves is free.

The Discover section does the digging for you. It shows speakers your server has already spotted on your network, things that go well with what you have (add Spotify, and Spotify Connect is one tap away), and what's new in this release. Each suggestion says why it's there. All of it is worked out on your own server, so nothing about your setup leaves your home.

Then there's the **community catalog**. Some providers make a few people very happy but can't live inside Music Assistant itself, for example because they serve a small niche or don't quite fit the default Music Assistant experience. Those now get a home of their own. Community members build and maintain these providers in their own repositories, and you install, update and remove them from the Marketplace.

The catalog is opt-in and its providers are clearly labeled, because their authors look after them and the Music Assistant team doesn't test or support them. A few that caught our eye: Roku SoundBridge support by <a href="https://github.com/pgenera" target="_blank" rel="noopener">@pgenera</a>, myNoise soundscapes by <a href="https://github.com/eyecreate" target="_blank" rel="noopener">@eyecreate</a>, DJ sets from hearthis.at by <a href="https://github.com/HearthisAt" target="_blank" rel="noopener">@HearthisAt</a> and 5.1 and 7.1 audio output by <a href="https://github.com/iVolt1" target="_blank" rel="noopener">@iVolt1</a>. Built something yourself? The <a href="https://github.com/music-assistant/community-provider-template" target="_blank" rel="noopener">provider template</a> gets you started.

One catalog entry, by <a href="https://github.com/ChrisMisker" target="_blank" rel="noopener">@ChrisMisker</a>, recognizes the song that's playing on your turntable, a nice match for that new Sendspin source.

## “Pocketful of Sunshine”

**The mobile app lands in the app stores**

<img src="/images/blog/2026/12/16/music-assistant-2-11/image5.webp" alt="Animation of the Music Assistant mobile app on Android and iOS, each with three phone screens side by side: the Discover page, the artist page of Queen and the player with the album News Of The World.">

*Your music, in your pocket.*

A home is nice, but sooner or later you have to pop out for milk. The official Music Assistant app for Android and iOS is available on <a href="https://play.google.com/store/apps/details?id=io.music_assistant.client" target="_blank" rel="noopener">Google Play</a> and in the App Store<!-- TODO: add the App Store link --> 🎉 It's a native app, built by <a href="https://github.com/formatBCE" target="_blank" rel="noopener">@formatBCE</a>, <a href="https://github.com/seadowg" target="_blank" rel="noopener">@seadowg</a> and <a href="https://github.com/teancom" target="_blank" rel="noopener">@teancom</a> with a growing group of contributors.

The app is a remote for every speaker in the house. Pick a player, group a few rooms and set the volume of each one, with the controls always one tap away. Your phone is also a player of its own. Music keeps playing when you lock the screen or switch apps, with controls on the lock screen, and it follows you out the door through remote access.

The app supports Android Auto and Apple CarPlay, so you can browse your library and manage the queue from the dashboard in your car. Android Auto also takes voice requests through Google Assistant.

And believe it or not, there's still more to unpack...

## “More Than a Feeling”

**More than one blog can hold**

Here's a rundown of everything else in 2.11:

**New music sources**

* **Yoto:** play your Yoto cards on any speaker (by <a href="https://github.com/pantsman0" target="_blank" rel="noopener">@pantsman0</a>)
* **iHeartRadio:** live radio, podcasts and artist stations (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>)
* **Global Player:** UK radio like Capital, Heart and Classic FM (by <a href="https://github.com/scarrington76" target="_blank" rel="noopener">@scarrington76</a>)
* **CBC Listen:** Canadian public radio and podcasts (by <a href="https://github.com/iwismer" target="_blank" rel="noopener">@iwismer</a>)
* **DR LYD:** Danish public radio and podcasts (by <a href="https://github.com/mikkelke" target="_blank" rel="noopener">@mikkelke</a>)
* **VRT MAX:** live radio from the Flemish public broadcaster (by <a href="https://github.com/bollewolle" target="_blank" rel="noopener">@bollewolle</a>)
* **FIP:** Radio France's FIP and its webradios, with live song details (by <a href="https://github.com/culmat" target="_blank" rel="noopener">@culmat</a>)
* **Sunshine Live:** German electronic music radio (by <a href="https://github.com/jordiboehme" target="_blank" rel="noopener">@jordiboehme</a>)
* **Telmore Musik:** stream from the Danish music service (by <a href="https://github.com/math625f" target="_blank" rel="noopener">@math625f</a>)
* **BookOrbit:** audiobooks from your own BookOrbit server (by <a href="https://github.com/justinwoodland" target="_blank" rel="noopener">@justinwoodland</a>)
* **Yandex Disk:** music, audiobooks and podcasts from your cloud drive (by <a href="https://github.com/trudenboy" target="_blank" rel="noopener">@trudenboy</a>)
* **FeiNiu Music:** your FeiNiu music library in Music Assistant (by <a href="https://github.com/neqq3" target="_blank" rel="noopener">@neqq3</a>)

**New player support**

* **Teufel Raumfeld:** control your Raumfeld multiroom speakers (by <a href="https://github.com/Simanias" target="_blank" rel="noopener">@Simanias</a>)
* **Stereo pairs and home theaters:** Sonos, HomePod and WiiM sets show up as one player (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Sonos and HEOS line-in:** play one speaker's input on the others (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Sonos portables:** sleeping portable speakers wake up automatically (by <a href="https://github.com/MarvinSchenkel" target="_blank" rel="noopener">@MarvinSchenkel</a>)

**Other noteworthy changes**

* **Smart Fades:** smoother blends on tricky transitions, and Smart Shuffle now lines up tracks by tempo and key (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> and <a href="https://github.com/leonkdk" target="_blank" rel="noopener">@leonkdk</a>)
* **Autoplay on by default:** the music keeps going when your queue ends, and Autoplay's picks wait in their own section below the tracks you queued (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Playlist reordering:** rearrange playlists on Spotify, Tidal, Qobuz, Deezer, YouTube Music, Jellyfin and more (by <a href="https://github.com/pcc0x" target="_blank" rel="noopener">@pcc0x</a>, <a href="https://github.com/apophisnow" target="_blank" rel="noopener">@apophisnow</a>, <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>, <a href="https://github.com/jdaberkow" target="_blank" rel="noopener">@jdaberkow</a>, <a href="https://github.com/MarvinSchenkel" target="_blank" rel="noopener">@MarvinSchenkel</a>, <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> and <a href="https://github.com/tobernguyen" target="_blank" rel="noopener">@tobernguyen</a>)
* **Playlist migration:** move a playlist from one music service to another (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **Smart playlists from folders:** point a smart playlist at a folder and it keeps up as you add music (by <a href="https://github.com/DerGary" target="_blank" rel="noopener">@DerGary</a>)
* **AI playlist covers:** let an AI image model draw the covers for your playlists and, if you like, write a short description for each one (by <a href="https://github.com/ryanmac8" target="_blank" rel="noopener">@ryanmac8</a>)
* **Share links:** send a track, album or artist to a friend, whatever service they use (by <a href="https://github.com/dmoo500" target="_blank" rel="noopener">@dmoo500</a>)
* **Built-in MCP server:** let AI assistants search your music and control playback (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a>)
* **AI DJ talk-over:** your radio host talks over the intro of the next song (by <a href="https://github.com/marcelveldt" target="_blank" rel="noopener">@marcelveldt</a> and <a href="https://github.com/jpittelkow" target="_blank" rel="noopener">@jpittelkow</a>)
* **Music Quiz Title Reveal:** a new game for quiz night (by <a href="https://github.com/justinladwig" target="_blank" rel="noopener">@justinladwig</a>)
* **Better podcasts:** seek back and forward buttons, synced transcripts, chapters, full descriptions, season and episode numbers and a page for every episode (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>, <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a> and <a href="https://github.com/pierosavi" target="_blank" rel="noopener">@pierosavi</a>)
* **Bookmarks:** save your spot in audiobooks and podcast episodes (by <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a>)
* **Chapter sleep timer:** stop playback when the chapter ends (by <a href="https://github.com/fmunkes" target="_blank" rel="noopener">@fmunkes</a>)
* **Lights that follow along:** the new WLED Audio Sync and LIFX plugins move your lights to the music (by <a href="https://github.com/netmindz" target="_blank" rel="noopener">@netmindz</a> and <a href="https://github.com/sonic1200" target="_blank" rel="noopener">@sonic1200</a>)
* **Jump to a letter:** skip straight to "S" in your artists, albums and tracks (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>)
* **Local metadata:** serve your own artist images and biographies from a folder (by <a href="https://github.com/OzGav" target="_blank" rel="noopener">@OzGav</a>)
* **BPM, key and energy:** see the tempo, Camelot key and energy level of your tracks (by <a href="https://github.com/MarvinSchenkel" target="_blank" rel="noopener">@MarvinSchenkel</a> and <a href="https://github.com/stvncode" target="_blank" rel="noopener">@stvncode</a>)
* **AudioMuse-AI:** similar tracks and free-text search from your AudioMuse-AI server (by <a href="https://github.com/NeptuneHub" target="_blank" rel="noopener">@NeptuneHub</a>)

Want the full list? Head over to the <a href="https://github.com/music-assistant/server/releases/tag/2.11.0" target="_blank" rel="noopener">release notes</a> for everything that's new 👀

## “Thank You for the Music”

**See you at the next housewarming**

Music Assistant 2.11 gives everyone in the house a place for their own music, with new pages to browse, a Marketplace to explore and a wizard that helps newcomers settle in. New around here? Our [getting started guide](/) will have you up and running in no time.

Releases run on a three-month cadence, and the next one is already taking shape. For a look behind the scenes, join <a href="https://discord.com/channels/753947050995089438/1083643113484070953" target="_blank" rel="noopener">our beta channel</a> to try new features while we build them, or share your ideas on the <a href="https://github.com/orgs/music-assistant/discussions/categories/feature-requests-and-ideas" target="_blank" rel="noopener">feature requests page</a>. And if you just want to say hi, drop by <a href="https://discord.com/invite/kaVm8hGpne" target="_blank" rel="noopener">Discord</a>. Our door is always open.
