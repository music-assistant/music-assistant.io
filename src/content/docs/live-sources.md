---
title: Live Sources
description: Find and start audio that comes in live, such as the line-in of a speaker, Spotify Connect or a stream from a PC, and how live sources are named
---

# Live Sources

A live source is audio that comes into Music Assistant in real time from a device or app in your home, rather than from your library. For example:

- The line-in of a [Sendspin device](/player-support/sendspin/#audio-inputs), with a record player or a microphone connected to it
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
- **Select source** in the menu of a player, which lists the sources of that player, with its own live sources and the inputs it can switch to among them

## Which Players Can Play What

What the page lists depends on the selected player:

- **The input of a device and a stream from a PC** play on any player, stereo pair or group, so every player lists them. Each plays in one place at a time: starting it on another player moves it there
- **Spotify Connect and the AirPlay Receiver** are turned on per player, in the player's [Audio Sources](/settings/individual-player/#audio-sources) settings or in their own. Each plays on its own player, and only that player lists it. The AirPlay Receiver is started from the Apple device, and is listed only while that device plays to it
- **The inputs of a speaker**, such as TV and Line-in, are listed on that speaker. Some systems also let a speaker play the input of another one: a Sonos (S2) speaker lists the line-in of your other Sonos speakers while something is connected to that line-in, and a HEOS device lists the inputs of your other HEOS devices. A TV input stays with its own speaker

A speaker that has joined the group of another speaker plays what that speaker plays, so its own inputs are not listed until it leaves the group.

A user who may only use some players sees the live sources of those players, and the live sources that belong to no player.

## Names

A live source has a name that says what it is, such as Record player or Spotify Connect. Where it shows decides whether the name of its player is added:

- **On its own player** it shows by its name alone. The source list of Living Room shows Record player and Spotify Connect
- **Elsewhere**, where one line has to say it all, the name of its player follows: Record player (Living Room). That is how it shows in the source list of another player, in now playing on another player or a group, and in Browse
- **On the Live sources page and in search**, the name of the player is on the second line instead
- **A live source that doesn’t belong to a player**, such as the VBAN Receiver, always shows just it’s name. So does a Sendspin device that only has an input and no speaker.

The same goes for inputs one speaker offers from another. It shows as Line-in on its own speaker and, for example, Line-in (Den) everywhere else.

Where the names come from:

- **The input of a Sendspin device** is called Line-in until you name it with **Name of the input** in the settings of its player, see [Sendspin settings](/player-support/sendspin/#settings). A Sendspin device that only has an input takes the name of its player.
- **Spotify Connect, the AirPlay Receiver and the VBAN Receiver** have the name of the source under **Settings → Music**, where the pencil next to its name sets a name of your own
- **The inputs of a speaker** keep the names the speaker gives them

## In Home Assistant

A Music Assistant player in Home Assistant lists the same sources as **Select source** does for that player, with its own live sources and the inputs it can switch to among them. Home Assistant selects a source by its name, so an automation or script uses the name as that player shows it:

```yaml
action: media_player.select_source
target:
  entity_id: media_player.living_room
data:
  source: Record player
```

Renaming an input, a source or a player changes these names, so update the automations that use them.
