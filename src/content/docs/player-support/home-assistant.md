---
title: "Home Assistant Media Players"
description: Features of, and instructions for, the use of HA media player entities in Music Assistant
---

# Home Assistant Media Players<img src="/assets/icons/ha-logo.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has support for playing to media player entities in Home Assistant.

This is the last of the three Home Assistant pieces; it needs the [Home Assistant Plugin](/ha-plugin/). See [how the pieces fit together](/integration/#how-the-pieces-fit-together) if you are not sure which you need.

> [!CAUTION]
> This player provider relies on the upstream HA integrations which have not necessarily been written or optimised for music playback. Therefore, if there is any way to use a MA provider you need to do so. Problems with HA providers will be addressed as resources allow.

## Features

- All media player entities that are available in HA, for which there is no dedicated MA provider, will be available in MA
- All media player types that can be grouped in HA can be grouped in MA via the [Player List](/ui/#player-list) or <a href="https://www.home-assistant.io/integrations/media_player/#action-media_playerjoin" target="_blank" rel="noopener noreferrer">HA action</a>
- Volume works when the HA entity offers it. If the entity only offers relative volume (`volume_up` and `volume_down`) and no absolute level, Music Assistant shows step buttons for the player instead of a slider, and the mobile app's volume keys step it

## Configuration

Before the Player Provider can be added the [Plugin](/ha-plugin/) must be installed. Once it is, **Settings → System → Home Assistant** shows the connection as **Connected**.

- In Music Assistant, go to **Settings → System → Home Assistant** and select **Add** on the **Home Assistant players** row, or go to **Settings → Players → Player support**, click **Add player support** and select `Home Assistant Media Players`
- Choose which players to use under **Player entities**. After **Add** on the Home Assistant page this choice opens by itself, and **Choose** on the **Home Assistant players** row opens it again at any time.

> [!CAUTION]
> Features are most likely limited with these players. Always prefer a native player provider, if it exists in MA, as that is optimised

## Settings

Home Assistant Media Players use the standard [Individual Player Settings](/settings/individual-player/), including the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols). One of those differs here:

- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Starts on **High quality, compressed** here, as it has the broadest compatibility across Home Assistant player integrations

Home Assistant media players use **Continuous stream** as their [Playback method](/settings/individual-player/#playback-method) by default. This plays the queue as one long stream, so there are no gaps between songs. Home Assistant players vary a lot in what they can do, and this is the option that works on the most of them. You can change it to **Track by track, started by Music Assistant**.

### ESPHome Media Players

Newer ESPHome based players such as the Voice PE are configured from the capabilities they report, so several of the settings above are set for you and do not appear. **Playback quality** offers only the level of the format the device asks for, metadata injection is switched off, and the sample rates come from the device rather than the list above. Output channel mode and **Playback quality for live sources** are still available; **Playback quality for radio** is not, as there is only one level.

### MA Natively Supported Media Players

If the player you imported also has a native Music Assistant provider, a notice appears at the top of its settings. Using the native provider is strongly recommended over the generic Home Assistant one, as it gives better control and playback.

## Known Issues / Notes

- This player provider is not enabled by default and must be added via MA settings however before it is available you must setup the Home Assistant Plug-in Provider
- Only players that support `play_media` can be used, other players will be filtered out
- MA players will be filtered out
- Synchronisation between this player type and any others is not possible
- There are regular reports of issues with the HA integrations `VLC Telnet` and `MPD`. If possible, avoid the use of players supplied by those integrations
