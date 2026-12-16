---
title: Announcements
description: Details of the announcements functionality
---

# Announcements

Announcements are either Text-to-Speech or audio files that are sent (from Home Assistant) to the MA players via the <a href="https://www.home-assistant.io/integrations/tts/" target="_blank" rel="noopener noreferrer">`tts.xxxxxx`</a> or [`music_assistant.play_announcement`](/faq/massannounce/) HA actions.

Only the [Home Assistant integration](/integration/installation/) is needed for this. The Home Assistant plugin and Home Assistant Media Players play no part in announcements.

> [!NOTE]
> The integration is not strictly required to send announcements as this can be done [via the UI](/usage/#the-queue)

## Overview

If music is being played by MA then this will be temporarily paused and restored after the announcement.

Players will be powered on before the announcement and then off again if it was not powered/active before the announcement.

Volume can be adjusted while playing the announcement.

If a player type has native support for announcements (such as Sonos, AirPlay, Snapcast and Sendspin) then that will be used in preference to the MA functionality providing an even smoother experience.

The functionality works with all players that are supported by Music Assistant.

Each player has settings which allow for adjustment of certain aspects of the announcement playback. Groups only have a setting for the pre-announcement sound. See also [Announcements Configuration](/settings/individual-player/#announcements-configuration)

The text is turned into speech by the default text-to-speech engine from [**Settings → AI**](/settings/ai/), unless the **Announcement text-to-speech engine** setting under [**Settings → Players → Playback**](/settings/playback/#announcements) picks another one for the whole server. The engines come from your plugins, and the [Home Assistant Plugin](/ha-plugin/#ai-and-text-to-speech-engines) makes every Home Assistant text-to-speech entity available.

![image](/assets/screenshots/announcement-settings.png)

## Native Support

If an announcement is sent to a single player that supports native announcements, the announcement will be handled by the player itself.

Native announcement support usually means that the player can "overlay" the announcement on top of any music that is playing. It will "duck" the volume of the music (or silence it completely), play the announcement with a volume boost and then revert the music volume. Music keeps playing and the entire announcement will be handled by the player itself.

Player types that support native announcements include Sonos S2 speakers, AirPlay speakers (also with **Sendspin (over AirPlay)** as their preferred output protocol) and Sendspin speakers.

### Sendspin Speakers

If a [Sendspin](/player-support/sendspin/) speaker is playing music when an announcement comes in, the music is turned down, the announcement plays over the top at the [announcement volume](/settings/individual-player/#announcements-configuration), and then the music comes back up. If you send an announcement to a group player of Sendspin speakers, it plays on all of them at the same time. This works on every Sendspin speaker, including the Home Assistant Voice PE and other speakers built with ESPHome.

If a Sendspin speaker isn't playing anything, the announcement plays the usual way, as described in [MA Player Support](#ma-player-support). In two other cases the music stops for the announcement and then starts again. The first is when you send an announcement to just one speaker while it's playing as part of a group. The second is when the speaker can't take the announcement at that moment.

ESPHome speakers on a version before 2026.12, the Music Assistant mobile app before version 0.18.0 and the desktop app can skip a moment of music, less than a second, when the announcement starts.

## MA Player Support

If a player does not support native announcements, MA will take care of it by stopping any playing music, adjust the volume (as configured), play the announcement, and then restore the previous state.

> [!NOTE]
> The MA announcement feature will ONLY work reliably if the player reports the state (e.g. playing, paused, idle) and the progress report (elapsed time) correctly. If any of those are not updated correctly then announcements will work poorly.

ESPHome can be unreliable with state updates so issues may occur with this player type. The same applies to some HA media players. Future updates of those platforms should improve performance.

## Group Behaviour

If an announcement is sent to a native Google Cast Group, Sync Group or a Universal Group, the announcement will always be played to ALL child players. The preference to (not) use a pre-announcement sound is defined on the group player in this case. The volume setting of the announcement is defined per player. If one of the child players was already playing, playback will be interrupted and NOT resumed. Bear that in mind with automations and target announcements to the individual players or just restart individual player playback if/when needed. Google Cast groups should play the announcement in sync.

If an announcement is sent to a single player, it plays on that player only, also when that player is grouped with others or leads a group. To play an announcement on all players of a group, send it to the group player (a Sync Group, Universal Group or Google Cast Group).

If an announcement is sent to a Sync Group of which ALL child players are AirPlay speakers, ALL are Sonos S2 speakers, or ALL are Sendspin speakers, each player plays it over the music and they all start it at the same time. AirPlay and Sendspin speakers only do this while they are playing. Any other Sync Group handles the announcement as described in [MA Player Support](#ma-player-support), even when all its child players support native announcements.

If an announcement is sent to a player that is grouped with others (and does not support native announcements), it is temporarily taken out of the group, or its members are taken off it when it leads the group. The announcement is played and the group is restored afterwards.

In all cases the playback should resume after the announcement.

> [!NOTE]
> If the announcement is sent to one player of a group, the playback needs to resume afterwards and for Squeezelite that will be noticeable

Any case not mentioned above is not supported
