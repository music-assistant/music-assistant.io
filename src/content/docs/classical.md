---
title: Classical Music
description: How Music Assistant organises classical music by composer, work and performer, and how to tag your files for it
---

# Classical Music

Classical music does not fit the usual artist, album and track layout. A single track has a
composer, often a conductor, an orchestra or ensemble, and soloists. It is usually one movement
of a larger work, and you may own several recordings of that same work.

Music Assistant has a **Classical** view that organises this music by **composer**, **work** and
**performer**. It is an extra way to browse your library. The normal Artists, Albums and Tracks
views do not change.

## When the Classical view appears

The **Classical** entry is in the main menu next to the other library views. It is greyed out
until your library has at least one classical track.

Music Assistant treats a track as classical when any of the following is true:

- it has a classical genre. This is the genre **Classical** or a genre that Music Assistant
  treats as part of it, such as Baroque, Opera, Chamber Music, Concerto, Symphony or Lied. See
  [Genres](/genres/)
- it is tagged `IS_CLASSICAL` = `1`
- on MusicBrainz, its work is a symphony, concerto, mass, opera or another classical type
- it is on a classical album. Music Assistant treats an album as classical when it has a
  classical genre, or when more than half of its tracks are classical on their own.
  Every track on that album is then classical too, even ones with little information

Having a composer or a work alone does not make a track classical. Pop and jazz songs have
composers and works too.

A composer or performer shows in the Classical view once at least one of their classical tracks
is in a work. Until then their tracks are only listed under **Other tracks**.

## What you need

Music Assistant reads the classical details from the tags of your [local
files](/music-providers/local-files/) and completes them with MusicBrainz.

### Tags

The more of these tags your files have, the better the result. The [recommended
tags](#recommended-tags) section below has the full list.

- **A classical genre** (or `IS_CLASSICAL` = `1`). This is the most important tag. Without it,
  Music Assistant ignores the classical tags of the file, unless the work tag itself
  contains a classical form or a catalogue number (for example "Symphony" or "BWV 1048")
- **COMPOSER**. Without it there is nothing to list under Composers
- **MusicBrainz IDs**, especially the Recording ID and Work ID. Music Assistant only adds a track
  to a work when it has a MusicBrainz Work ID for it, from the tags or from the track's recording
  on MusicBrainz. Without one, the track is listed under **Other tracks**
- **WORK**, plus **MOVEMENTNAME**, **MOVEMENT** and **MOVEMENTTOTAL** for multi movement works
- **CONDUCTOR** and **PERFORMER** for the Performers tab

<a href="https://picard.musicbrainz.org" target="_blank" rel="noopener noreferrer">MusicBrainz Picard</a> writes all of these when you match your
albums against MusicBrainz. See
<a href="https://contributors.music-assistant.io/without-code/improve-musicbrainz-data/#tag-your-local-files-with-picard" target="_blank" rel="noopener noreferrer">Tag your local files with Picard</a>
on the contributors site for the options to turn on.

> [!NOTE]
> Music Assistant does not read classical details from CUE sheets yet. The tracks are still
> classical when the audio file has a classical album genre, but they get no composer, performer
> or work credits of their own.

### MusicBrainz

MusicBrainz fills in a lot of what the tags leave out. This happens in a background task called
**Link library to MusicBrainz**. It runs after each library sync and then once every hour, working
through a small batch of items each time. On a large library it can take several days before Music
Assistant has looked up everything. While it runs, a note at the top of the Classical view shows
how much is still to check. Tracks under **Other tracks** move into their works as it goes.

The task only runs while the setting **Link items to your other music services through
MusicBrainz** is on. It is on by default. You find it under **Settings > Music > Metadata >
Settings**, with the advanced settings shown.

## Getting your library ready

The Classical view is built from what is already in your library. A little tidying gives a much
better result, and you can do it before or after updating.

**Tag your classical music.** At the very least, give classical files a classical genre and a
COMPOSER tag. See [What you need](#what-you-need).

**Check what is already tagged classical.** Open **Genres** and pick **Classical**. The albums and
tracks listed there will appear in the Classical view. Look for anything that does not belong,
such as film soundtracks, crossover albums or a pop album tagged Classical by mistake.

This page is a good guide but not the full list. A track can also be classical because of its
`IS_CLASSICAL` tag, its MusicBrainz work, or because most of its album is classical. Once the
Classical view is available, look through its **Performers** tab and the **Other tracks** lists
on the composer and performer pages.

**Take out what you do not want.** Either:

- remove the classical genre (and any `IS_CLASSICAL` tag) from the files and rescan, or
- open the album or track, right-click (or long-press) the Classical genre and choose
  **Exclude genre**. This changes nothing in your files and takes effect straight away

If you exclude the genre on an album, also exclude it on any of its tracks that have the genre
themselves. Otherwise they stay classical.

## How Music Assistant works out the details

Every work in the Classical view is a work on MusicBrainz. Music Assistant never guesses a work
from a name. It either puts a track in its exact work, or lists it under **Other tracks**.

### 1. The work comes from its MusicBrainz Work ID

Music Assistant puts a track in a work only by its MusicBrainz Work ID. It finds that ID in:

- the **MusicBrainz Work ID** tag of the file, or
- the track's recording on MusicBrainz, when that recording is linked to its work there

The Work ID wins over the title and the WORK tag. When a track's recording contains several
numbers of one work, such as a few arias from the same act, Music Assistant treats the track as a
recording of that work.

### 2. Your tags

- Music Assistant uses the **WORK** tag as the work name until it has looked the work up on
  MusicBrainz. If the tag ends with a numbered movement, as in "Symphony No. 5 in C minor, Op. 67:
  I. Allegro con brio", Music Assistant splits the movement off
- The movement name comes from the **movement tags**
- The credits come from **COMPOSER**, **CONDUCTOR**, **PERFORMER**, **LYRICIST** and **ARRANGER**

### 3. The track title

From a title like **"Work: I. Movement"**, Music Assistant reads the movement name. It never uses
a title to decide which work a track belongs to, and never takes the composer from a title.

### 4. MusicBrainz

For each work, Music Assistant takes these details from MusicBrainz:

- the name of the work, in your preferred language when MusicBrainz has it, or else in English or
  under its original title
- the work type (symphony, concerto, opera and so on), composition year, key and catalogue numbers
- the composer, when the work has none yet. Music Assistant then also credits the composer on the
  work's tracks. This only works when the composer is already in your library
- the full list of movements, in MusicBrainz's order
- the larger work it belongs to, such as the opera an aria is from
- arrangements, linked both ways to the original work when both are in your library

When two works turn out to be the same MusicBrainz work, Music Assistant merges them into one.

Music Assistant finds the MusicBrainz recording of a track by its Recording ID, by the track order
on the album's MusicBrainz release, by its ISRC codes or, as a last resort, by a name search. It
does not trust a recording found only by a name search, because many performances share the same
names. The track then gets no work, no performers and no year from it. For the other classical
tracks, Music Assistant also takes the year of recording from the recording, and the exact roles
of the performers the track already credits. When a track credits no performers, it takes them
from the recording too.

For the composers and performers it finds on MusicBrainz, Music Assistant takes their full name, a
surname first sort name, their life dates and their country.

For a work with a Wikipedia article, Music Assistant shows the start of the article as notes on the
work's page, in your language or else in English. It also shows links to Wikipedia, AllMusic and
IMSLP when MusicBrainz has them.

### Periods

Each composer gets a period: Medieval, Renaissance, Baroque, Classical, Romantic, Modern or
Contemporary.

- **From your genre tags first.** A genre such as Baroque, Romantic, 20th Century or
  "Classical Period" on the composer's `artist.nfo`, on the album or on the track sets the
  period. The plain genre "Classical" does not, because it stands
  for the whole tradition
- **Otherwise from the composer's life dates** on MusicBrainz, based on the middle of their working
  life. A composer without a known birth year gets no period

Because tags come first, you can use a genre tag to put a composer in the period you think fits,
for example Beethoven under Romantic.

## Keeping your library up to date

Once Music Assistant has found an item on MusicBrainz, it does not read the item's classical
details there again on its own. After you change something on MusicBrainz, use one of the two
buttons in an item's menu to bring the change into your library.

| You changed | Use | On |
|:--|:--|:--|
| A recording on MusicBrainz, such as its work link or its performers | **Update metadata** | the album |
| A composer or performer on MusicBrainz, such as their name or life dates | **Refresh item** | the artist |
| A work on MusicBrainz, such as its name, its parts or their order | **Refresh item** | the work, or any part of it |
| The tags of your files | nothing, the next library scan picks them up, or **Refresh item** on the album to see it straight away | |
| The work tags of a file, so the track is now another movement of the same work | **Refresh item** | the work, after the scan, so the track gets its new movement number |
| Performers still look wrong after an update, for example someone removed on MusicBrainz is still shown | **Refresh item** | the album |

Music Assistant puts the tags of your files first. If a file has MusicBrainz Work ID tags,
for example from Picard, a work link you change on MusicBrainz only reaches that track after you
retag the file.

What the two buttons do:

- **Update metadata** reads the item from MusicBrainz again, instead of using the copy Music
  Assistant keeps for 30 days, and asks your other music and metadata sources again. It replaces
  outdated details such as a biography, label or dates, and adds new performers and a new work
  link. It never removes performers, and genres, pictures and links are only added
- **Refresh item** reads the item again from your files and then from MusicBrainz. Music
  Assistant rebuilds the performers from the tags and MusicBrainz, so anyone removed in either place
  disappears. On a
  work, it reloads the whole work from MusicBrainz, such as an opera with all its acts, whichever
  part of it you start from.
  A large opera can take a minute or two

> [!NOTE]
> Music Assistant reads MusicBrainz through its own copy of the database, which is updated once a
> day at 04:00 GMT. A change you make on musicbrainz.org can take up to a day to reach Music Assistant. Some MusicBrainz edits also go to a vote first, which can take up to 7 days.

## Limitations

- Tracks without a MusicBrainz work are listed under **Other tracks**, even when their title or WORK tag makes the work clear. This happens when the track's recording is not on MusicBrainz, has no work link there, or Music Assistant only found it by a name search
- Music Assistant only joins another spelling of a composer's name to the right composer when MusicBrainz lists that spelling as one of their names and no other person there has it. A tag with only "Bach" or "Strauss" stays a separate composer
- A composer or performer whose classical tracks are all under **Other tracks** gets no card in the Composers or Performers tab
- Composers that Music Assistant does not find on MusicBrainz get no extra details, sort under their first name and have no period
- After 30 to 90 days, Music Assistant looks again on its own for albums and composers it did not find on MusicBrainz, and for recordings that listed no performers. Changes to items it has already found only come in through the buttons in [Keeping your library up to date](#keeping-your-library-up-to-date)
- One work can show up as several works with the same name. This happens when the recordings of one album are linked on MusicBrainz to different versions of the work, such as an edition-specific work for some movements and the general work for others. Music Assistant follows those links exactly. On MusicBrainz, open the release, select **Edit relationships**, and link every recording to the movements of the same version of the work
- A track can sit in a different version of its work than the rest of its album. This happens when MusicBrainz has the same performance twice, as two recordings on different releases, and the track's ISRC code is on the other copy. Music Assistant then follows that copy's work link. Merge the two recordings on MusicBrainz, then use **Refresh item** on the album
- Music Assistant does not read classical details from CUE sheets

Most of these are fixed by better data on MusicBrainz. See
<a href="https://contributors.music-assistant.io/without-code/improve-musicbrainz-data/" target="_blank" rel="noopener noreferrer">Improve MusicBrainz data</a>
on the contributors site for how to do that.

## Recommended tags

The tag names below are the ones MusicBrainz Picard uses. Your tagger writes them in the right
form for each file format. See the <a href="https://picard-docs.musicbrainz.org/en/latest/_static/MusicBrainz_Picard_Tag_Map.html" target="_blank" rel="noopener noreferrer">Picard tag mapping</a>.

| Tag | Example | Why it matters |
|:--|:--|:--|
| Genre | `Classical` | Marks the track as classical. Sub-genres such as `Baroque` or `Opera` also work |
| Composer | `Ludwig van Beethoven` | Lists the work under the composer. Use the full name |
| Composer Sort Order | `Beethoven, Ludwig van` | Sorts composers by surname |
| MusicBrainz Composer ID | `1f9df192-a621-4f54-8850-2c5373b7eac9` | Identifies the composer for sure |
| Work | `Symphony No. 5 in C minor, Op. 67` | The work name until Music Assistant gets the name from MusicBrainz. When it has a form or catalogue number in it, such as "Symphony" or "BWV 1048", Music Assistant reads the classical tags even without a classical genre |
| MusicBrainz Work ID | `d03bff61-26fc-301b-98ac-4d8e85771cbc` | Puts the track in its work. Music Assistant then fills in the name, type, year and movements from MusicBrainz |
| Movement Name | `I. Allegro con brio` | The name of this movement, without the work name |
| Movement Number | `1` | Puts the movements in order |
| Movement Count | `4` | The number of movements in the work |
| Conductor | `Herbert von Karajan` | Listed under Performers as conductor |
| Performer | `Berliner Philharmoniker (orchestra)` | One per performer, with the role or instrument in brackets |
| MusicBrainz Recording ID | `...` | Links the track to its recording on MusicBrainz. When the file has no Work ID, Music Assistant takes the work from that recording |
| Lyricist<br />Arranger | `Giuseppe Giacosa` | Stored as credits |
| IS_CLASSICAL | `1` | Marks the track as classical without a classical genre |

The text in brackets after a performer decides their role:

| In brackets | Role |
|:--|:--|
| orchestra, philharmonic, philharmoniker, sinfonia, symphoniker | Orchestra |
| choir, chorus, chorale, chor, schola, singers | Choir |
| ensemble, quartet, quintet, trio, consort, band | Ensemble (Chamber groups) |
| conductor | Conductor |
| an instrument or voice, such as `violin`, `piano` or `soprano` | Soloist, with that instrument |
| nothing, or `performer` | Other performer |

Some tips:

- Put the composer in **Composer**, not in **Artist**. Artist is for the performers named on the album
- Make sure your tagger writes **MusicBrainz Work ID**. Without it, or a Recording ID whose
  recording has a work link on MusicBrainz, the track has no work. The exact spelling of **Work**
  matters less, because Music Assistant takes the work name from MusicBrainz
- Picard writes credits and work tags for pop recordings too. Music Assistant only uses them
  when the file is classical
- Avoid the Picard **Classical Extras** plugin for new tagging. Music Assistant reads its tags,
  but the plugin rewrites your Artist tags
- Music Assistant reads Roon style tags (`ENSEMBLE`, `SOLOIST`, `PERSONNEL`, `PART`) when the Picard tags are missing

## What it looks like

The Classical view has three tabs: **Composers**, **Works** and **Performers**. Each has a search
button, sort options and filters in the menu at the top right.

### Composers

A grid of the composers of the works in your library, with their period and the number of
works. Filter by **period** or **country** and sort by name, sort name or number of works.

Select a composer to open their page, with their picture and biography, a list of their **works**
(filter by type or search), and an **Other tracks** section for their tracks without a work.

### Works

A list of all works with the composer, title, year composed and number of recordings. By default
the works are sorted by composer, then by catalogue number. You can also sort by title, year
composed or number of recordings. Filter by **work type**, **period** or **year composed**. The
year filter hides works whose year is not known. Parts of a larger work, such as the arias of an
opera, are listed under that work rather than on their own.

### A work's page

- The header shows the composer, period, catalogue number, type and year, and the larger work it
  is part of, if any
- **Movements** lists the movements of the work. When MusicBrainz lists no movements for the work,
  the list comes from your own tracks and is marked "From your library, may be incomplete". Select a
  movement to list that movement's track from each recording
- **Recordings** lists every recording of the work in your library, each with its performers and
  year. When no conductor or orchestra is credited, the performers show with their instrument.
  Otherwise soloists show their instrument when there are no more than two of them.
  **Complete recordings** have every movement. **Other recordings** have only some. For a work
  with parts, such as the acts of an opera, the recordings are grouped by part. You can search the
  recordings by performer and filter them by year. The year filter hides recordings whose year
  is not known
- Open a recording to see its tracks, each with its movement name and number, and the albums
  they are on
- For a work with parts, such as the acts of an opera, select a part's name above its recordings
  to open the part's own page. Its header shows **Part of** with a link back to the whole work
- **Related works** shows only when MusicBrainz links this work to another work in your library
  as an arrangement or orchestration. **Arrangement of** opens the original work, **Arranged as**
  opens an arrangement of it
- Notes about the work and links to Wikipedia, AllMusic and IMSLP show when they are available

Press play on a recording to play its movements in order. Press play on the work itself to play
its most complete recording. When you have a work such as an opera only as separate acts, or the
acts together last longer than your best recording of the whole work, Music Assistant plays the
acts in order instead.

### Performers

A grid of conductors, orchestras, chamber groups, choirs and soloists, with the number of
recordings. Sort by name or number of recordings. Filter by **role** (Conductors, Orchestras,
Chamber groups, Choirs, Soloists or Other performers), by **instrument** or by **voice**. A
performer's page lists the **works they perform** with their recordings, and their **Other
tracks**.
