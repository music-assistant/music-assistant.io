---
title: Home Assistant Plugin Provider
description: Reach into Home Assistant to link entities to player controls, and to use its AI and text-to-speech services in Music Assistant.
pluginGroup: other-systems
---
# Home Assistant Plugin Provider <img src="/assets/icons/ha-logo.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

The Home Assistant Plugin provides a connection from HA to MA. It is the bridge Music Assistant uses to reach into Home Assistant.

It does not add any players by itself. To play to Home Assistant media players you also need the [Home Assistant Media Players](/player-support/home-assistant/) provider, which builds on this plugin. The plugin is still worth having on its own, though, for the entity-linked player controls and the AI and text-to-speech features described below.

If you are not sure how this fits with the Home Assistant integration, see [how the pieces fit together](/integration/#how-the-pieces-fit-together).

## Features

- Allows HA entities to be linked to power, mute or volume controls of any player available in MA. This can be useful if the player doesn't support the feature natively or in advanced use cases
- Makes the AI and text-to-speech entities you already have in Home Assistant available to Music Assistant features that need them
- Is a prerequisite for the [Home Assistant Media Players](/player-support/home-assistant/) provider, which is what allows HA media players to be players in the MA User Interface
 
## Configuration

The plugin connects directly to Home Assistant's own API and does not need the [Home Assistant integration](/integration/installation/) to be installed. The two are independent: the integration puts MA players into HA, the plugin lets MA reach into HA.

- Navigate to **Settings → System → Home Assistant** and select **Connect**
- If using the Music Assistant App (i.e. HAOS), you wont need any server details, it should auto connect to the local HA instance
- If using the docker version of the MA server, you will be required to enter the URL to your HA instance and then authenticate

Once it is connected, the plugin's own settings on that page are the three player control lists under **Player controls**, described under [Linking Home Assistant entities to player controls](#linking-home-assistant-entities-to-player-controls). A change to them applies right away. The page also shows the connection and what it brings, see [Home Assistant](/settings/core/#home-assistant).

## AI and text-to-speech engines

Some Music Assistant features need to write text with AI, or to speak it out loud. [AI Radio](/plugins/ai-radio/) needs both. [Music Quiz](/plugins/music-quiz/) and [Smart Playlists](/plugins/smart_playlist/) need AI only. [Playlist Metadata](/metadata-providers/playlist-metadata/#ai-generated-covers) draws pictures as well, for its AI generated covers.

This plugin does none of these jobs itself. It offers up what Home Assistant can already do: every AI task entity becomes an **AI engine**, an AI task entity that can generate images also becomes an **image engine**, and every text-to-speech entity becomes a **text-to-speech engine**. Nothing is chosen here: [**Settings → AI**](/settings/ai/) holds one default engine of each kind, and every feature uses it unless it picks its own. **AI from Home Assistant** on [**Settings → System → Home Assistant**](/settings/core/#home-assistant) shows what your Home Assistant provides, such as `1 text · 2 speech`.

Other plugins provide engines too, with no Home Assistant involved at all. The [OpenAI Compatible plugin](/plugins/openai_compatible/) provides AI and image engines, and the [OpenAI Text-to-speech](/plugins/openai_tts/) plugin provides text-to-speech engines.

### What you need in Home Assistant

- For an **AI engine**, an <a href="https://www.home-assistant.io/integrations/ai_task/" target="_blank" rel="noopener noreferrer">AI Task</a> entity. These come from an AI integration you add, such as <a href="https://www.home-assistant.io/integrations/openai_conversation/" target="_blank" rel="noopener noreferrer">OpenAI Conversation</a>. Not all AI integrations offer one, so check the page for whichever you prefer
- For an **image engine**, an AI Task entity that supports generating images. Not every AI Task entity does; the integration's page says whether it can
- For a **text-to-speech engine**, a <a href="https://www.home-assistant.io/integrations/tts/" target="_blank" rel="noopener noreferrer">text-to-speech</a> entity. Home Assistant lists the integrations that provide these. Test yours there first and make sure it will speak a short message

The engines only decide which Home Assistant entity gets called. The model, the voice, the language, the speaking speed and the audio quality are all set in Home Assistant.

### Choosing an engine for a feature

The [**What uses AI**](/settings/ai/#what-uses-ai) list on **Settings → AI** shows each feature that uses an engine, with a picker on its row to give that feature its own engine; the rows of AI Radio open its **Reconfigure** instead. Engines from Home Assistant are named after the plugin and then the entity, so two similar engines can be told apart:

```text
Home Assistant | Google Translate (tts.google_translate_en_com)
```

> [!TIP]
> With only one engine of each kind there is nothing to do. The first engine of a kind becomes its default engine, and every feature follows the default until you pick another one.

If a feature needs an engine you do not have, its drop-down is hidden and a message tells you to set up a plugin that provides one. Some features will not finish setting up at all until it exists.

If an engine you chose later disappears, because the entity was removed or renamed in Home Assistant for example, Music Assistant reports it as missing rather than quietly switching to a different one.

## Linking Home Assistant entities to player controls

The Home Assistant Plugin can expose HA entities to MA that can then be mapped to the power, volume or mute functions of the MA player. This works for any player in Music Assistant, not just Home Assistant ones, so it is useful where a player has no native support for the function. A power entity might wake an amplifier from standby when playback starts, switch on the active speakers a player feeds into, or switch the player itself through a smart plug; a volume or mute entity might drive an amplifier that the player has no direct control over. There are three drop down lists which contain a filtered list of HA entities:

- For power controls, entities that can be turned on/off and have a boolean state will be shown. (i.e. switch, input_boolean and media_player)

- For mute controls, entities that can be turned on/off and have a boolean state will be shown. (i.e. switch, input_boolean and also media_player (where mute state will be mapped))

- For volume controls, entities that can have a numeric value/state will be shown. (i.e. number, input_number and media_player (where volume_level will be mapped)). Media players that can only step their volume are shown as well, so a relative volume control can be mapped where an absolute level is not available

When an entity is selected it will then appear as an option in an individual player's [Player Controls](/settings/individual-player/#player-controls) settings.

### Switching the player itself on and off

A power entity can also cut the power of the player itself, for example a smart plug the player is plugged into. This is not recommended for a smart speaker or streamer: it can take long before the player is available again once its power is back, and it may not be good for the device. If you want it anyway, set the entity as the Power control in the [player settings](/settings/individual-player/#player-controls) and save; the setting **Power control cuts the power of this player** then appears below it: turn it on.

While the entity is then off, the player shows as switched off instead of unavailable, in Music Assistant and in Home Assistant. Playing to it, selecting a source on it, turning it on, sending an announcement to it or starting a group it is in switches the entity on, waits for the start-up time and then plays. Stop, pause and volume changes do nothing while it is switched off.

The start-up time is the advanced setting **Start-up time (seconds)**, which starts at 30 seconds. Set it to how long the player needs after its power comes on before it can play: a Sonos speaker needs about 20 seconds, a smart display about 40, and an AirPlay speaker can need about 100. Raise it when playback fails right after the player was switched on; when the player can not be reached at all after the start-up time, the error says to raise it.

Without that setting the power entity is a plain on/off switch, for example for an amplifier: playing switches it on and starts as soon as it reports on. A player whose power it cuts then drops off the network and shows as unavailable, and playing to it does not switch the entity back on.

To switch the player off again once it has been stopped for a while, set [Power off when idle](/settings/individual-player/#player-controls) in its player settings.

## Known Issues / Notes

This plugin will be automatically installed (and cannot be disabled) if the MA server is running as a Home Assistant App.
