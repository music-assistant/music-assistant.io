---
title: Room Correction
description: How to measure a room with a phone and let Music Assistant correct what the room does to the sound
---

# Room Correction

Every room changes the sound of the speakers in it. Some bass notes boom, others almost disappear, and it sounds different from seat to seat. Room correction measures this where you listen and corrects it, so that your music sounds clearer and more balanced.

You measure with a microphone, usually the one in your phone, using the Music Assistant mobile app. Your speaker plays a series of test tones, and Music Assistant works out a correction from what the microphone hears. The player then applies it to everything it plays.

> [!CAUTION]
> Room correction is experimental. After an update you may need to measure again. Please <a href="https://contributors.music-assistant.io/without-code/report-a-bug/" target="_blank" rel="noopener noreferrer">report</a> any problems or unexpected results.

## What You Need

Measuring needs the mobile app or the desktop app. The versions that can measure are not released yet, and the mobile one will come to the [test versions of the app](/mobile/#official-mobile-apps) first. In the web interface you can listen to, adjust and compare corrections, but not measure.

- The [Music Assistant mobile app](/mobile/#official-mobile-apps) on an Android phone or an iPhone, with a direct connection to your Music Assistant server, for example on the same network. A remote connection does not work, so you cannot measure a speaker that your phone only reaches remotely, such as one in a car
- A speaker that plays on its own, outside any group, and whose volume Music Assistant can set
- A quiet moment of about 5 to 10 minutes, with fans, the TV and anything else that hums switched off
- The speaker's own sound features switched off, such as an equalizer, loudness, night mode or its own room correction

If you have a measurement microphone connected to a computer, you can use the Music Assistant [desktop app](/companion-app/) instead. See [Using a Measurement Microphone](#using-a-measurement-microphone).

### Known Limits

- Room correction does not work in surround. A player set to [5.1 or 7.1](/settings/individual-player/#surround-sound) needs its **Output channel mode** on stereo to use it, and a [home theater set](/player-support/sendspin/#home-theater-sets) cannot use it at all.
- Measuring the phone's own player, with the phone as both the speaker and the microphone, is untested. So is recording with the desktop app on Windows and Linux.

## Measuring

To start:

- **Mobile app**: open the menu of a player and select **Room correction**, then **Measure your room**.
- **Desktop app**: open **Room correction** in the [settings of the player](/settings/individual-player/#room-correction) and select **Measure your room**. It records with a microphone connected to the computer.

The web interface has the same page. Until the app versions that can measure are released, its **Measure your room** card says that measuring is not available yet.

You need to be allowed to change player settings and to use the player. Your music stops for the test and continues afterwards. Music from another app, such as Spotify Connect, may need to be started again.

First choose where you listen:

- **My seat** gives the best sound in the place where you usually sit. You hold the phone at 5 spots: where your head usually is, then about 20 cm (8 in) to the left, to the right, in front and behind.
- **Whole room** evens out the sound for every place in the room. You hold the phone at each spot where you listen, ideally at least 3 and up to 8.

In the mobile app, the measurement then has four steps. The desktop app asks for the microphone instead of the first step.

1. **Turn phone.** The microphone of most phones is at the bottom. Take the case off and turn the phone upside down, so that the microphone points up with nothing covering it. Select **My microphone is somewhere else** if your phone's microphone is not at the bottom, or if you use a [measurement microphone](#using-a-measurement-microphone).
2. **Volume.** The speaker plays a steady noise for up to a minute. Turn the volume up slowly until the app reports a good level. A normal listening volume usually works. Your speaker goes back to its own volume afterwards.
3. **Microphone check.** A short check that the room is quiet enough and that the microphone hears the speaker.
4. **Measuring.** Hold the phone still at ear height, away from your chest, while the speaker plays the test tones. The soft, steady sound that plays along is normal. Holding still matters more than the exact spot. The phone vibrates when a spot is recorded.

Good to know while measuring:

- Some speakers take a few seconds to start playing, so the noise and the test tones can start a little late.
- The microphone only records while the app is open on your screen. If you switch to another app or the screen locks, you have to measure the current step again.
- If something disturbs a spot, the app tells you what happened. You can measure the spot again, skip it, or leave it out of the result with **Continue anyway**.
- **Finish now** ends the measurement early. With fewer than 3 spots only the bass is corrected.
- The room correction page of the player shows the measurement on your other devices too, and you can stop it from there.
- A measurement is closed after 30 minutes without activity.
- The recording goes to your Music Assistant server and nowhere else.

### Optional Switches

The advanced settings of the first step have two switches, both off by default. The desktop app only has the first one.

- **Keep the recordings** saves the microphone recordings on your server, so that you can download them with the saved correction, for example to report a problem. They contain everything the microphone hears during the measurement. While the switch is off, the recordings are not kept.
- **Mono speaker** measures and corrects one channel only. Use it for a speaker that plays mono, such as a single smart speaker.

### What the Messages Mean

| Message | What helps |
|:--|:--|
| Steady noise covers part of the range | Something like a fan or a fridge hums. Turn it off and measure again. |
| Short sounds covered the test tones | A knock, a voice or a beep. Keep the room quiet and measure again. |
| We could not hear the speaker | Check that the speaker is on, not muted and playing through the right output. |
| The microphone has not moved | Move about 20 cm (8 in), or about 1 m (3 ft) for the whole room, then measure again. |
| The microphone moved a little | The spot is kept. Rest the phone on something steady for the next spots. |
| The speaker turns itself down when it plays loud | Use a lower test volume, which measures it more accurately. |
| The sound of the speaker changes with its volume | A loudness or dynamic bass setting in the speaker often does this. Turn it off. If you leave it on, the correction leaves the parts that change alone. |
| The speaker changed its sound while measuring | An adaptive EQ in the speaker does this. Turn it off in the speaker's app and measure again, or keep the result. |
| The microphone or speaker changes the sound by itself | Turn off sound processing on the speaker, or lower the test volume. |

You can only change the test volume before the first spot is recorded. To use another volume after that, start a new measurement.

## Listening to the Result

When the measurement is done, your music continues and you can switch room correction **Off** and **On** to hear the difference. To play something else, select **Choose music**. In the web interface, a bar above the player bar then keeps the switch at hand while you browse, and **Back to room correction** takes you back to the result.

You hear the change after about 10 seconds on most players and about 2 seconds on Sendspin players. [Some players](/dsp/#hearing-your-changes), such as AirPlay players, interrupt the music each time you switch.

Your music plays a little quieter than before, which leaves room for the correction. You can simply turn the volume up. **Off** and **On** are matched to sound equally loud, so that you compare the sound and not the volume.

**Sounds good, save it** saves the correction and makes it the active room correction of the player. If you do not give it a name, it is named after the listening area and the day, such as "Seat, 5 Mar".

If you close the app without saving, the room correction page of the player offers to continue or discard the result. It is lost when the Music Assistant server restarts or when you start a new measurement of the player, so save it soon.

## Saved Corrections

![Saved corrections](/assets/screenshots/room-correction/saved.png)

A player can have several saved corrections, for example one for the sofa and one for the whole room. One of them is active at a time, and **Off** plays without room correction. The menu of a correction lets you adjust, rename or delete it. In the web interface you can also download it, except over a remote connection:

- **Download the correction (WAV)** downloads the correction as an impulse response, for use in other software.
- **Download for Equalizer APO** downloads the correction as an Equalizer APO configuration. It is not offered for a correction that uses one of the [Precision settings](#advanced-settings) or **Cancel ringing with both speakers**.
- **Download recordings** downloads the recordings, if **Keep the recordings** was on during the measurement. They stay on your server until you delete the correction. If you stop or discard a measurement instead of saving it, its recordings cannot be downloaded and are deleted within 7 days.

The WAV and Equalizer APO downloads do not include [virtual bass](#adjusting-the-sound).

Measure again when you move the speakers or the furniture.

## Adjusting the Sound

Select **Adjust the sound** after a measurement. For a saved correction, select **Adjust** in its menu first. Play some music to hear every change, after the same short delay as switching the correction on and off.

<img src="/assets/screenshots/room-correction/adjust.png" alt="Adjusting the sound of a room correction" style="width: 400px;" loading="lazy" />

- **Character** sets the overall sound: Neutral (even and balanced), Warm (fuller, softer) or Bright (clearer, crisper). After measuring at least 3 spots with a calibrated microphone, or with **Trust my microphone fully** on, you can also choose Reference, the sound favored in listening tests.
- **Bass and treble** raise or lower the bass and the treble.
- **Virtual bass** makes deep bass easier to hear on a small speaker, by adding higher tones that give the impression of the notes it cannot play. It is only shown for a speaker that plays little low bass, and not for a player with a subwoofer. It is on by default after a new measurement.

To adjust a saved correction, first save or discard any unsaved measurement of the same player. Save your changes when you are done. If you leave with unsaved changes, you are asked whether to discard them. If an adjustment is still open, for example because you closed the browser, the room correction page of the player offers to continue or discard it. It is lost after 30 minutes without activity, or when you start a new measurement of the player.

### Advanced Settings

You do not need any of the advanced settings for a good result. Each option is only shown when it can change the result.

**What gets corrected**

- **Correct more than the bass** corrects the higher notes too, even after only one or two spots.
- **Stronger correction** corrects every measured note and cuts deeper, also where the measurement is less sure.
- **Trust my microphone fully** corrects the highest notes too. Only use it with a measurement microphone that you know is accurate.
- **Tame ringing bass notes** shortens bass notes that linger in the room. It is on by default.
- **Fill wide dips** raises wide ranges that are too quiet at every spot, by up to 6 dB.
- **Cancel ringing with both speakers** lets one speaker of a stereo pair help stop a ringing note from the other. It is experimental and also needs a fast server.
- **Leave the speaker's own bass alone** keeps the correction from fighting a speaker that changes its own bass on purpose. It is on by default.

**Precision**

Each step builds on the one before it.

- **More detail** is a finer correction that follows the room more closely.
- **Bass timing** makes the bass arrive together with the rest.
- **Full timing** makes low and high notes arrive together.

The Precision settings are marked **Needs a fast server**, as they need considerably more processing power. The timing settings are only offered for a **My seat** measurement.

**Reset advanced settings** returns them to the recommended defaults. Character, bass and treble stay as they are.

### Comparing Blindly

The blind comparison is only in the web interface and the desktop app, not in the mobile app.

It is easy to prefer a setting only because you know it is the more advanced one. **Compare blindly**, at the end of the advanced settings, lets you compare two settings without knowing which one you hear. Play some music on the player first.

Choose what to compare the current sound with, for example the recommended correction, or the same correction without one of its options. Both play at the same loudness and are only called **1** and **2**.

<img src="/assets/screenshots/room-correction/blind-compare.png" alt="A round of the blind comparison" style="width: 450px;" loading="lazy" />

A comparison has 9 rounds. In each round, play **1** and **2** as often as you like and listen to each for at least 5 seconds, then pick the one you prefer, or **No difference**. A switch is heard after the same short delay as switching the correction on and off.

Which sound is **1** and which is **2** changes between rounds. In one round both are the same sound, and that round does not count. At the end you see which was which, how often you preferred each, and whether that is a clear preference. If you clearly preferred the other sound, **Use this one** switches to it.

You cannot compare blindly on [players that interrupt the music](/dsp/#hearing-your-changes) at every switch. The comparison stops if you change the sound or its options, or group the player.

## About Your Room

**About your room** shows what was measured and what the correction does about it. It is only in the web interface and the desktop app, not in the mobile app. You find it below **Adjust the sound** after a measurement, or when you select **Adjust** in the menu of a saved correction.

The first graph shows how even each speaker sounds at your seat, or in your room after a **Whole room** measurement, from low to high notes, before and after correction. The curve after correction is calculated, not measured again. It does not need to be flat: a little more bass and softer treble sound more natural.

- **Shaded parts** are not corrected. The notes are too low for the speakers, too high for the microphone, could not be measured reliably, or were left out because you measured fewer than 3 spots.
- **Marks** show the bass notes that ring in your room, with how long they last before and after correction.

The second graph shows the first 20 ms after a sound. A bump after the start is an echo from a nearby surface. A correction cannot remove echoes. You can weaken them with something soft on that surface, such as a curtain or an acoustic panel, or by moving the speaker away from it or turning it toward your seat.

**Also found** lists what else the measurement showed:

- A speaker that plays louder. A **My seat** correction evens this out.
- A speaker that reaches you first. The correction holds it back to match the other.
- Bass that arrives late. **Bass timing** brings it in line.
- A speaker that changes its own bass. Turn off its loudness or extra bass setting.

## Groups

A player keeps its room correction in a group when the group can use DSP, as described in the [Digital Signal Processing](/dsp/) overview. In other groups the correction is paused and comes back when you ungroup the player.

You cannot measure a group, or a player while it is in one. Ungroup the players and measure each on its own. A stereo pair that is one player in Music Assistant is measured as one.

## Using a Measurement Microphone

A measurement microphone is more accurate than the microphone of a phone, above all for high frequencies. A phone microphone is only trusted up to about 4 kHz, and nothing above 8 kHz is corrected with it. This also applies to a measurement microphone without its calibration file, unless you switch on **Trust my microphone fully**.

- **Connected to the phone.** Plug the microphone in. In the **Turn phone** step, select **My microphone is somewhere else**, then **I use a calibrated microphone connected to my phone**, and add the calibration file that came with the microphone. At each spot, point the microphone the way its maker says.
- **Connected to a computer.** In the desktop app, choose the microphone under **This computer** and add its calibration file in the same step. If the input runs above 48 kHz, set it to 48 kHz in the sound settings of the computer.

A calibration file is a text file with a frequency and a dB value on each line, as REW, miniDSP, Sonarworks, Dayton and CSL provide them. It stays on your server, so you can pick it again for the next measurement, until you delete it. You cannot change the calibration once the first spot is measured.

## Room Correction and DSP

Room correction is separate from the [DSP settings](/dsp/) of a player. It works whether DSP is enabled or not, and it comes first, before the filters of the DSP path.

A correction can make the loudest peaks distort. While DSP is off, Music Assistant adds a [Safety Limiter](/dsp/#safety-limiter) after the correction automatically, and the [Audio Pipeline](/audiopipeline/) shows it. While DSP is on, keep one at the end of the DSP path.
