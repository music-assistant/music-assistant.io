---
title: Frequently Asked Questions - Groups
description: Player Grouping Functionality in Music Assistant
---

# Groups

> [!CAUTION]
> Do not delete or disable a player which is in a group while the group is playing

There are three ways to play the same music on more than one speaker:

- **[Group players](#group-players)**. A permanent group that shows up as a player of its own, with its own queue. You create it once, give it a name and pick its speakers, and Music Assistant works out how to play them together
- **[Temporary groups](#temporary-sync-group)**. Join speakers to the one that is playing, for as long as you need them, and take them out again
- **Native groups**. Some speakers can be grouped in their own app (such as the Google Home app), and Music Assistant then sees that group as a player

See also the section on Announcements [Group Behaviour](/integration/announcements/#group-behaviour).

## Group Players

### Creating a group

![The Add a group dialog](/assets/screenshots/syncgroup.png)

1. Go to **Settings → Players** and select **Add group player**
2. Give the group a name
3. Under **Speakers in this group**, tick the speakers you want in the group
4. Choose whether to **Let speakers join and leave** (on by default). See [Dynamic members](#dynamic-members)
5. Select **Create**

The order that the speakers are ticked will be the order that they are shown when viewing the group in the [Player List](/ui/#player-list).

You do not need to choose what kind of group to make. Music Assistant only lists the speakers that can play in sync with each other. Once you tick the first speaker, the list narrows to the speakers that can play in sync with it, so whatever you pick will work as one group. If a speaker you expect is missing, it cannot sync with the speakers you already ticked, or it is switched off or not connected (a speaker only shows up while it is on and connected).

The **Add group player** option is also in the menu of the Sync Group Player on the [Player support](/settings/player-provider/) page.

> [!TIP]
> Remember Chromecast devices must be grouped in the Google Home app for perfect sync, unless Sendspin is used (see below)

### Which speakers can be grouped together

Speakers play in sync when they share a way of streaming, such as AirPlay, Sonos, Google Cast, Snapcast or Sendspin. Because of the [protocols](/usage/#streaming-protocols) that make up each player and the Sendspin bridges available to Music Assistant, that reaches further than speakers of one brand. The Sendspin bridges create a link between the Sendspin protocol, and the AirPlay and Google Cast protocols, which allows groups of different provider types that all play in sync. For users with Sonos devices with [AirPlay functionality](/player-support/sonos/#airplay-functionality) this further allows Sonos devices to be played in sync with them. Even Sonos devices without AirPlay functionality can be grouped with a Sonos player that does have it, and then that player grouped with AirPlay speakers. All of this is illustrated in the following diagram. On the left is the traditional model where each provider type is isolated (and this remains the case for many of the providers available in MA) and on the right is the broad linking of disparate types that is available across the Sendspin, AirPlay, Google Cast and Sonos ecosystems.

<a href="/assets/group-diagram.png"><img src="/assets/group-diagram.png" alt="Diagram of how players of different types can be grouped" style="width: 800px;"  loading="lazy" /></a>

You do not have to work any of this out yourself: the speakers list in the Add group dialog only offers the combinations that will work.

> [!NOTE]
> Sendspin bridging will only be indicated on some devices and even then its not guaranteed to work due to device firmware limitations. AirPlay and Squeezelite - Sendspin bridges should always work. On Chromecast devices Sendspin is experimental and switched off by default, so it has to be turned on per speaker before that speaker can join a Sendspin group, see [Sendspin on Cast devices](/player-support/google-cast/#sendspin-on-cast-devices)

### Dynamic members

**Let speakers join and leave** is on by default.

- **On**. Speakers can be added to and removed from the group at any time, also while it plays, just as with a [temporary group](#temporary-sync-group). The group still keeps its own queue. A group like this can be created without any speakers and have them join later. After a restart of Music Assistant, only the speakers you picked in the group settings are in it. An announcement to the group plays on the speakers that are in it at that moment, see [Announcing on speakers that join and leave](/integration/announcements/#announcing-on-speakers-that-join-and-leave)
- **Off**. The group always plays on the speakers it was created with. A speaker cannot be taken out while the group plays, although it can be muted (or its volume reduced to 0). Taking a speaker out anyway (playing something else on it, switching it off or ungrouping it) stops the whole group. Use this when the group should always play on all of its speakers

Both the members and this option can be changed later in the group settings on the [player's own settings page](/settings/individual-player/#group-player-settings).

### Features

- The group shows up as a player of its own and plays in perfect sync
- The group holds the queue, regardless of which of its speakers are switched off
- One of the speakers leads the group. Music Assistant picks it, and hands over to another speaker if it is removed or lost, where the speakers allow it (AirPlay, Snapcast, Sendspin and Sonos), so the others keep playing

### Known Issues / Notes

- When a group is playing, its speakers disappear from the [Player List](/ui/#player-list) and cannot play anything of their own. To play on one of them, stop the group or take the speaker out of it
- If the leading speaker is lost and no other speaker can take over, playback will stop but the queue can be restarted
- The group will not start if one of its speakers is in another group that is playing
- The group will start even if one or more of its speakers is unavailable
- If, in the group settings, a member shows as an unusual ID instead of its name, that player is disabled. Check it in [**Settings → Players**](/settings/individual-player/#disabling-and-deleting-players)
- When adding a speaker to a group that is playing, AirPlay, Snapcast and Sonos will keep playing but all other types will pause for a very brief period to resync

## Temporary Sync Group

A temporary group joins other speakers to the speaker that is playing. Use the group button in the player bar, or the <a href="https://www.home-assistant.io/integrations/media_player/#action-media_playerjoin" target="_blank" rel="noopener noreferrer">media_player.join</a> and <a href="https://www.home-assistant.io/integrations/media_player/#action-media_playerunjoin" target="_blank" rel="noopener noreferrer">media_player.unjoin</a> actions in Home Assistant. As with group players, only the speakers that can play in sync with the one that is playing are shown. A player with the [Hide this player in the user interface](/settings/individual-player/#general-settings) setting turned on is not shown.

### Features

- Speakers can be added or removed before or during playback
- Speakers in the group play in perfect sync

### Known Issues / Notes

- Only the speaker the others were joined to holds the queue. For example, player A has a queue and players B and C are joined to it.
    - If you take player A out of the group with the group button, players B and C keep the music. One of them takes over the queue and carries on playing, or, if the music was paused or stopped, is ready to resume from the same spot. AirPlay, Snapcast and Sendspin speakers normally play on without a gap. With other player types there may be a short gap while one takes over.
    - The same happens if player A is switched off while its music is playing or paused.
    - If player A is switched off while its music is stopped, the queue stays with player A, and players B and C are no longer grouped.

  A [group player](#group-players) doesn't have this problem, because the queue belongs to the group rather than to one of its speakers.
- Some player types may pause momentarily as a new speaker is joined
- HA automations could be used to quickly create an often used group of players
- An announcement plays only on the speaker you send it to, even if other speakers are joined to it. Use a [group player](#group-players) to announce on all of them

## Universal Groups

Speakers that cannot play in sync with each other, such as a DLNA speaker and a Sonos speaker, can still play the same music in a Universal Group. Universal Group functionality is not enabled by default: add the **Universal Group Player** provider first.

Once it is added, the Add group dialog shows a **Kind of group** choice: **Sync Group Player** for the speakers that play in sync, as described above, or **Universal Group Player**. A Universal Group lists every speaker, and also supports the [Let speakers join and leave](#dynamic-members) option.

### Features

- All devices can be grouped and will play the same audio but will not play the audio in sync. Use this kind of group only for players that are not in close range to each other
- See the individual player providers page for any specific limitations

### Settings

A Universal Group has the [group player settings](/settings/individual-player/#group-player-settings), such as its members, but no audio format setting of its own. Each member gets the group's audio in its own [Playback quality](/settings/individual-player/#playback-quality), the level of the protocol it plays through. The exception is **Lossless, compressed** on a Sonos (S2) speaker or a Cast speaker from Google or Samsung. These get the audio uncompressed instead. A Chromecast Audio or Google Nest Hub still gets it compressed if you selected a 24-bit rate or a rate above 48 kHz for it. The group's audio always has a sample rate of 44.1 kHz.

Earlier versions had an **Output format for Universal Group playback** setting. A value stored for it is cleaned up by itself.

### Known Issues / Notes

- This kind of group should be avoided if the speakers can be put in a [group player](#group-players) that plays in sync, or a native group
- Universal Groups cannot contain other groups
- With [Let speakers join and leave](#dynamic-members) on, other speakers can join a Universal Group, but they drop out when you skip a track, play something else on the group or send it an announcement. The speakers in its settings always stay in it, so pick at least one there
- When adding a player to an already playing group, MA will try and join seamlessly but there may be a slight pause with some player types
- The group will not start if one of its speakers is in another group that is playing
- The group will start even if one or more of its speakers is unavailable
- If, in the group settings, a member shows as an unusual ID instead of its name, that player is disabled. Check it in [**Settings → Players**](/settings/individual-player/#disabling-and-deleting-players)
- Universal Groups are on a best-effort basis and might not work correctly with all player models or give unexpected results
- It is not possible to add a fixed sync delay option that will provide an acceptable user experience for the majority of users
