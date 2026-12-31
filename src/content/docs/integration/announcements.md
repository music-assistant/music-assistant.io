---
title: Announcements
description: Play a spoken message or a sound on your speakers, from the app or from Home Assistant, and have the music carry on afterwards
---

# Announcements

An announcement is a spoken message, such as "Dinner is ready!", or a sound, such as a doorbell, that plays on your speakers right away. Music that is playing makes room for it and carries on afterwards.

You send one from the app, or from Home Assistant in a script or an automation. It works on every speaker, even one that does not support announcements itself, because Music Assistant takes care of it.

## Sending an announcement

### From the app

Choose **Play announcement** in the ⋮ menu of a player, in the [Player List](/ui/#player-list) or the [Now Playing view](/ui/#now-playing-view). Type your message and select **Announce**. Or choose **Speak**, and hold the button while you say it yourself.

![The Play announcement dialog](/assets/screenshots/play_announcement.png)

**Play a chime first** and **Volume** are for this one announcement. As long as you leave **Volume** alone, the [volume settings](#volume) of the player are used.

- **Play announcement** is only in the menu when Music Assistant has a text-to-speech engine to speak with. The [Home Assistant Plugin](/ha-plugin/#ai-and-text-to-speech-engines) brings in the ones you have in Home Assistant
- The message is spoken by the default text-to-speech engine from [**Settings → AI**](/settings/ai/). To use another one for announcements, pick it under [**Settings → Players → Playback**](/settings/playback/#announcements)
- **Speak** needs a microphone, and is only there when you open the app over https

### From Home Assistant

This needs the [Home Assistant integration](/integration/installation/). The Home Assistant Plugin plays no part in it.

| Action | What it is for |
|:--|:--|
| <a href="https://www.home-assistant.io/actions/tts.speak/" target="_blank" rel="noopener noreferrer">`tts.speak`</a> | A spoken message, with a choice of language and voice |
| [`music_assistant.play_announcement`](/faq/massannounce/) | A spoken message or a sound, with its own volume and chime |

```yaml
action: tts.speak
target:
  entity_id: tts.home_assistant_cloud
data:
  media_player_entity_id: media_player.kitchen
  message: Dinner is ready!
```

```yaml
action: music_assistant.play_announcement
target:
  entity_id: media_player.kitchen
data:
  url: http://192.168.1.10:8123/local/doorbell.mp3
  announce_volume: 40
```

- Use the media player entity that comes from the Music Assistant integration. If Home Assistant also knows the speaker through another integration, such as Sonos or Google Cast, it has a second entity. Music Assistant does not know about announcements sent to that entity, so it cannot handle the music or the volume for them
- Home Assistant speaks the message itself, with the text-to-speech entity in the action. The engine you chose in Music Assistant is not used
- Both actions wait until the announcement has played, so the next step of a script runs after it

## Group Behaviour

| You send it to | It plays on |
|:--|:--|
| A speaker | That speaker |
| A speaker in a group, even if the others are joined to it | Only that speaker |
| A [group player](/faq/groups/#group-players) or a Google Cast group | All speakers in the group |

Speakers that you joined to each other, as a [temporary group](/faq/groups/#temporary-sync-group), have no player for the group as a whole. An announcement to the speaker you joined them to is for that speaker alone. To announce on all of them, use a group player.

Use a group player as well to announce on several speakers in sync. When you send an announcement to a few speakers at once, each of them plays it by itself, a little earlier or later than the others. Speakers of the same group can even play it one after the other.

### Announcing on speakers that join and leave

A group player does not need a fixed set of speakers. When your automations decide which speakers play together, let the speakers join a group player instead of each other:

1. [Create a group](/faq/groups/#creating-a-group) and leave **Let speakers join and leave** on. You do not have to pick any speakers
2. Join speakers to the group:

   ```yaml
   action: media_player.join
   target:
     entity_id: media_player.my_group
   data:
     group_members:
       - media_player.kitchen
       - media_player.living_room
   ```

3. Play your music on the group, and send announcements to the group

An announcement then plays on the speakers that are in the group at that moment. `media_player.unjoin` on a speaker takes it out again.

- Only speakers that can play in sync with each other can be in the group together, see [Which speakers can be grouped together](/faq/groups/#which-speakers-can-be-grouped-together)
- Speakers that cannot play in sync can join a [Universal Group](/faq/groups/#universal-groups) in the same way, but they do not play the announcement in sync either
- When Music Assistant restarts, it forgets which speakers joined. Let your automation join them again: an announcement to a group without speakers plays nowhere, and you get no error

## What happens to the music

There are two ways an announcement can play. Music Assistant uses the first one where it can:

- **Over the music.** The music gets quieter, the announcement plays on top of it, and the music comes back up
- **Instead of the music.** The music stops, the announcement plays, and the music starts again where it stopped

| Speaker | How it plays |
|:--|:--|
| Sonos (S2), except the Play:1 and Play:3 | Over the music |
| AirPlay and Sendspin | Over the music |
| Bose SoundTouch, with an [app key](/player-support/bose-soundtouch/#settings) | Over the music |
| [Home Assistant players](/player-support/home-assistant/) that support announcements | Up to Home Assistant and the device |
| Any other speaker | Instead of the music |

What counts is how the music gets to the speaker, not its brand. A speaker of another brand also plays announcements over the music when its [**Preferred output protocol**](/settings/individual-player/#output-protocols) is **AirPlay** or **Sendspin (over AirPlay)**. When it is Google Cast or Squeezelite, or Sendspin over one of those, the music stops for the announcement.

### In a group

**An announcement to one speaker of a group.** Sonos (S2) and AirPlay speakers play it over the music, and the group plays on. Any other speaker leaves the group for the announcement and joins it again afterwards. The others usually play on meanwhile. The music can stop on all of them when the group gets its music through that speaker, or when it is a Google Cast group that was made in the Google Home app.

**An announcement to the whole group.** It plays over the music when all speakers in the group are Sonos (S2), or when all of them get the music over AirPlay or Sendspin. That can be a mix of brands: a Sonos speaker in a group with AirPlay speakers gets the music over AirPlay as well. In any other group, such as one with a Google Cast or Squeezelite speaker in it, the music stops for the announcement and starts again afterwards. Speakers that play music in sync also play the announcement in sync.

If the group is not playing but one of its speakers plays something of its own, the announcement plays on that speaker as well. After that it carries on with its own music.

### Sendspin Speakers

[Sendspin](/player-support/sendspin/) speakers play an announcement over the music, on their own as well as all together in a group. This includes the Home Assistant Voice PE and other speakers built with ESPHome.

If you send it to just one speaker of a group, or the speaker cannot take the announcement at that moment, the music stops for the announcement and starts again afterwards.

ESPHome speakers on a version before 2026.12, the Music Assistant mobile app before version 0.18.0 and the desktop app can skip a moment of music when the announcement starts. This takes less than a second, or a few seconds when there is an AirPlay speaker in the group.

### Afterwards

The player goes back to what it was doing:

- Music that was playing carries on. A player that was paused does not start playing
- The volume goes back to what it was, and a muted player is muted again
- A player that was off is turned on for the announcement and off again. It stays on when you set it up so that its [Power control cuts its power](/ha-plugin/#switching-the-player-itself-on-and-off)

Music that another app plays on the speaker, outside of Music Assistant, may not start again by itself.

## Volume

An announcement normally plays louder than the music, so you do not miss it. How much louder is up to the [settings of the player](/settings/individual-player/#announcements-configuration). Turn on **Show advanced settings** there to see them.

**Volume strategy for announcements** decides what the number in **Volume for announcements** means:

| Volume strategy | The number is | Example, with the music at 20 |
|:--|:--|:--|
| Volume increase by fixed percentage (default) | The percentage to raise the volume by | 85 plays it at 37 |
| Relative volume increase | The amount to add to the volume | 10 plays it at 30 |
| Absolute volume | The volume to play at | 40 plays it at 40 |
| Do not adjust volume | Not used | It plays at 20 |

- An announcement stays between the **Minimum volume level for announcements** and the **Maximum volume level for announcements**, which start out at 15 and 75. This also goes for a volume you give with the announcement itself. Raise the maximum if you ask for 90 and get 75, or lower the minimum if announcements are too loud at night
- With **Do not adjust volume** the minimum and maximum only count when you give a volume with the announcement
- When the music plays louder than the maximum, the announcement is quieter than the music. Raise the maximum of a player whose volume is always at 100, such as one that plays through an amplifier
- In a group, each speaker uses its own volume settings
- Home Assistant players that support announcements start out with **Do not adjust volume**, because Home Assistant decides how loud they play. If you choose another strategy, or give a volume with the announcement, the music stops for it so that Music Assistant can set the volume

## Chime

A spoken message starts with a short chime, so people know something is coming. A sound plays without one.

- To turn the chime off, or to use a sound of your own, change **Pre-announce TTS announcements** and **Custom (pre)announcement chime URL** in the [settings of the player](/settings/individual-player/#announcements-configuration). For an announcement to a group player, the settings of the group player count
- To choose for one announcement, use **Play a chime first** in the app, or `use_pre_announce` and `pre_announce_url` in [`music_assistant.play_announcement`](/faq/massannounce/). A sound can have a chime this way as well
- The address of your own chime has to end in the name of an audio file, such as `chime.mp3`

## Known Issues / Notes

- The address of a sound has to start with `http://` or `https://`, and the Music Assistant server must be able to open it. An address that opens in your own browser may still not work for the server, for example when it needs a login
- Music Assistant also has to be able to open a message that Home Assistant speaks. If you do not hear it, check **Home Assistant URL** under [First things to try](/faq/troubleshooting/#first-things-to-try)
- Announcements to the same speaker play one after the other
- Play, pause, next and previous do nothing while an announcement plays. Volume and stop do work
- A speaker that is off because its [Power control cuts its power](/ha-plugin/#switching-the-player-itself-on-and-off) is only turned on for an announcement to that speaker, not for one to a group it is in
- An announcement can last up to 5 minutes
- When the music stops for an announcement, Music Assistant relies on what the player reports about itself, such as whether it is playing. If a player gets this wrong, the announcement can be cut off or the music can start again late. This is mostly seen on players that come from Home Assistant
