---
title: Frequently Asked Questions - How Do I...?
description: Common Uses for Music Assistant
---
# How do I...?

The first part of this page covers everyday questions about using Music Assistant. The [second part](#home-assistant-scripts-and-automations) covers scripts and automations, which require the [Home Assistant integration](/integration/) and some Home Assistant knowledge.

## Use volume normalization? How does it work?

After a track has been played by MA once then data is retained for volumes to be normalised across all tracks being played. The setting in MA is the target level for the volume normalisation. MA does not compress the dynamic range (because that is bad for quality) but just adjusts the gain of the entire track based on its overall loudness as measured by the EBU R128 standard. When a track is raised, a limiter catches the peaks that would otherwise clip. A greater negative value will typically make the track sound less loud but leaves a lot of headroom. However, for each individual track the gain could rise or fall to ensure that the overall loudness of all tracks played is at the selected level. It is recommended to use a value between -23 and -12 LUFS, and the default is -14 LUFS. **Do not** set it too high (close to zero) because that can make your music sound distorted due to clipping.

The method, the target level and the fixed gain values are set under [**Settings → Players → Playback**](/settings/playback/#volume-normalization). Turning normalization on or off lives there too and can be overridden for [one queue](/usage/#the-queue).

More details [here](/faq/tech-info/#volume-normalization). If the volume changes partway through a song the first time you play it, see [Troubleshooting](/faq/troubleshooting/#the-volume-changes-during-a-track).

## Have my music continue if I change rooms

There are three options.

1. Start streaming to any type of group that includes all the rooms you will move between. Mute all the rooms except the one you are in. When you move rooms just mute and unmute the required players.

2. Join speakers to the group as you go. Use a [group player](/faq/groups/#group-players) with **Let speakers join and leave** turned on, or a [temporary group](/faq/groups/#temporary-sync-group). When you move to another room, join its speaker to the group, then take the speaker in the room you left out of the group, or mute it. In a temporary group this also works for the speaker that holds the queue, because the other speakers keep the music.

3. Use the [Transfer Queue](/faq/masstransfer/) action.

## Shuffle Spotify/Playlist/YouTube etc

You don't shuffle the music sources; you [enable shuffle on the queue](/usage/#shuffle) for the player, and whatever gets added to the queue then plays shuffled. What you pick with **Play next (keep queue)** still plays right after the current track, in its own order. Enable shuffle from within MA by selecting the Shuffle Icon on the [Player Bar](/ui/#player-bar).

For Home Assistant automations you can also do it with YAML:
``` yaml
action: media_player.shuffle_set
target:
  entity_id: media_player.mass_bath
data:
  shuffle: true
```

## Add radio stations to MA

If you use the [TuneIn provider](/music-providers/tunein/) then stations that are favourited in your account will appear. Any radio source that has its own library (or favorites) will work this way.

If you use the [RadioBrowser provider](/music-providers/radio-browser/) then BROWSE the provider and select ADD TO LIBRARY for the station desired. All radio sources can work this way.

Direct entry of stations can be done by navigating to the Radio view and selecting ADD ITEM FROM URL in the menu at the top right.
This will also work for locally hosted streams such as from Icecast. 

> [!NOTE]
> The newly added station(s) will not appear until the Radio view listing is refreshed manually from the top right menu. 

## Create playlists or use M3U files

You can create playlists from the MA UI. Adding items can also be done from the UI.

If you want to create playlists manually, acceptable formats are:
```
(file in same folder as playlist):
05 Blue Christmas.flac

and this (file is in subfolder relative to the playlist file):
Elvis Presley/Blue Christmas/05 Blue Christmas.flac

and this (file has an absolute path):
/Users/marcel/media/music/b05 Blue Christmas.flac

and this (full uri):
spotify://track/12345
or
filesystem_local://track/blah
```

Relative paths to the playlist (e.g.` ../Mariah Carey/Merry Christmas/02 All I Want for Christmas Is You.flac` ) also work.

M3U, M3U8 and PLS playlists are supported. <a href="https://www.iptvx.info/?p=1002" target="_blank" rel="noopener noreferrer">VLC can be used to easily create playlists</a> that MA can use.

## Stop the music after a period of time aka Sleep Timer

MA has a built-in sleep timer: open the [Now Playing View](/ui/#now-playing-view) and select the sleep timer option from the menu in the top right.

For Home Assistant users, an automation can achieve a similar result, for example stopping after the current track finishes:

``` yaml
sequence:
  - wait_for_trigger:
      - platform: state
        entity_id:
          - media_player.mass_all_rooms
        attribute: media_title
    continue_on_timeout: false
  - action: media_player.turn_off
    data: {}
    target:
      entity_id:
        - media_player.mass_all_rooms
mode: single
alias: Stop after current track
```

Thanks to <a href="https://github.com/Aasikki" target="_blank" rel="noopener noreferrer">AAsikki</a> who showed us <a href="https://github.com/orgs/music-assistant/discussions/830#discussioncomment-3355921" target="_blank" rel="noopener noreferrer">here</a>

## Create a Stereo Pair

Make the pair in the app of your speakers. For brands such as Sonos, Google Cast, WiiM and [Apple HomePods](/player-support/airplay/#homepods-and-apple-tvs), Music Assistant shows a stereo pair as one player, and does the same for a home theater set of a soundbar with surround speakers or a subwoofer. The speakers divide the channels among themselves. The settings page of such a player names it a multi-channel player and shows the layout of its speakers, for example `Stereo pair` or `5.1`.

The other speakers of a set are not players of their own. A speaker that was a player before it joined a set loses that player together with its settings, and shows up as a new player when you take the set apart again.

Two Sendspin speakers are combined into a stereo pair in Music Assistant itself: in the settings of one of them, open the ⋮ menu of its Sendspin output, select `Make multi-channel player…` and pick the other speaker. A third Sendspin speaker can be their subwoofer, and with more speakers you can make a home theater set up to 7.1. See [Stereo Pairs](/player-support/sendspin/#stereo-pairs) and [Home Theater Sets](/player-support/sendspin/#home-theater-sets) on the Sendspin page.

For other speakers that play in perfect sync and show the `Output channel mode` in the Protocol Settings of the individual player, give each of the two players its own channel and group them as a [group player](/faq/groups/#group-players).

## Access my music on Nextcloud?

The <a href="https://apps.nextcloud.com/apps/music" target="_blank" rel="noopener noreferrer">Nextcloud Music App</a> supports [Subsonic](/music-providers/subsonic/) so you can use that source in MA to connect. 

## Get the MA icon in the HA sidebar?

If you are running the MA app within the HA host go to HA `SETTINGS >> APPS >> MUSIC ASSISTANT` and select "Show in sidebar".

If you are using docker then you can use an <a href="https://www.home-assistant.io/dashboards/iframe/" target="_blank" rel="noopener noreferrer">iframe panel</a> or you can use another custom integration called <a href="https://github.com/lovelylain/hass_ingress" target="_blank" rel="noopener noreferrer">hass_ingress</a> which allows you to add additional ingress panels to your Home Assistant frontend. If using direct URLs a [long lived access token](#access-the-ma-views-directly-via-url) will be required.

## Access the MA Views directly via URL

If authentication becomes a blocker to some devices then create a long lived access token via [**Settings → Profile → Security**](/settings/profile/#long-lived-access-tokens) and use the following format as the URL
https://192.168.1.1:8095/?code=xxx#/home/?player=kitchen%20speaker&showFullscreenPlayer=true where xxx is the token

## Open the UI with a Specific Player Selected

A specific player (or the last known) can be selected when opening the view by adding `player=` to the home URL. You can use a MA player name or `true` to open the last known. Player names are not case sensitive.

Examples

- http://192.168.1.1:8095/#/home?player=true
- http://192.168.1.1:8095/#/home?player=Livingroom

## Open the UI Without Menu or Player Bar

Display the relevant view without the <a href="https://music-assistant.io/ui/#player-bar" target="_blank" rel="noopener noreferrer">Player Bar</a> or <a href="https://music-assistant.io/ui/#main-menu" target="_blank" rel="noopener noreferrer">Main Menu</a>

Examples

- http://192.168.1.1:8095/#/albums?frameless=true
- http://192.168.1.1:8095/#/playlists?player=kitchen%20speaker&frameless=true

## Open the UI with the Now Playing View Showing

Display the Now Playing view 

Examples

- http://192.168.1.1:8095/#/home?player=true&showFullscreenPlayer=true
- http://192.168.1.1:8095/#?player=true&showFullscreenPlayer=true
- http://192.168.1.1:8095/#/home?player=Livingroom&showFullscreenPlayer=true

## Add a rotary encoder with push button to a piCorePlayer

See <a href="https://github.com/orgs/music-assistant/discussions/1123#discussioncomment-7945369" target="_blank" rel="noopener noreferrer">here</a>

## Create Multiple ShairportSync-Instances on the same Host

A tutorial is available <a href="https://github.com/orgs/music-assistant/discussions/3562" target="_blank" rel="noopener noreferrer">here</a>

## Use MA with Mopidy

See here https://github.com/orgs/music-assistant/discussions/439

## Run MA when I have SSL setup on my internal network?

Trying to run MA with SSL is not recommended. Having said that, whilst you can not run the stream service behind SSL you can configure the frontend entirely to your requirements. The default is that the frontend is protected by Ingress in HAOS. For those using docker, it is possible to host the webserver on a desired port and then run a (Ingress) reverse proxy. No support will be provided for these setups, we recommend you use HAOS.

## Home Assistant scripts and automations

The following answers are for Home Assistant scripts and automations. They assume you have the [Home Assistant integration](/integration/) installed and are comfortable editing YAML. You do not need any of this to use Music Assistant day to day.

### Get the URI?

A URI is the address Music Assistant uses to identify a specific item (a track, album, playlist and so on). You only need URIs when building automations; you never need them in the app itself.

For playlists, artists, albums and radio you can simply use the name.

For tracks you can use the name but that may result in ambiguous responses so you can limit by artist name by using `Billy Joel - A Matter of Trust`. If that is still ambiguous, then the action has additional options which you can use to further restrict the search. For example:

``` yaml
data:
  media_type: track
  media_id: Running on Ice
  artist: Billy Joel
  album: The Bridge
```

Similarly, if the album name is ambiguous you can specify the artist name first (`Queen - Greatest Hits`)

You can also use the `music_assistant.search` or `music_assistant.get_library` actions and the URI will be shown in the results. With [Expert mode](/settings/profile/#preferences) on, the URI is also shown in the [Source Details section](/ui/#source-details) at the bottom of the item views and can be copied to the clipboard using the chain link icon. You can also click on the in-library icon in the header row for the item and this will also copy the URI to the clipboard.

> [!NOTE]
> URIs which begin with `media-source://` are HA URIs and should not be used when targetting MA player entities. Doing so will result in inconsistent behaviour.

URIs for folders need to be constructed in the form `filesystem_id://folder/relative/path/to/folder` (e.g. `filesystem_local--5iJ4npRi://folder/ABBA`), The filesystem_id can be obtained by reviewing the output of the `get_library` action. Scan for the key `tracks.provider_mappings.provider_instance` and find one that shows the filesystem_id. Having said that, if there is only one Local files source added to MA then `filesystem_local` can be used.

In general every MA item has a URI shaped like `provider://media_type/item_id`. More examples are:

- `ambient_sounds://sound_effect/ocean_waves`

### Add items to the queue via a script or automation

``` yaml
action: media_player.play_media
target:
  entity_id: media_player.mass_player_entity_goes_here
data:
  media_content_id: NameOfTheAlbumArtistOrPlaylistHere
  media_content_type: music
```

See here for <a href="https://www.home-assistant.io/integrations/media_player/" target="_blank" rel="noopener noreferrer">enqueue options</a>

See also [music_assistant.play_media action](/faq/massplaymedia/)

### Start a playlist with a script

Use the `media_player.play_media` action shown above or `music_assistant.play_media` action as described [here](/faq/massplaymedia/).

### Play a Random Item

Use get_library and an script/automation such as this:

``` yaml
sequence:
  - action: music_assistant.get_library
    data:
      media_type: track
      search: ARTISTNAME
      limit: 1
      order_by: random
    response_variable: random_track
  - action: music_assistant.play_media
    data:
      media_id: "{{ random_track['items'][0].uri }}"
      media_type: track
      enqueue: play
      radio_mode: true
    target:
      entity_id: media_player.ma_kitchen_speaker
```

If you want a queue of tracks then:

``` yaml
sequence:
  - action: music_assistant.get_library
    data:
      media_type: track
      search: ARTISTNAME
      limit: 10
      order_by: random
    response_variable: random_tracks
  - repeat:
      count: "{{ random_tracks['items'] | length }}"
      sequence:
        - action: music_assistant.play_media
          data:
            media_id: "{{ random_tracks['items'][repeat.index - 1].uri }}"
            media_type: track
            enqueue: add
          target:
            entity_id: media_player.ma_kitchen_speaker
```

This could be modified for other item types (e.g. radio stations or playlists). 

### Clear the queue with a script or automation

Use the HA action of `media_player.clear_playlist` or the new `music_assistant.play_media` action and select the appropriate enqueue option if wanting to clear the queue and play something else.

### Start a radio stream with an automation

Use the `music_assistant.play_media` action and set the `media_id` as the station name.

### Go to next/previous radio station via a script

Create an `input_select` with the various radio stations as options. Now you can use next and previous actions to switch between the stations.

To generate the list of radio stations dynamically use a suitable automation trigger and a script such as this:
``` yaml
script:
  generate_station_list:  
    mode: queued
    alias: "Generate Station List"
    sequence:
      - action: music_assistant.get_library
        data:
          limit: 40
          config_entry_id: 01JMYCMQJ55CR9E7YZW3VKEA4F
          media_type: radio
          favorite: true
          order_by: name  
        response_variable: radio_stations
      - action: input_select.set_options
        target:
          entity_id: input_select.radio_station_list
        data:
          options: "{{ radio_stations['items'] | map(attribute='name') | list }}"    
```

> [!NOTE]
> Replace the `config_entry_id` value with the one for your own MA integration; the example above will not work as-is. The easiest way to get yours is to build the action once with the UI editor in Home Assistant's Developer Tools > Actions and then switch to YAML view.

### Play an album shuffled

[Shuffle is turned off automatically](/usage/#shuffle) when selecting `play` or `replace` and the item is an album (or other ordered item). To play it shuffled anyway, set `shuffle: true` on the `music_assistant.play_media` action, which also leaves shuffle on for the queue. For example:

```
actions:
  - action: music_assistant.play_media
    target:
      entity_id: media_player.home_assistant_voice
    data:
      media_type: album
      media_id: Dark Side of the Moon
      enqueue: replace
      shuffle: true
```
