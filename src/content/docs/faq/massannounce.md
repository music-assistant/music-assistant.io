---
title: "Play Announcement Action"
description: Play a spoken message or a sound on a Music Assistant player from a Home Assistant script or automation
---

# MA play_announcement Action

> [!NOTE]
> This action is used from Home Assistant scripts and automations and requires the [Home Assistant integration](/integration/installation/). See [Home Assistant scripts and automations](/faq/how-to/#home-assistant-scripts-and-automations) for examples.

This action speaks a message or plays a sound on a player, and lets you choose the volume and the chime for it. See [Announcements](/integration/announcements/) for what happens to the music and how to announce on a group of speakers.

## Speak a message

```yaml
action: music_assistant.play_announcement
target:
  entity_id: media_player.kitchen
data:
  message: Dinner is ready!
  tts_entity_id: tts.home_assistant_cloud
```

To speak in another language or voice than the text-to-speech entity normally uses, send the message with <a href="https://www.home-assistant.io/actions/tts.speak/" target="_blank" rel="noopener noreferrer">`tts.speak`</a> and its `language` and `options`.

## Play a sound

```yaml
action: music_assistant.play_announcement
target:
  entity_id: media_player.kitchen
data:
  url: http://192.168.1.10:8123/local/doorbell.mp3
  announce_volume: 40
  use_pre_announce: true
```

The sound can be anywhere the Music Assistant server can reach:

- In Home Assistant. Put the file in the <a href="https://www.home-assistant.io/integrations/http/#hosting-files" target="_blank" rel="noopener noreferrer">`www` folder</a>. For a file at `www/doorbell.mp3`, use the address in the example, but replace `http://192.168.1.10:8123` with the address of your own Home Assistant
- On the internet, such as `https://example.com/doorbell.mp3`
- On a web server of your own

## Options

Give either a message or a URL, not both.

| Option | In YAML | What it does |
|:--|:--|:--|
| Message | `message` | The text to speak. Needs a text-to-speech entity as well |
| Text-to-speech entity | `tts_entity_id` | The Home Assistant entity that speaks the message |
| URL | `url` | The address of the sound to play |
| Use pre-announce | `use_pre_announce` | Whether a chime plays first. If you leave it out, a message follows the setting of the player and a sound plays without a chime |
| Pre-announce URL | `pre_announce_url` | The address of a sound to use as the chime. It has to end in the name of an audio file, such as `chime.mp3` |
| Announce volume | `announce_volume` | The volume to play at, from 1 to 100. If you leave it out, the [volume settings](/integration/announcements/#volume) of the player are used. The minimum and maximum in those settings always apply |
