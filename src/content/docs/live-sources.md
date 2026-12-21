---
title: Live Sources
description: Find and start audio that comes in live, such as the line-in of a speaker, Spotify Connect or a stream from a PC, and how live sources are named
---

# Live Sources

A live source is audio that comes into Music Assistant in real time from a device or app in your home, rather than from your library. For example:

- The line-in of a [Sendspin device](/player-support/sendspin/#audio-inputs), with a record player or a microphone connected to it
- The line-in, microphone or USB audio input of the machine running the [Local Audio app](/player-support/local-audio/#audio-input)
- [Spotify Connect](/plugins/spotify-connect/) and the [AirPlay Receiver](/plugins/airplay-receiver/), which let the Spotify app or an Apple device play on your players
- A stream from a PC, through the [VBAN Receiver](/plugins/vban-receiver/)

Some speakers also have their own inputs, such as the TV input or line-in on a Sonos speaker. Music Assistant doesn't play these itself. It tells the speaker to switch to them. You'll find them in the same places as live sources.

Radio stations are not live sources. They are items in your library, on the **Radio** page.

## Finding and Starting a Live Source

Open **Live sources** in the menu, just below **Radio**. It lists the live sources and inputs you can play on the selected player. Each row shows the source's name, and underneath it the player it belongs to or where it comes from.


Select a row to start playing it, or to switch the speaker to that input. Each row also has a ⋮ menu with **Play Now**. If you're allowed to change settings, that menu also has **Settings**, which opens the settings for the source or the player it belongs to.


The **Live sources** menu item only appears when there's something to play. It can be moved or hidden like the other menu items, with **Edit menu**, see [Main Menu](/ui/#main-menu).

You can also start a live source from:

- **Browse**, which has a **Live sources** folder with the live sources the selected player can play. The inputs of a speaker are not in it
- [Search](/ui/#global-search), which finds a live source by its name. Matches show under **Live sources** while **All** is selected, and selecting one starts it on the selected player
- **Select source** in a player's menu. This lists everything that player can play, including its live sources and inputs.


## Which Players Can Play What

What the page lists depends on the selected player:

- **The input of a device and a stream from a PC** play on any player, stereo pair or group, so every player lists them. Each one can only play in one place at a time. If you start it on another player, it moves there.
- **Spotify Connect and the AirPlay Receiver** are turned on for each player separately, either in the player's [Audio Sources](/settings/individual-player/#audio-sources) settings or in their own settings. Each one belongs to a single player, and only that player lists it. You start the AirPlay Receiver from your Apple device, and it only appears while that device is playing to it.

- **The inputs of a speaker**, such as TV and Line-in, are listed on that speaker. Some systems also let a speaker play the input of another one. A Sonos (S2) speaker lists the line-in of your other Sonos speakers, as long as something is plugged into it. A HEOS device lists the inputs of your other HEOS devices. A TV input can only be played on the speaker it belongs to.

When a speaker is grouped with another speaker, it plays whatever the group plays. Its own inputs aren't listed until it leaves the group.


If a user only has access to some players, they see the live sources for those players, plus any live sources that don't belong to a player.


## Names

Each live source has a name that says what it is, such as Record player or Spotify Connect. Depending on where you see it, the player's name may be added too.


- **On its own player** it shows just its name. On the Living Room player, you see Record player and Spotify Connect.
- **Elsewhere**, the player's name is added in brackets, for example Record player (Living Room). You see this in another player's source list and in now playing on another player or a group.
- **On the Live sources page, in search and in Browse**, the name of the player is on the second line instead.
- **A live source that doesn’t belong to a player**, such as the VBAN Receiver, always shows just its name. So does a Sendspin device that only has an input and no speaker. On the Live sources page, in search and in Browse, the name of its provider is on the second line.

The same goes for inputs one speaker offers from another. It shows as Line-in on its own speaker and, for example, Line-in (Den) everywhere else.

Where the names come from:

- **The input of a Sendspin device** is called Line-in until you name it with **Name of the input** in the settings of its player, see [Sendspin settings](/player-support/sendspin/#settings). A Sendspin device that only has an input takes the name of its player.
- **Spotify Connect, the AirPlay Receiver and the VBAN Receiver** have the name of the source under **Settings → Music**. Select the pencil icon next to the name to edit it
- **The inputs of a speaker** keep the names the speaker gives them

## In Home Assistant

In Home Assistant, a Music Assistant player lists the same sources you see under **Select source** in Music Assistant. Home Assistant picks a source by its name, so use the name exactly as that player shows it in your automations and scripts. Here's an example.:

```yaml
action: media_player.select_source
target:
  entity_id: media_player.living_room
data:
  source: Record player
```

Renaming an input, a source or a player changes these names, so update the automations that use them.

### Starting a Live Source with Play Media

You can also start a live source with `media_player.play_media` or the [Music Assistant play_media action](/faq/massplaymedia/), using its URI instead of its name. A URI doesn't change when you rename the source or the player, so automations that use one keep working.

The URI of a live source looks like this:

```
<provider>://audio_source/<source id>
```

For the line-in of a [Sendspin device](/player-support/sendspin/#audio-inputs), the provider is always `sendspin` and the source ID is the ID of that device, for example `sendspin://audio_source/kitchen-sendspin`.

The easiest way to get the exact URI is to let Music Assistant show it to you:

1. Start the live source on a player from Music Assistant, as described in [Finding and Starting a Live Source](#finding-and-starting-a-live-source)
2. In Home Assistant, go to **Developer tools → States** and open the `media_player` entity of that player
3. Copy the value of `media_content_id`. That is the URI of the live source

Here's an example that plays the record player connected to the line-in of a Sendspin device in the kitchen on the living room speaker:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room
data:
  media_content_id: sendspin://audio_source/kitchen-sendspin
  media_content_type: music
```

A live source plays on its own, so it can't be enqueued with other media or combined with them in one action. To start a live source by its name, use `media_player.select_source` as shown above.

The inputs of a speaker, such as the line-in or TV input of a Sonos speaker, don't have a URI like this, because Music Assistant doesn't play them itself. Use `media_player.select_source` for those.

> [!NOTE]
> **Providers you can add more than once**, such as the VBAN Receiver, have a different provider part in their URIs. Instead of just the provider's name, the part before `://` is the ID of that copy of the provider, which is different on every system. For example, the URI of a VBAN Receiver looks like `vban_receiver--zTriVEBK://audio_source/main`. Each copy has its own ID, so make sure you copy the URI of the one you want.
