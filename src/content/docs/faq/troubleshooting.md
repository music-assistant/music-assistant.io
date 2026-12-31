---
title: Troubleshooting
description: Common Problems and Fixes
---

# Troubleshooting

## The troubleshooter

Music Assistant has a troubleshooter for the most common problems with players, music sources and plugins. Pick what you notice, and it suggests the setting that helps, fixes what it can, or helps you report the problem. With an AI engine, it can also look into a problem you describe in your own words. Try it before the rest of this page.

Open it with **Troubleshoot** in any of these places:

- The **Troubleshoot** card in the settings
- The top of **Settings → Players**
- The top of a player's settings, or the ⋮ menu of a player
- The ⋮ menu of a music source or plugin, or the message it shows when it has a problem

The troubleshooter is a series of dialog boxes and it first asks what the problem is about, which is either **A player**, **A music source or plugin** or **Something else**. If the troubleshooter is opened directly from a player, a music source or a plugin, then this first question is skipped. Players are only offered when your role allows you to change player settings, and music sources and plugins only when you may manage them, such as the ones you added yourself.

A suggested setting is filled in for you to check, and changes are applied when you save it.

### A player

Choose the player, then the problem you're seeing. The suggestions apply to one [protocol](/settings/individual-player/#output-protocols), named at the top, such as **Via AirPlay**. This is the protocol the player is using now or, if it isn't playing, the one it used last.

- <b>Nothing plays, or only noise.</b> Not every player can play every format, so this suggests the next lower **Playback quality**: from **Lossless, uncompressed** to **Lossless, compressed**, then to **High quality, compressed**. Radio and live sources which are set to the level the player can't play, or a higher one, are moved down to the new level too. If, after trying one level down, the player is still silent, then open the troubleshooter again to try a further level down. This option only appears while there's a lower level left to try, or another address to suggest (see below). AirPlay has no lower levels, so there it only appears when there's an address to suggest
- <b>Playback stutters, drops out or stops after a few seconds.</b> Suggests **Playback quality** on **High quality, compressed**, and the same for radio and live sources where they would otherwise stay lossless. A player in a group plays the audio its group leader fetches, so the leader gets the same change. When no setting is left to change, it shows a short checklist for the Wi-Fi of the player first, with **That helps** or **Report the problem**
- <b>A pause or stop between tracks.</b> Suggests **Playback method** on **Continuous stream**. Not offered for players that always play one long stream, such as AirPlay and Snapcast
- <b>Out of sync with other players or the TV.</b> Shows the delay setting of the protocol for you to set, such as **Audio synchronization delay correction** for AirPlay and Squeezelite or **Static playback delay (ms)** for Sendspin. A speaker connected to a TV, AV receiver or amplifier usually plays behind the rest: start from the delay of that device, such as 100 milliseconds, and adjust it until the speaker plays in sync. For a Sendspin player with at least one more Sendspin speaker to measure against, it first asks how you want to fix it: **Measure it with Speaker sync**, which opens that page, or **Set the delay by hand**. That question is left out where your browser cannot use the microphone, such as on a connection without HTTPS. Only offered for players that have such a setting
- <b>Silent or drops out while Music Assistant shows it playing.</b> For AirPlay speakers. Suggests the next step up for **Audio buffer depth**, which keeps more audio queued on the speaker. Pausing, seeking and skipping then take a little longer to be heard
- <b>Silent while Music Assistant shows it playing.</b> This suggestion is for an AirPlay speaker that, the last time it played, did not follow the clock Music Assistant sends to keep playback in time. This also shows as a warning in the log. It is shown instead of the card above, as a deeper buffer does not help then. Pick another [Streaming mode](/player-support/airplay/#advanced-protocol-settings), such as **AirPlay 2 - compatibility mode** or **AirPlay 1 (RAOP)**. A firewall that blocks UDP ports 319 and 320 between the speaker and Music Assistant causes this too
- <b>Plays badly here, but fine another way.</b> This suggestion is for a speaker that Music Assistant can play through more than one protocol, such as AirPlay and Chromecast. It suggests the next protocol for **Preferred output protocol**, which is used from the next time playback starts
- <b>Volume, track info or controls do not follow the player.</b> This explains that the player must be able to reach Music Assistant. The supported setup is to have both on the same network. If you use separate networks (VLANs) or a firewall anyway, allow the player to connect to Music Assistant. It ends with **That helps** or **Report the problem**
- <b>Troubleshoot with the help of AI.</b> Describe the problem in your own words and an AI engine looks into it, see [Troubleshoot with the help of AI](#troubleshoot-with-the-help-of-ai). Only offered when Music Assistant has an AI engine
- <b>My problem is not listed, or nothing helped.</b> Goes on to [reporting the problem](#reporting-a-problem). For many players it first asks whether you want to do that, or [try other delivery options](#try-other-delivery-options)

Saving can reload the player, so playback stops for a moment. Play a track or two to check.

When the player reaches Music Assistant on another address than the <b>Published IP address</b> under [Audio streaming](/settings/core/#audio-streaming), <b>Nothing plays, or only noise</b> and <b>Playback stutters, drops out or stops after a few seconds</b> suggest that address first, as no other setting helps while the player cannot reach the address it gets. Only an address on the player's own network is suggested, and not when other players rely on the current address. Saving restarts audio streaming, so playback stops for a moment on all your players.

Missing from the list of players? Pick **My player is not listed**. When something under **Player support** failed to start, which can keep a player from being found, it offers to look into that. Otherwise it points to the [checklist for players that are not found](/faq/networking/#checklist-my-players-are-not-being-discovered), and then to reporting the problem.

#### Try other delivery options

Some players only play well when they get their music in a slightly different way. **Try other delivery options** lets you test that on your player. Only use it when a maintainer of Music Assistant asks you to, for example in answer to your problem report, and only change the options they ask for. It is a temporary test so nothing is saved.

1. Open the troubleshooter of the player, pick **My problem is not listed, or nothing helped** and then **Try other delivery options**.
2. The options the player uses now are already selected. Change the ones you were asked to change, and pick **Finish**. When the player is playing, the music stops for a moment and starts again.
3. Play again what went wrong before.
4. Open the troubleshooter again, pick **My problem is not listed, or nothing helped** and then **Report the problem**. Send the report even if the test fixed the problem, and include whether it helped. The report shows the options you switched on or off, so do this while the test still runs.

To go back to normal, pick **Stop trying** in the same place, or restart Music Assistant.

These are the options, and when a maintainer can ask you to try them:

- <b>Tracks as files.</b> For a player that needs to know how long a track is, for example to pause, resume or seek in it
- <b>Files of the full length.</b> For a player that shows an error, beeps or plays the track again when it gets to the end of a track
- <b>A length on every stream.</b> For a player that stops, or keeps repeating the same piece of audio, for example with radio
- <b>WAV with size zero.</b> For a player that stops by itself after a long time of radio or a **Continuous stream** in **Lossless, uncompressed**
- <b>Radio and live sources as a file with a length.</b> For a player that plays radio for only a few seconds, or not at all
- <b>Clear the old next track before new music starts.</b> For a DLNA player that goes on with an old track after an announcement. Only DLNA players have this option

The test only changes the player you opened the troubleshooter for. A player that is synced to another player gets its music through that player, so the troubleshooter tells you which one that is. Open the troubleshooter of that player instead, or take your player out of the group first.

Players that get their music in a way of their own, such as AirPlay, Snapcast and Sendspin players, do not have these options, and neither does a group you made in Music Assistant. They go straight on to reporting the problem.

### A music source or plugin

Pick the music source or plugin, then what you notice.

- <b>It shows an error or does not work.</b> Only offered while it has a problem. When it needs you to sign in again, it goes straight on to **Reconfigure**. When the service asked Music Assistant to wait because of too many requests, it explains that this clears by itself. Otherwise it starts it again, and goes on to reporting the problem when that does not help
- <b>Something is missing from my library.</b> For music sources that import into your library. Pick what is missing, such as albums or playlists. When importing those is switched off, it offers to switch it on, and the next library sync imports them. When the last sync ran into problems, it shows them with **Sync again now**. While a sync runs, the missing items can still show up, so look again once it is done
- <b>Problems of its own.</b> Some music sources add problems that are particular to them. On [YouTube Music](/music-providers/youtube-music/), **Tracks do not start, or take long to start** suggests **Stable** for its **Stream resolver profile**
- <b>Troubleshoot with the help of AI.</b> Describe the problem in your own words and an AI engine looks into it, see [Troubleshoot with the help of AI](#troubleshoot-with-the-help-of-ai). Only offered when Music Assistant has an AI engine
- <b>My problem is not listed, or nothing helped.</b> Goes on to [reporting the problem](#reporting-a-problem)

### Troubleshoot with the help of AI

When Music Assistant has an AI engine, set up under [**Settings → AI**](/settings/ai/), the troubleshooter offers **Troubleshoot with the help of AI** among the problems of a player, a music source or a plugin. After **Something else**, it asks whether you want its help or to report the problem right away. It always asks the default AI engine.

Describe in your own words what you do, what happens and what you expected instead, then pick **Next**. Below the text, the step names the AI engine your description goes to. The answer can take a minute. It says what most likely causes the problem and what you can try, in the language you wrote in. An AI engine can be wrong, so check what it says before you change anything. Then pick:

- <b>Change the settings it suggests.</b> Only offered when it suggests settings. Saving can restart the player, music source or plugin, so playback can stop for a moment
- <b>Report the problem.</b> Goes on to [reporting the problem](#reporting-a-problem), with your description and what the AI engine made of it in the report
- <b>That helps.</b> Closes the troubleshooter

When the AI engine gives no answer, pick **Try again** or **Report the problem**.

#### What the AI engine gets

Along with your description, the AI engine gets the version of Music Assistant and what the problem is about. For a player, that is the make and model of the device, the protocol it plays through and its state. For a music source or plugin, it is its kind, such as Spotify, with its status and error. It also gets those of their settings that are a switch, a number or a fixed choice, and the recent errors of that protocol, music source or plugin. For **Something else**, it only gets the kinds of music sources, players and plugins you use, such as Spotify and AirPlay.

It never gets passwords, addresses, settings you type text into, or the names of your players, music sources and accounts, which are also taken out of the errors. Whether the AI engine runs on your own hardware or in the cloud depends on how you set it up.

### Reporting a problem

When the troubleshooter has no fix, or you pick **Something else**, it helps you report the problem to the Music Assistant team. Reports go through GitHub, which needs a free GitHub account.

Administrators also get **Download diagnostics**. Download the file first, then drag it into your report.

The report on GitHub starts out filled in with the version of Music Assistant and, for a player or music source, a title and the details the team needs, such as the make and model of the player and its playback settings, or the error of the music source. It never holds the names you gave your players or music sources. Describe what happened in your own words. After **Troubleshoot with the help of AI** that is filled in already: your description under **What happened?**, and what the AI engine made of it under **AI analysis**. A music source or plugin from the community catalog can send you to its own issue tracker instead.

## First things to try

**Logs.** Look in the logs and try and resolve any errors you see there particularly those related to [tagging](/music-providers/local-files/#tagging-files). Connection errors are symptomatic of networking problems (including Adguard or pi-hole blocking) or container misconfiguration.

**Complex networks.** One of the most common sources of problems is running MA with complex network configurations. These include running behind VPNs, across subnets or VLANs, behind firewalls, using local SSL or reverse proxies, or inside containers (except when using our recommended Docker Compose configuration). See [Networking Basics](/faq/networking/) for a plain-language explanation of these terms.

These configurations may work, but they are not officially supported and can introduce issues that are difficult to distinguish from application bugs. If you encounter a problem while using one of these configurations, please reproduce it in a supported environment before opening a support request or bug report. We cannot investigate issues that cannot be reproduced on a supported setup. Search Discord for these problems as users have regularly reported these issues and found that it is their setup that was causing the fault; their solution might help you.

**Ad blockers and DNS filters.** Increasingly, we are seeing reports from users which are caused by their use of tools such as AdGuard, Pi-hole, pfSense etc. If your problem relates to being unable to stream or if there are errors in the logs related to unreachable addresses or timeouts then disable all of these tools before seeking help. Just applying a rule is insufficient, the problem must be present with these tools completely disabled.  

**Unsupported installs.** For clarity, running installation options other than HAOS (Home Assistant Operating System) or simple docker and/or more complex network setups is at your own risk and we do not have the capacity to provide direct support (e.g Kubernetes is not supported).

**Stream settings.** There are settings available under **Audio streaming** in [**Settings → System → Network**](/settings/core/#audio-streaming) and then select the "Show advanced settings" toggle, that might help you if you have non-standard setups. If you are running MA in your own docker container then make sure you have the correct PUBLISHED IP ADDRESS set. Ensure containers are in HOST networking mode and note the extra privileges in the [example docker command](/installation/#docker-image).

**Player discovery.** Most players are discovered automatically. They announce themselves on the network and MA listens for those announcements (a technique called mDNS/multicast, [explained in plain language here](/faq/networking/)). If your players do not get discovered it means something on your network is blocking those announcements. Work through the [discovery checklist](/faq/networking/#checklist-my-players-are-not-being-discovered); the most common causes are guest Wi-Fi networks, VPNs, and router settings that filter multicast traffic. If your server is on more than one network, check that the [network of your players and devices](/settings/core/#audio-streaming) is the one your speakers are on. Business-grade network equipment tends to block multicast traffic as much as possible as it hurts performance when there are many clients, but in a home setup it is mandatory because all home gear relies on it. Users of Ubiquiti devices must ensure the setting `Multicast to Unicast` is turned OFF.

**Home Assistant URL.** Make sure the HA internal url is set correctly. HA SETTINGS >> SYSTEM >> NETWORK >> Home Assistant URL >> Local network (set to automatic or use your internal HA IP). If it is automatic you can try changing it to http://your.internal.ip:8123/

**WiFi and bandwidth.** MA streams at high quality which may max out poor network connections. If possible use wired connections for MA players. What a player is sent is set by its [Playback quality](/settings/individual-player/#playback-quality), not by the file you play, so playing a low quality MP3 will not change the apparent performance. If you experience stuttering or other interrupted playback issues which are not apparent on wired players or those close to your access points then poor WiFi is likely to blame. You will need to improve your WiFi coverage. Setting a player's playback quality to **High quality, compressed** lowers the bandwidth it needs.

**Physical devices.** Check the physical device settings. There have been numerous reports where the issue was actually a setting external to MA such as receivers set to repeat tracks or ESP devices with incorrect arguments passed on install.

**File tagging.** Ensure local files are [tagged properly](/music-providers/local-files/#tagging-files).

**Playback.** If the player is found and starts, but stutters, cuts out, leaves gaps between tracks or shows nothing on its display, see [the player plays, but not properly](#the-player-plays-but-not-properly) below.

**The volume changes during a track.** If the volume changes once partway through a track the first time you play it, that's expected. See [the volume changes during a track](#the-volume-changes-during-a-track) below.

**Authentication.** If it is a music source issue and the source requires authentication then clear the authentication and re-login.

**Browser.** If it is a frontend issue or related to logging in to a provider or source which requires redirection to another website then try a different browser. If you are trying on a mobile device then try on a laptop or PC. Firefox and Safari are known to have deficiencies.

**Isolate the fault.** Narrow the fault down to a single player or music source. Play the same content on a different player, then play something from a different music source on the original player. If you only have one player then the [built-in web player](/player-support/sendspin/#the-web-player) can be switched on in any browser; if you only have one music source then try a radio station. Knowing that a player works with one source but not another, or that one player fails where the others are fine, tells you where the problem is not.

**Provider documentation.** Every [player provider](/player-support/) and [music source](/music-providers/) page has its own Known Issues section, and several add troubleshooting steps for that device or service. Check the page for whichever one you are using before going further. 

**Voice.** For voice problems refer to <a href="https://www.home-assistant.io/voice_control/troubleshooting/" target="_blank" rel="noopener noreferrer">Home Assistant Voice Troubleshooting</a>, and to [Voice Control](/integration/voice/) for how Music Assistant fits in. If you are not using HOME ASSISTANT as your Conversation Agent then you must seek assistance in the HA forums first. If they direct you back to this project then make it clear in your report that you are using a LLM as the Conversation Agent and include the reasons why the HA support network wasn't able to help.

**Power cycling.** Try power cycling the physical player(s) if they won't connect or if there is no sound.

**Known problems and restarts.** Check the GitHub Issues and Discord to see if it is a known problem. If not try restarting MA, try restarting HA, and try a full HOST REBOOT (in that order). If it is an integration problem then trying removing it via the HA settings then restart HA then reinstall.

## How to report an issue

The quickest route is the troubleshooter, which starts the report for you with the details it knows, see [Reporting a problem](#reporting-a-problem).

Before you raise an issue [read this first](/support/). Report issues using the template with as much detail as possible. Often posts aren’t clear about exactly what is typed where, how something is configured or what series of menus are selected. Screenshots can be helpful. 

DOWNLOAD and ATTACH the diagnostics report from [**Settings → System → Diagnostics**](/settings/core/#diagnostics). This is the single most useful thing you can give us and it should be included in every report.

DOWNLOAD and ATTACH complete logs from [**Settings → System → Diagnostics**](/settings/core/#diagnostics). These are optional to begin with as we may ask for more detailed logging once we have read the diagnostics report, but attaching them from the start does no harm. Enabling debug logging is ok if the default level is providing no useful information. It is not recommended to run debug logging at a global level for daily use as it has a resource overhead; only do so in the case of problems. Do NOT use verbose logging level on a global level because it makes the logs practically unreadable. If really needed, but only by dev request, verbose logging may be enabled on a PER provider/source basis.

You can also look in the Browser console when you have front end issues which in Chrome browser is --> F12 for developer tools --> console. 

<a href="https://contributors.music-assistant.io/without-code/report-a-bug/" target="_blank" rel="noopener noreferrer">Report a bug well</a> on the contributors site shows what makes a good report and where it goes.

## A provider or source isn't working

Navigate to MA settings and inspect the provider or source entry. If there is a red circle with an exclamation mark next to it then hover over that icon to see the error message.

![image](/assets/screenshots/setup_error.png)

Pick **Troubleshoot** in the message on its page, or in its ⋮ menu. The [troubleshooter](#a-music-source-or-plugin) has you sign in again, starts it again, or helps you report the problem.

The error often makes more sense alongside the setup notes for that provider, so check its own page under [music sources](/music-providers/) or [player providers](/player-support/) as well. Those pages list known issues, and for anything that needs an account or a key they usually explain what a rejected sign in points to.

## Why aren't tracks/albums matching between sources

Matching items between streaming sources is challenging as they do not all provide the same or unique metadata to definitively identify a match. If you think there is an obvious match (eg. same artist and track and album) then please submit an issue report. For more information about how MA uses metadata in various ways see [Metadata](/metadata/)

## My media player is not available or not playing

If the player is found and starts playing but then crackles, skips or stops after a while, that is a different problem and is covered by the [dropout checklist](/faq/networking/#checklist-my-players-drop-out-or-stop-after-a-while). Start with the ping test there, which tells you within a few minutes whether your network is at fault. Note that a player can work perfectly in its manufacturer's own app and still drop out here, because those apps send audio a long way ahead and can hide network faults that Music Assistant cannot.

If the player appears to start normally, with the progress bar advancing and the track details and artwork shown, but no sound comes out of it, check the <b>Published IP address</b> in the [Audio streaming](/settings/core/#audio-streaming) settings under **Settings → System → Network**. This is the address Music Assistant hands to players as the place to fetch audio from, so if it is set to something the player cannot reach on your network the player will sit there looking like it is playing while receiving nothing. The same symptom can come from anything else that blocks the audio connection back to the server, such as a firewall, separate VLANs, a guest network or "client isolation" on your Wi-Fi, or a VPN on the machine running Music Assistant. Even if discovery worked and the player appears normally in the list, that does not mean the audio can get through, so work through [Networking Basics](/faq/networking/) if any of those apply to you.

If one player stays silent or plays only noise while your other players play fine, it may not take the format Music Assistant sends it. Pick **Nothing plays, or only noise** in the [troubleshooter](#a-player), which tries the next **Playback quality**.

For a player that is missing or will not start at all, read on.

First check if the player has been discovered but just isn't appearing in the [Player List](/ui/#player-list). Do this by navigating to [**Settings → Players**](/settings/individual-player/). If the player is there then look for an hourglass ⧖ beside the entry which indicates that, for some reason, the player is unavailable. A reason such as **Pairing required** with a **Start setup** button means the player needs setting up first; [A player that is unavailable or needs setup](/settings/individual-player/#a-player-that-is-unavailable-or-needs-setup) explains both. Also review the **General Settings** for the individual player to determine under what circumstances the player will be hidden in the UI. If the player is not in the settings list either, open the ⋮ menu at the top right of that page and check that **Hide unavailable players** is not switched on.

If the player is not shown in the list of players in the MA settings, the troubleshooter can help: pick **My player is not listed**, see [A player](#a-player). Also review the list of player providers. If your device doesn't support one of the listed protocols then it won't currently work. Review the <a href="https://github.com/orgs/music-assistant/discussions" target="_blank" rel="noopener noreferrer">GitHub Discussions</a> to see if others have requested support and join in the conversation.

If your device does support one of the supported protocols then review the [documentation for that player provider](/player-support/) for known issues and troubleshooting tips specific to it.

If your device still doesn't work and you think it should then review the full logs for discovery information and errors. Review the first things to try at the top of this page as usually if you get this far without identifying why the player isn't working it will be a networking or non-standard installation issue which, generally, you will need to resolve yourself. Search the Github <a href="https://github.com/music-assistant/support/issues" target="_blank" rel="noopener noreferrer">Issues</a>, <a href="https://github.com/orgs/music-assistant/discussions" target="_blank" rel="noopener noreferrer">Discussions</a> and <a href="https://discord.gg/kaVm8hGpne" target="_blank" rel="noopener noreferrer">Discord</a> as likely someone has asked your question before.

## The player plays, but not properly

A player that is found and starts playing, but stutters, cuts out, leaves gaps between tracks or shows nothing on its display, can usually be fixed with one of the protocol settings. They all live on the **Output protocols** page of that player's settings and most are only visible with the `Show advanced settings` toggle on. [Output Protocols](/settings/individual-player/#output-protocols) explains what each one does. The symptoms below say which one to reach for.

The quickest route is the troubleshooter: pick **Troubleshoot** at the top of the player's settings, see [A player](#a-player). It suggests the setting for the most common problems and saves it for you. The symptoms below cover the same settings and a few more.

Change one thing at a time, and give it a track or two before deciding it did not help. Changing any of them reloads the player, so playback stops briefly each time.

**Stuttering or dropouts, mainly on Wi-Fi.** Most players get lossless audio by default, which is the most demanding thing you can put on a weak wireless link. Set **Playback quality** to **High quality, compressed**, which needs far less bandwidth. If a wired player on the same network is fine, the network is the cause rather than Music Assistant, so work through the [dropout checklist](/faq/networking/#checklist-my-players-drop-out-or-stop-after-a-while). Strong signal strength is not proof that the network is healthy. Where you have more than one access point, settings such as transmit power, band steering and channel width matter more than the signal bars, and the checklist covers them.

**Pause or skipping around in a song on the speaker itself does nothing.** On Sonos (S2), DLNA and Google Cast players, this needs **Playback method** set to anything except **Continuous stream**. A DLNA player also needs **Playback quality** set to **Lossless, uncompressed** or **High quality, compressed**. See [Pausing and seeking on the player itself](/settings/individual-player/#pausing-and-seeking-on-the-player-itself). Pausing and skipping always work from Music Assistant.

**A gap between tracks, or playback stopping on the track transition.** Set **Playback method** to **Continuous stream**, which sends the whole queue as one stream instead of one track at a time. The trade-off is that most players then stop showing track information. [Track Queueing](/faq/tech-info/#track-queueing) explains the difference.

**The player shows no track name or artist.** This happens with a continuous stream, a radio station or a live source, because the player receives one long stream rather than separate tracks. Set [Send track info in the stream (ICY)](/settings/individual-player/#send-track-info-in-the-stream-icy) to **Basic**, or to **Full** if you want cover art as well. Some players handle **Full** badly, so step back down if playback becomes unreliable.

**Silence, or a refusal to play higher quality files.** Remove the higher rates from **Sample rates supported by this player**. The rates selected by default are deliberately safe on most players, and anything above them is there for you to try rather than promised to work.

If none of these help, check the [page for your player provider](/player-support/). Each one has a Known Issues section, and some carry troubleshooting steps for problems particular to that device.

## The volume changes during a track

This is [volume normalization](/faq/tech-info/#volume-normalization) correcting its first guess. It can happen once, the first time something plays, and for a radio station on any play, as stations are measured every time. It isn't a bug, so please don't open an issue for it.

When Music Assistant hasn't measured something yet, it guesses the volume from similar things it has measured, such as the same album, artist, podcast or music service. If it has nothing to go on, it uses the **Fixed gain** level. While it plays, the [Loudness Analysis](/audio-analysis/loudness-analysis/) provider measures it. If the guess was clearly wrong, the volume slowly moves to the right level, once, and then stays there:

- Music can only be turned down, after about a minute. This usually happens to a track that's louder than the rest of its artist's music. It doesn't happen when you play an album, as all of its tracks then get the same adjustment.
- Radio, podcasts and audiobooks can be turned up or down, after about 45 seconds.

Once something has been measured, it plays at the right volume from the start. Local files are also measured overnight, so you'll mostly notice this with streaming music, radio and podcasts you haven't played before.

A few things follow from how the measurement is made:

- A track that is skipped shortly after it starts may not have been measured yet. It is measured on a later play instead
- A track that is resumed part way through is not measured on that play
- A radio station, podcast episode or audiobook is measured once you've listened to 10 minutes of it, even if you started partway through

The [Audio Pipeline](/audiopipeline/) view shows the normalization in use for the current track and where the loudness value came from.

If it keeps happening on tracks you have already played through:

**It's a radio station.** A station is measured once you've listened to it for 10 minutes. Until then, each time you tune in it starts from a guess based on your other stations, and its volume can change once after about 45 seconds.

**You'd rather it never changed.** Set the method to **Fallback fixed gain** under [**Settings → Players → Playback**](/settings/playback/#volume-normalization). Anything not measured yet then plays at the same set volume from start to finish. Anything already measured plays as before. **Measured loudness** also stops the change, but anything not measured plays at its own volume, so the volume can jump between tracks.

Only report this if the Audio Pipeline view shows a measured value in use for the track and the volume still changes during it.

## All my media is missing 

Ensure the favourites filter is OFF. At the top of each view is a ❤️. Ensure it is hollow.

If the items of one music source are missing, pick **Something is missing from my library** in the [troubleshooter](#a-music-source-or-plugin) for that source. It checks whether importing them is switched on and whether the last library sync ran into problems.

If you are trying to view playlists through the HA media view then you should note that only favourited playlists will show up and additionally you need to have a MA player selected to see the MA Library. HA's media browser doesn't have any filter or sorting options like MA's frontend has.

## I don't see any tracks or albums for an Artist on a streaming source

See [Library Import Control](/music-providers/#library-import-control)

## My local album art isn’t being picked up

Art embedded in music tracks will always be picked up but folder.jpg images will only be imported if the folder name **exactly** matches the album (except for any characters that are prohibited in folder names. E.g. / )

If there is no local artwork then online providers will be queried very slowly in the background. If the tracks also have no unique MusicBrainz IDs then most providers will return no results at all. See the [provider summary](/metadata/#provider-summary) for what each one needs.

## There isn't any metadata for my music

For local files, you can either fully tag your music (this is preferred and it is recommended to use <a href="https://picard.musicbrainz.org/" target="_blank" rel="noopener noreferrer">Picard</a>) or have an <a href="https://kodi.wiki/view/NFO_files" target="_blank" rel="noopener noreferrer">artist folder with the artist.nfo</a> in there (just like the images) and that will be preferred. Online metadata providers are only queried when there is no local data.

## An artist shows the biography or photos of another artist

Music Assistant has mixed up your artist with another one. The biography, life dates and most photos come from the artist's MusicBrainz ID, so a wrong one shows another artist's details. This can happen when a streaming link is on the wrong artist's page on MusicBrainz, or when the artist has no link there and Music Assistant had to match it by name alone. The log can point to the link involved, with a line starting with `MusicBrainz relates` or `Artist "..." is not on MusicBrainz through`. For local files, check the MusicBrainz IDs in the file tags instead.

To fix it for a streaming artist:

1. Correct the links on MusicBrainz, see <a href="https://contributors.music-assistant.io/without-code/improve-musicbrainz-data/#move-a-link-to-the-right-artist" target="_blank" rel="noopener noreferrer">Move a link to the right artist</a> on the contributors site
2. Wait until Music Assistant can see your edit, see <a href="https://contributors.music-assistant.io/without-code/improve-musicbrainz-data/#when-music-assistant-sees-your-edit" target="_blank" rel="noopener noreferrer">When Music Assistant sees your edit</a> on the contributors site
3. Select **Refresh item** from the artist's ⋮ menu

**Refresh item** checks the links of your artist that the stored MusicBrainz artist does not list. When MusicBrainz now places them on a different artist, Music Assistant moves your artist to it, drops the biography, photos and links of the old artist and removes the links to your other services that came from it. If the right artist is already in your library, the two are merged.

> [!NOTE]
> If you also have the other artist in your library, Music Assistant may have merged the two into one artist, and **Refresh item** then leaves it as it is. Fix the links on MusicBrainz first, then remove the artist from your library and let the next sync add both artists back. The favourites and play history of that artist are lost.

Photos can also come from a music service the artist was matched to by name. If the artist page shows another service with the wrong artist, that match is the cause.

## Some of the playlists are missing

For certain sources (Spotify is a known example) the authentication method used may impact visibility of playlists of certain type. For a Spotify source, see details [here](/music-providers/spotify/#known-issues--notes)

## I have updated but MA looks like the old version or isn’t working

Possibly your browser is using a cached version of the front end. Try forcing a refresh Chrome, Firefox, or Edge for Windows: Press Ctrl+F5 (If that doesn’t work, try Shift+F5 or Ctrl+Shift+R).

if the above doesn’t work look <a href="https://support.thundertech.com/hc/en-us/articles/208095793-Disable-Browser-Caching-Using-Developer-Tools" target="_blank" rel="noopener noreferrer">here for some more options</a>

For the iOS app see <a href="https://community.home-assistant.io/t/anyone-know-how-to-clear-cache-in-the-ios-app/64569/10" target="_blank" rel="noopener noreferrer">here</a>

## The second zone of my amplifier is not seen by MA or MA won't turn on my amplifier

MA is an INPUT to your amplifier. So you need to power on your amplifier and then select the INPUT that MA is streaming to (e.g. AirPlay, DLNA, Chromecast). For this reason MA does not see the amplifier zones it only sees the compatible inputs of the amplifier. 

Some amplifiers may auto turn on when a signal is detected so check the amplifier options. If this functionality is not available then you will need to power on the amplifier via another means which could be by [assigning a HA entity to the player control](/settings/individual-player/#player-controls). 

## My local music isn’t being imported or I’m seeing missing ID3 tag warnings in the logs

This is likely a tagging problem. See [here](/music-providers/local-files/#tagging-files)

## MA is interfering with my Spotify Connect or Other Streaming App

If the MA player is "powered on" from the MA UI then MA understands that it is allowed to take control of the player. This may then happen even though you have started playback via another app but have not started playback via MA. To avoid this situation "power off" the MA player.

## MA is failing to start

If the following error (or similar) is seen in the log:
  ```
  File "/app/venv/lib/python3.12/site-packages/zeroconf/_utils/net.py", line 293, in add_multicast_member
      listen_socket.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, _value)
  OSError: [Errno 105] No buffer space available
  ```
  this is likely to be due to hitting the multicast group limit on the host system. See <a href="https://unix.stackexchange.com/questions/23832/is-there-a-way-to-increase-the-20-multicast-group-limit-per-socket" target="_blank" rel="noopener noreferrer">this explanation</a> for more info

If the above is not the issue then start MA in safe mode:

- With the HA app, select the toggle in the configuration
- With Docker run the container with the environmental variable MASS_SAFE_MODE set to a boolean true value, e.g. "1" or "true"

If MA now starts, you can start any of the providers by clicking "reload" in the settings (click the 3 dots). If one particular provider causes MA to crash then open an issue with the details. Nothing from the [community catalog](/settings/marketplace/#safe-mode) runs in safe mode.

