---
title: Loudness Analysis
---

# Loudness Analysis Provider  <img src="/assets/icons/loudness-analysis-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

The **Loudness Analysis** provider measures how loud each track, radio station, podcast episode and audiobook is, so Music Assistant can play everything at a similar volume, whichever source it comes from. It uses FFmpeg's EBU R128 standard for this.

It's built in, always on and can't be turned off. Anything without a measurement is measured while it plays. Tracks from [Local files](/music-providers/local-files/) sources, including network shares, are also measured in the background.

## What is measured

For each analysed track:

- **Integrated loudness** — EBU R128 LUFS.
- **Loudness range** — EBU R128 LU.
- **True peak** — ITU-R BS.1770-4 dBTP.

When a track already carries a loudness value from its tags or from the music provider, that value is used and the track is not analysed at all. The tags read are `R128_TRACK_GAIN` and `R128_ALBUM_GAIN`, then `REPLAYGAIN_TRACK_GAIN` and `REPLAYGAIN_ALBUM_GAIN`, with the R128 pair taking priority where both are present. Plex, Subsonic and Tidal report the same data through their own APIs.

Album level values come only from those tags or from a music provider. This provider measures the individual track, so unless a music provider supplies one, album gain is available only for tracks carrying an `R128_ALBUM_GAIN` or `REPLAYGAIN_ALBUM_GAIN` tag. The album tag is read alongside the track tag, so a file that carries an album value but no track value is treated as having no loudness value at all. How the values are chosen and applied is covered on the [Technical Information](/faq/tech-info/#volume-normalization) page.

Tracks shorter than 10 seconds, or whose measurement comes back near silence, are skipped to avoid unreliable values. A track longer than 10 minutes is still measured, using its first 10 minutes.

When something is measured while it plays, the measurement is only saved once enough of it has played:

- A track is saved once the whole track, or its first 10 minutes, has played. If you skip it early or start part way through, it's measured on a later play.
- A radio station is saved once you've listened to it for 10 minutes. It's measured again every time you listen, and each new measurement replaces the saved one, as a station's volume can change from day to day.
- A podcast episode or audiobook is saved once 10 minutes of it have played, wherever you started, or once it has played from start to end.

Until then, Music Assistant guesses the volume, and you might hear it [change once, slowly, the first time something plays](/faq/troubleshooting/#the-volume-changes-during-a-track).

## Measuring a track again

If a track's measured loudness is wrong, select `Refresh item` from the track's menu. This clears the measurement, and the track is measured again: a track from Local files by the background scan, any other track the next time it plays. Loudness from tags or a music provider is not affected. If the wrong value was already written to the file with the setting below, remove the `REPLAYGAIN_TRACK_GAIN` tag from the file first, as a tag always wins over a measurement.

## How the data is used

- **[Volume normalization](/settings/playback/#volume-normalization)**. Keeps perceived loudness consistent when transitioning between tracks from different sources (a loudly-mastered modern album, a quiet jazz release, a podcast and a streaming track all play back at comparable loudness). How the measurement is used is chosen under [**Settings → Players → Playback**](/settings/playback/#volume-normalization), and normalization is switched on or off per queue.
- When a track is played through a player that has volume normalization disabled, or from a source that delivers its audio at a loudness target of its own, the live loudness measurement is skipped, as no gain would be applied. However, a background job continues to measure local library tracks independently of playback, so a measurement is still produced over time.

## Settings

- <b>Write `REPLAYGAIN_TRACK_GAIN` tags back to files.</b> When enabled, a `REPLAYGAIN_TRACK_GAIN` tag is written into each audio file after its loudness has been measured. This is the only situation in which Music Assistant ever modifies an audio file and by default this is off.

This is useful when other apps on the network read these tags for their own volume normalization. Write access to the file is required; read-only files are silently skipped.
