---
title: Frequently Asked Questions - Groups
description: Player Grouping Functionality in Music Assistant
---

# Groups

> [!CAUTION]
> Do not delete or disable a player which is in a group while the group is playing

Music Assistant uses four types of groups (these are outlined in the [Grouping Players](/ui/#grouping-players) section and three of the types are described in detail below) which provides a flexible way to combine players together. When a group is powered on then playback to individual members of the group is no longer possible. To play to an individual member, the group must be powered off or the individual player must be removed from the group. If the group is still powered on then players can only be removed from [Temporary Sync Groups](#temporary-sync-group), or from [Sync Groups](#sync-groups) and [Universal Groups](#universal-groups) which have the dynamic member option enabled. When allowable, players can be removed by using the checkboxes in the [Player List](/ui/#player-list) or by using the <a href="https://www.home-assistant.io/integrations/media_player/#media-control-actions" target="_blank" rel="noopener noreferrer">HA media_player.unjoin action</a>.

See also the section on Announcements [Group Behaviour](/integration/announcements/#group-behaviour).

For temporary and permanent sync groups, the [protocols](/usage/#streaming-protocols) that make up each player and the Sendspin bridges available to Music Assistant lead to powerful options for group creation. The Sendspin bridges create a link between the Sendspin protocol, and the AirPlay and Google Cast protocols which allows for creation of groups of different provider types which will all play in sync. For users with Sonos devices with [AirPlay functionality](/player-support/sonos/#airplay-functionality) then this will further allow Sonos devices to also be played in sync. Even more impressively, Sonos devices without AirPlay functionality can be grouped with a player that does and then that player grouped to an AirPlay group. All of this functionality is illustrated in the following diagram. On the left is the traditional model where each provider type is isolated (and this remains the case for many of the providers available in MA) and then on the right is shown the potential broad linking of disparate types that is available across the Sendspin, AirPlay, Google Cast and Sonos ecosystems.

<a href="/assets/group-diagram.png"><img src="/assets/group-diagram.png" alt="Preview image" style="width: 800px;"  loading="lazy" /></a>

> [!NOTE]
> Sendspin bridging will only be indicated on some devices and even then its not guaranteed to work due to device firmware limitations. AirPlay and Squeezelite - Sendspin bridges should always work. On Chromecast devices Sendspin is experimental and switched off by default, so it has to be turned on per speaker before that speaker can join a Sendspin group, see [Sendspin on Cast devices](/player-support/google-cast/#sendspin-on-cast-devices)

## Temporary Sync Group

Temporary Sync Group players are configured via the [Player List](/ui/#player-list) or HA action. This type of group provides a very flexible way to create and destroy Sync Groups as the players can be added or removed at any time. 

### Features

- Players can be dynamically added or removed before or during playback
- Players in the group will play in perfect sync
- The HA actions of <a href="https://www.home-assistant.io/integrations/media_player/#action-media_playerjoin" target="_blank" rel="noopener noreferrer">media_player.join</a> and <a href="https://www.home-assistant.io/integrations/media_player/#action-media_playerunjoin" target="_blank" rel="noopener noreferrer">media_player.unjoin</a> can be used to manage this type of group

### Known Issues / Notes

- Players can be linked via the checkbox in the [Player List](/ui/#player-list)
- Only like player types that support synced playback are allowed to be joined
- When players are grouped in this way only the main player holds the queue. For example, player A has an existing queue and players B and C are joined to player A. If player A is turned off players B and C will stop
- Some player types may pause momentarily as a new device is joined
- HA automations could be used to quickly create an often used group of players 

## Sync Groups

These are permanent group players. You create one from the players list in the settings, and once it exists its members are set in the group settings on the [player's own settings page](/settings/individual-player/). These should be used when the make up of the group will rarely change and it is desired that the players will typically all continuously play music. Without dynamic members a player cannot be removed from the group while the group is playing, although it can be muted (or volume reduced to 0). If there is a need to add or remove players then enable the dynamic members option or switch to using a manual sync group. At power on/off of the syncgroup the original set of members will be restored.

![image](/assets/screenshots/syncgroup.png)

To create one, select **Add group player** in **Settings → Players**. The **Add a group** dialog opens:

1. When more than one kind of group can be made, pick one under **Kind of group**. **Sync Group Player** makes a sync group, **Universal Group Player** a [Universal Group](#universal-groups)
2. Give the group a **Name**
3. Tick the players under **Speakers in this group**. For a sync group, only players that can play in sync with the ones already ticked are listed. A player is only listed while it is switched on and connected
4. Leave **Let speakers join and leave** on to add and remove players while the group plays, the same as **Enable dynamic members** in the group's settings. With it on, the group can also be created without any players
5. Select **Create**

The order that the players are selected when the group is created will be the order that the players are shown when viewing the group in the [Player List](/ui/#player-list).

> [!TIP]
> Remember Chromecast devices must be grouped in the Google Home app for perfect sync

### Features

- The native player types shown (i.e. not the Universal Group option) support perfect sync
- In addition to playing in sync the group will hold the queue regardless of which player(s) in the group are powered off
- The list of players available for sync will change dynamically depending upon the selections made 
  
### Known Issues / Notes

- As mentioned above the group player holds the queue rather than any individual player. However, if the group leader is lost then playback will stop but the queue can be restarted
- The group will not power on if one of the child players is synced to another group
- The group will power on even if one or more of the child players is unavailable
- If, in the group settings, a member shows as an unusual ID instead of its name, that player is disabled. Check it in [**Settings → Players**](/settings/individual-player/#disabling-and-deleting-players)
- When adding a player to an already playing group, AirPlay, Snapcast and Sonos will keep playing but all other types will pause for a very brief period to resync

## Universal Groups

Music Assistant has support for grouping dissimilar playback devices. They are created in the same way as described in the [Sync Groups](#sync-groups) section, with **Universal Group Player** picked as the **Kind of group**. These groups also support the dynamic member option. Universal Group functionality is not enabled by default, it must be first added as a provider.

### Features

- All devices can be grouped and will play the same audio but will not play the audio in sync. Use this playertype only for players that are not in close range to each other
- See the individual player providers page for any specific limitations

### Settings

A Universal Group has the [group player settings](/settings/individual-player/#group-player-settings), such as its members, but no audio format setting of its own. Each member gets the group's audio in its own [Playback quality](/settings/individual-player/#playback-quality), the level of the protocol it plays through. A Sonos (S2) member gets it as MP3, because the speaker cannot play the group's endless stream lossless. The group's audio is made at 44.1 kHz.

Earlier versions had an **Output format for Universal Group playback** setting. A value stored for it is cleaned up by itself.

### Known Issues / Notes

- This type of group should be avoided if a [Sync Group or Native Group](/ui/#grouping-players) can be used
- Universal Groups cannot contain other groups
- When adding a player to an already playing group, MA will try and join seamlessly but there may be a slight pause with some player types
- The group will not power on if one of the child players is synced to another group
- The group will power on even if one or more of the child players is unavailable
- If, in the group settings, a member shows as an unusual ID instead of its name, that player is disabled. Check it in [**Settings → Players**](/settings/individual-player/#disabling-and-deleting-players)
- Universal Groups are on a best-effort basis and might not work correctly with all player models or give unexpected results
- It is not possible to add a fixed sync delay option that will provide an acceptable user experience for the majority of users
