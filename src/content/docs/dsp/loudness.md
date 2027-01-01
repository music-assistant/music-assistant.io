---
title: DSP Loudness
description: Explanation of the use and effect of the DSP Loudness filter
---

# Loudness

The Loudness filter raises the bass as the volume of the player goes down. The human ear is less sensitive to low frequencies at low volume, so music that sounds balanced at a normal level sounds thin when played quietly. Loudness makes up for this.

This filter is added and configured in the [DSP settings for a player](/settings/individual-player/#dsp-settings). See the [Digital Signal Processing overview](/dsp/) for the full filter path.

## Usage

![Loudness](/assets/screenshots/dsp-loudness.png)

Enabling Loudness makes the music quieter at every volume, to leave room for the added bass. Turn the volume up to make up for it.

**Full sound at this volume and louder** is the volume at which the music already sounds full. At this volume and above it, no bass is added. The further the volume goes below it, the more bass is added.

To choose this volume, play some music at a level where it sounds full and select **Use current volume**. You can also enter a number yourself, from 1 to 100. The setting starts at the current volume of the player, but no lower than 20 and no higher than 70. If DSP is off when you add Loudness, the setting shows **Set automatically** instead of a number until you enable DSP.

While music plays, the amount of bass that is currently added is shown below the control and in the [Audio Pipeline](/audiopipeline/) of the player.

## Things to Know

- **The bass follows with a delay**: After a volume change, the bass changes after about 10 seconds on most players. On Sendspin players it takes up to 30 seconds, as they get up to 30 seconds of music in advance. They get less in advance for a few minutes after you change a DSP setting, so then it only takes about 2 seconds. On [players that interrupt the music at every change](/dsp/#hearing-your-changes), such as AirPlay, Sonos and Google Cast, the bass only changes with the next track, or when you skip or seek.
- **Speakers with their own loudness setting**: Turn off any loudness or extra bass setting of the speaker or amplifier. Otherwise the bass is raised twice.
- **Players that do not report their volume**: Loudness does nothing.
- **Groups**: The bass of each player follows the volume of that player, not the group volume. In a group that cannot use DSP, Loudness does nothing.

## Technical Details

The filter is a gentle low shelf centred on 170 Hz. It adds 0.4 dB of bass for every dB that the volume is below the set volume, up to a maximum of 8 dB. Halving the volume counts as 10 dB, so half of the set volume adds about 4 dB of bass, and a quarter of it or less adds the full 8 dB. The level of the whole signal is lowered by 8 dB while the filter is enabled.
