---
title: Statistics
description: See what you listen to most and when, and look back on the past three months with your seasonal wrap.
---

# Statistics

Which artist do you play most? Are you an early bird or a night owl? The Statistics page shows what you have been playing in Music Assistant, from all your music sources together.

![The Statistics page, with a banner for the seasonal wrap and the number of plays at the top, and cards for the number one artist, listening times, genres and release years below](/assets/screenshots/statistics/statistics-page.png)

## Opening the page

Select your name at the bottom of the menu and choose **Statistics**. On a phone, tap the menu icon at the bottom left first.

The [Discover](/ui/#view---discover) page also has a **Statistics** row, with your number of plays and your top artist, album and track. **All statistics** in that row opens the full page. The row appears after your first play.

Under **Period**, choose **Today**, **Last 7 days**, **Last 30 days**, **Last 365 days** or **All Time**.

## Whose plays you see

Everyone sees their own plays. A play counts for the person who started the music or added it to the queue. When Home Assistant does not know who asked for the music, as with an automation or a voice satellite, the play counts for the account the integration signs in with, unless the action names a user.

Administrators can also see the plays of other users: they have a **Users** list at the top of the page, to pick one or more users, or **All users** for the whole household together.

## What the cards show

- <b>The large card at the top.</b> How many plays you had, with a chart, the average and your busiest moments
- <b>Your number one artist.</b> The artist you played most, and their share of your plays
- <b>When you listen.</b> The three hours in a row with the most plays
- <b>Top genre.</b> The genres you play most
- <b>Release years.</b> The decades your music comes from
- <b>Top artists by listening time.</b> The artists you spent the most minutes with
- <b>Your week by the hour.</b> Your plays for every weekday and hour
- <b>Most played tracks.</b> Up to ten of your most played tracks, ready to play again
- <b>Top tracks.</b> Up to 50 tracks, with how often you played each. The **Albums**, **Artists** and **Playlists** tabs show the same for those

A track counts as a play once it has played nearly to the end, so a track you skip halfway is not counted. Listening time is an estimate: every play counts for the full length of the track.

## Hiding tracks

To keep a track out of your statistics, such as a lullaby you play every night, right-click it (long-press on touch) and choose **Hide from statistics**. You find this on your own statistics only: in **Most played tracks**, on the **Tracks** tab of **Top tracks**, and on your top track in the **Statistics** row on Discover.

All plays of a hidden track are left out of your statistics: it does not count as a track or towards its artist, album or genre, also not in your seasonal wrap. The plays stay in your play history, and other users' statistics do not change.

**Manage hidden tracks** at the top of the Statistics page opens the list of **Hidden tracks**. Use the eye button next to a track to bring it back. If you delete a hidden track from your library, plays from its music service can show up again; hide it once more.

## Your seasonal wrap

Four times a year you get a wrap, a short slideshow about your last three months of listening. It is always about your own plays, also for administrators.

![The first slide of a seasonal wrap, with the total listening time and the number of plays, tracks and artists](/assets/screenshots/statistics/seasonal-wrap.png)

| Months | Ready from |
|:--|:--|
| December to February | 1 March |
| March to May | 1 June |
| June to August | 1 September |
| September to November | 1 December |

The first wrap covers December 2026 to February 2027, so it is ready from 1 March 2027. You need at least 50 finished track plays in the three months to get one.

A new wrap usually opens by itself the first time you open Music Assistant after it is ready. You can watch it again whenever you like with **View** in the banner at the top of the Statistics page, until the next wrap period ends.

Use the arrows to go through the slides, or swipe on a phone:

- Your total listening time
- **Top artists**
- **Top tracks**
- **When you listen**, with your busiest day and your longest streak of days with music
- **Your taste**, with your genres and release years
- Your three months in short

A slide is left out when there is nothing to show on it.

On the last slide, **Play my mix** plays your most played tracks of those months, up to ten. **Save as playlist** keeps them as a playlist in Music Assistant.

The wrap can also compare your listening time with the three months before, and show how many artists were new to you and which of them you played most. This needs a full history of those earlier months, so your first wraps usually do not include it.

## Known Issues / Notes

- Music Assistant keeps this history since version 2.11, so anything you played before that version is not included
- Music you play outside Music Assistant is not counted, for example in the app of your streaming service. The same goes for [live sources](/live-sources/), such as Spotify Connect or a line-in. Only audiobooks and podcast episodes that you finish in another app do count, when their source syncs your progress, such as [Audiobookshelf](/music-providers/audiobookshelf/)
- Podcast episodes and audiobooks count towards the total number of plays, so they also affect the percentage shown in **Your number one artist**. They count in **When you listen** and **Your week by the hour** too. The other cards are about music only
- Live radio has no end, so it rarely counts as a play, and the songs on it are not counted. On a station that plays separate songs, such as one from [Pandora](/music-providers/pandora/), every song you finish does count
- **Top genre**, **Release years** and **Top albums** only include tracks in your library, and only when the genre, year or album is known
- The **Playlists** tab counts each time you play a playlist or add it to the queue
