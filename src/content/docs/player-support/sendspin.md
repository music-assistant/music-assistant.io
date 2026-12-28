---
title: "Sendspin"
---

# Sendspin <img src="/assets/icons/sendspin-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

<a href="https://www.sendspin-audio.com/" target="_blank" rel="noopener noreferrer">Sendspin</a> is Music Assistant's own way of sending audio to a player. It keeps several devices playing in sync with each other, closely enough that the same track can play in more than one room without any echo between them.

It is built into Music Assistant and switched on from the start, so there is nothing to install. Your browser becomes a Sendspin player when you switch on its [web player](#the-web-player), and Sendspin speakers and apps appear on their own once they are on your network.

AirPlay and Squeezelite players (including Squeezebox hardware) can be grouped with Sendspin speakers and play in sync. Cast speakers can join too, see [Sendspin on Cast devices](/player-support/google-cast/#sendspin-on-cast-devices). If a device supports more than one of these, it gets one Sendspin output, and Music Assistant uses Squeezelite first, then AirPlay, then Cast for it. To make it use a different one, switch off the one you don't want in that player's [output protocol settings](/settings/individual-player/#output-protocols). When it moves, the output keeps its settings, but each of these protocols keeps its own sync delay. When Cast takes it over, it is switched off until you turn it on in those settings, as Sendspin on Cast is experimental. It does not move while the speaker is powered off or out of reach.

Sendspin was developed by the <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener noreferrer">Open Home Foundation</a> and is free for anyone to build on, so the range of devices and apps that support it is growing.

A Sendspin device with a line-in, a microphone or another audio input can also bring that audio into Music Assistant, see [Audio Inputs](#audio-inputs).

> [!CAUTION]
> **Technical Preview**
>
> Sendspin is still in technical preview. It works, but expect it to change.
    
## Features

- **Synchronised multi-room audio**: every connected device stays in step
- **Automatic discovery**: Sendspin devices on your network are found on their own
- **Per-player audio settings**: each device gets its own equaliser and volume
- **Control from the device**: play, pause and skip can be driven from the player as well as from Music Assistant
- **Audio inputs**: a line-in, turntable or microphone on a Sendspin device can play on any player, see [Audio Inputs](#audio-inputs)
- **Track information**: title, artwork and progress appear on every device
- **Announcements over the music**: the music goes quiet while an announcement plays and comes back afterwards, see [Announcements](/integration/announcements/#sendspin-speakers)
- **Stereo pairs and home theater sets**: Sendspin speakers can play together as one player, from a stereo pair up to 7.1 surround, see [Multi-Channel Players](#multi-channel-players)

## Configuration

The Sendspin provider is **built-in and always enabled**. There are no configuration options required to get started.

Individual Sendspin players will appear automatically when clients connect. A Sendspin device that only controls playback, such as a remote or a volume knob, is listed under **Controllers** on [Settings → Players](/settings/individual-player/), and is not something you play to.

## Setting Up a Device

A device that allows guest access, which means connecting without pairing, is ready to play to as soon as it is found. A device that only accepts pairing, a device with an audio input, and a device that another server is using show <b>Pairing required</b> until you set them up here. Select the player, or press <b>Start setup</b> in its settings:

- <b>Connect unpaired.</b> Only offered when the device allows guest access. Quick, but the connection is not verified. A device with an audio input offers <b>Connect unpaired with audio input</b> instead, and <b>Connect unpaired without audio input</b> if it can also play
- <b>Pair device.</b> Sets up a permanent, verified connection using the pairing code the device gives you. A device without a pairing code gives you a pairing token instead

When you pair a device or connect it with its audio input, setup then asks where its line-in should play automatically. This is the same choice as the <b>Automatically play line-in on</b> setting below.

To pair a device you connected unpaired, use <b>Reconfigure player</b>. Bridged players and the built-in web player have nothing to set up.

## Settings

In addition to the [Player Support Settings](/settings/player-provider/) when setting up this provider the following settings are available:

- <b>Manual IP addresses for discovery.</b> Sendspin players are normally found on their own. If yours is not, add its IP address or network name here, for example 192.168.1.50 or speaker.local. Music Assistant will then connect to it directly, and keep trying if the device is switched off when MA starts
- <b>Allow legacy clients.</b> On by default. Lets devices and apps that use an older version of Sendspin connect, including ones without encryption (see [Older Devices](#older-devices)). Turned off, only devices and apps that follow the current version of the Sendspin specification connect, and most need an update first. A device or app that is not up to date may go silent for the rest of the current track when you change the track that plays next. Players can then get the queue one track at a time, with **Playback method** on **Track by track, queued on the player**, where they start. A track can then change the sample rate without restarting the stream, and title, artwork and progress change the moment the track starts. Only shown while <b>Show advanced settings</b> is on

Sendspin does not stream over HTTP, so of the [settings shared by most protocols](/settings/individual-player/#settings-shared-by-most-protocols) these players show only **Output channel mode**, **Playback quality** and **Playback method**. A device that can play 5.1 or 7.1 also has the settings for [surround sound](/settings/individual-player/#surround-sound). In addition to the standard [Individual Player Settings](/settings/individual-player/), Sendspin players have the following:

- <b>Security status.</b> The Sendspin settings of each device start with its security state: paired, connected through guest access, connected without encryption (see [Older Devices](#older-devices)), or pairing lost. A device that lost its pairing cannot play until you pair it again with <b>Reconfigure player</b> or remove the old pairing with <b>Unpair</b>. A device you unpaired, or that stopped allowing guest access, stays disconnected until you set the player up again
- <b>Unpair.</b> Removes the pairing with this device. Both sides forget the stored credential
- <b>Turn on audio input / Turn off audio input.</b> Shown for a device with an audio input that is connected through guest access. Starts or stops sending its audio to Music Assistant, see [Audio Inputs](#audio-inputs)
- <b>Automatically play line-in on.</b> Chooses where the line-in plays automatically: This device, another player, or Off. Only shown for devices with a line-in
- <b>Name of the input.</b> The name of the audio input, such as Record player. It is Line-in until you change it. The source list of the player itself shows the name alone, while Browse and other players show it with the name of the player, such as Record player (Living Room). Only shown for a device that has an audio input and also plays; a device that only has an input is named by its player
- <b>Delay of the input.</b> How long the audio of the input is held back before it plays, so that hiccups in the network of the device are not heard. Use **Low** for a device on a network cable, **Normal** (the default) for good Wi-Fi and **High** for weak Wi-Fi. **High** plays almost a second later than the other two. Choose a longer delay when the audio drops out. Your speakers add a delay of their own, about a second on a group with AirPlay speakers. A change is heard right away. Only shown for a device with an audio input
- <b>Static playback delay (ms).</b> Only shown for devices that support it. Shifts this player's audio to keep it in sync with the others, from 0 up to 5000 ms. Increase it if audio on this player is heard too late, for example to make up for delay added by an amplifier, active speakers or the device's own operating system. [Speaker Sync](#speaker-sync) can measure and set it for you
- <b>[Playback quality](/settings/individual-player/#playback-quality).</b> Picks the codec out of the ones the player offers: **Lossless, uncompressed** sends PCM, **Lossless, compressed** FLAC and **High quality, compressed** Opus. A level the player does not offer is greyed out with the reason. It starts on the codec the player picks itself. A change applies to what is playing without a restart, once the audio already sent ahead to the player has played, which can take up to about 30 seconds. A format picked in the former <b>Preferred audio format</b> setting moves to the level of its codec
- <b>[Playback method](/settings/individual-player/#playback-method).</b> With <b>Allow legacy clients</b> off, starts on **Track by track, queued on the player** and can be set to **Continuous stream**. With it on, **Continuous stream** is the only option. With a continuous stream, every song plays at the sample rate of the first song. With Track by track, the sample rate goes up when a song with a higher rate starts, without interrupting playback. If the player can't play a song's sample rate, the closest rate it supports is used.
- <b>Smooth transitions.</b> On by default. Instead of cutting the music off, fades it out over about a second when you pause, and crossfades into the new song in about a third of a second when you skip to another song in the queue. The crossfade on a skip needs the **Track by track** playback method; with a continuous stream, or when you seek, the music still cuts. A group follows the setting of the player that leads it.

Unpair on a paired device only shows while <b>Show advanced settings</b> is on.

## Speaker Sync

Speaker sync lines up the timing of speakers that play over Sendspin. Each speaker plays a short test sound while your phone listens, and Music Assistant sets the **Static playback delay (ms)** of each speaker from what the phone heard.

> [!CAUTION]
> **Experimental**
>
> Speaker sync is experimental. Expect it to change.

You need:

- A phone with a microphone, with Music Assistant open over a secure connection (HTTPS, or through Home Assistant). Browsers only allow the microphone on a secure connection, and the page says **Needs a secure connection** without one
- An admin account
- At least two speakers that play over Sendspin and are switched on. Speakers bridged from AirPlay, Squeezelite or Google Cast count too
- Speakers at their normal volume. A muted speaker, or one at volume 0, is marked **Muted** and can't be picked until you turn it up

> [!IMPORTANT]
> **Sync all speakers that play together in one go.** The delays from a run only fit the speakers of that run. Syncing a new speaker with just one speaker of a group you synced before puts that group out of time.

### Starting a Run

Open the settings of the Sendspin provider and select **Sync speaker timing**.

[![Sendspin provider settings with the Sync speaker timing button](/assets/screenshots/sendspin-sync/settings-entry.png)](/assets/screenshots/sendspin-sync/settings-entry.png)

Under **Pick your speakers**, tick every speaker that should play in time and select **Start**. Your browser asks to use the microphone.

[![Speaker sync page on a desktop with the list of speakers to pick](/assets/screenshots/sendspin-sync/speaker-picker-desktop.png)](/assets/screenshots/sendspin-sync/speaker-picker-desktop.png)

<img src="/assets/screenshots/sendspin-sync/speaker-picker-phone.png" alt="Speaker sync page on a phone with two speakers ticked and the Start button" style="width: 300px;" loading="lazy" />

A speaker that is playing is marked **Playing**. With one of those ticked, the button reads **Stop playback and start**, and the speaker resumes when you are done.

### What Happens to Your Speakers

While a run is going, the speakers you picked are grouped together and whatever they were playing is stopped. Only the speaker you are measuring plays the test sound, and the others are silent.

Everything goes back to how it was when you select **Finish** or **Stop**, or leave the page. If the phone goes out of reach, the run ends by itself after three minutes and the speakers are given back.

### Measuring

Keep the room quiet and keep the page open with the screen on.

1. Go to your first speaker, stand where you usually listen, and tap its button. Hold still for about ten seconds while the phone listens
2. Do the same for every other speaker, in any order
3. Go back to the first speaker and measure it again from the same spot

<img src="/assets/screenshots/sendspin-sync/walk.png" alt="Measuring on a phone: two measured speakers marked Good, with the first speaker asked for again" style="width: 300px;" loading="lazy" />

Each speaker shows how well it was heard: **Good**, **Weak** or **Poor**. After a weak or poor reading, turn the speaker up, move closer or make the room quieter, and measure it again. **Start over** clears all readings, and **Stop** ends the run.

### Applying the Results

**Results** shows the delay each speaker will get. The earliest speaker stays as it is and the others are moved to match it. Select **Apply delays** to save them.

<img src="/assets/screenshots/sendspin-sync/results-ready-to-apply.png" alt="Results marked Checked and ready, with the delay each speaker will be set to and the Apply delays button" style="width: 300px;" loading="lazy" />

Applying replaces the **Static playback delay (ms)** of each speaker, including a value you set by hand. The page then shows what each speaker had before as **was**. To undo, set the delay of each speaker back to that value in its player settings.

<img src="/assets/screenshots/sendspin-sync/results-applied.png" alt="New delays saved, with each speaker's new delay, the delay it had before, and the Finish and Measure again to check buttons" style="width: 300px;" loading="lazy" />

Select **Finish** to get your speakers back. To check the result first, select **Measure again to check** and walk past the speakers once more. A millisecond or two between them means they are in sync.

When the readings can't be trusted there is no **Apply delays** button, and a message such as **The readings don't add up** says what went wrong. Follow its advice and take the readings again, which usually means **Start over** and holding still while the phone listens.

<img src="/assets/screenshots/sendspin-sync/results-cant-apply.png" alt="Results that can't be applied, with the message The readings don't add up and no Apply delays button" style="width: 300px;" loading="lazy" />

### Speakers Set by Hand

Music Assistant can't change the delay of every speaker. An ESPHome speaker without `static_delay_adjustable: true` is one example. These are marked **Set by hand**. Include them anyway, so the others line up with them.

Their result is an amount to add on the device itself, on top of the delay it already has. A speaker that is at 20 ms and shows **add 43 ms by hand** needs 63 ms. On an ESPHome speaker, turn on `static_delay_adjustable` and Music Assistant sets the delay for you next time.

### Notes

- For a speaker bridged from AirPlay, Squeezelite or Google Cast, only the protocol in use during the run is synced. Each protocol keeps its own delay, so run speaker sync again after the speaker moves to another one
- A speaker that dropped off during a run may be left muted or at volume 0. Unmute it or turn it up yourself

## Audio Inputs

A Sendspin device with a line-in or AUX connection, a turntable preamp, a microphone or another audio input can bring that audio into Music Assistant. The input can then play on any available player, stereo pair or group. This is part of Sendspin itself, so there is nothing to install or switch on.

> [!NOTE]
> A device only sends its audio to Music Assistant once you allow it, by pairing it or by connecting it unpaired with its audio input. See [Setting Up a Device](#setting-up-a-device).

### Playing an Input

Select the player, stereo pair or group where you want to hear the input, open **Live sources** in the menu and select the input. It is also in the **Live sources** folder in **Browse**, see [Live Sources](/live-sources/). A device that is also a player lists its own input among the sources of that player too.

Each input can play on only one target at a time. Starting the same input on another target moves it there. The inputs of different devices can play on different targets at the same time.

An input keeps the sample rate and bit depth of the line-in, for example 96 kHz, 24-bit from a hi-res turntable preamp. Each player then converts the audio to a format it can play, if needed. Music Assistant adjusts for small timing and network variations to keep playback stable.

### Playing Automatically When a Line-In Becomes Active

Music Assistant can start playing the line-in of a device on a chosen player as soon as it becomes active. For example, lowering the needle onto a turntable can start playback in the room you selected.

Choose the destination with the **Automatically play line-in on** setting of the device. You can select any available player, stereo pair or group, and the destination does not need to use Sendspin. A device that also plays defaults to **This device**, and a device that only has an input defaults to **Off**. Setting up the device asks for the destination too.

Playback starts after a short delay, which prevents brief signal changes from triggering it by accident. It stops after the signal has been absent for one minute.

Restarting Music Assistant or reconnecting a device does not start an input that was already active. Automatic playback also does not move an input that is already playing somewhere else.

### Interruptions and Reconnecting

Brief gaps in the audio do not stop playback right away. An input you started yourself waits for the audio to return and stops only when its device times out. An input that started automatically stops after one minute without a signal, as described above.

If a device disconnects while its input plays, Music Assistant keeps playback open with silence. When the device reconnects before the timeout, the live audio resumes once its buffer has been rebuilt. Audio from the time the device was disconnected cannot be recovered.

If a device only becomes unavailable and does not reconnect, its input does not start again by itself.

## Multi-Channel Players

Speakers with Sendspin built in can play together as one player, each on its own channel or channels. These are the layouts you can make:

| Layout | Channels |
| --- | --- |
| **Stereo pair** | Left, Right |
| **Stereo pair with subwoofer** | Left, Right, Subwoofer |
| **Speaker with subwoofer** | One speaker and a subwoofer |
| **3.0** | Left, Right, Center |
| **3.1** | Left, Right, Center, Subwoofer |
| **4.0** | Left, Right, Surround left, Surround right |
| **4.1** | Left, Right, Subwoofer, Surround left, Surround right |
| **5.0** | Left, Right, Center, Surround left, Surround right |
| **5.1** | Left, Right, Center, Subwoofer, Surround left, Surround right |
| **7.1** | Left, Right, Center, Subwoofer, Surround left, Surround right, Rear left, Rear right |

All speakers need to be set up and connected when you make the player, and a speaker can be part of one multi-channel player at a time. Only Sendspin speakers can be combined this way. The web player and bridged players, such as Google Cast devices in Sendspin mode, can't be part of a multi-channel player.

### Stereo Pairs

Two speakers play as one player, with one speaker on the left channel and the other on the right.

To make a stereo pair:

1. Open the settings of one of the speakers, then [Output protocols](/settings/individual-player/#output-protocols), and open the ⋮ menu of its Sendspin output
2. Select **Make multi-channel player…**
3. Leave the **Layout** on **Stereo pair**
4. Pick the other speaker
5. Each speaker is shown next to its channel, **Left** or **Right**. The swap button swaps the two
6. Give the stereo pair a **Name** and select **Create**

The Sendspin output of each speaker moves to the new player. A player that has no other output disappears, together with its settings.

The stereo pair works as one player:

- It has one volume. Turning the volume up or down on one of the speakers changes the other one too
- Its [DSP](/dsp/) settings apply to both speakers. A filter for one channel, such as a [Parametric Equalizer](/dsp/parametriceq/) band for the left channel only, changes only the speaker that plays that channel
- In a group it takes part as one player
- While one speaker is offline, the other plays both channels until it is back. A [home theater set](#home-theater-sets) does this differently

On the **Output protocols** page of its settings, each speaker has a row with its channel, its name and whether it is **Online** or **Offline**. Open a row to change the **Channel** of that speaker, which swaps it with the speaker that had that channel, or its **Output delay (ms)**. Increase the delay if the audio of that speaker plays too late.

To take the stereo pair apart, select **Take apart** in the ⋮ menu at the top right of its settings. The stereo pair disappears with its settings, and its speakers come back as players of their own, with default settings. A speaker that is offline comes back once it is connected again.

### With a Subwoofer

A Sendspin speaker can be the subwoofer of a stereo pair, or of a single speaker. The subwoofer plays the bass of both channels, and the other speakers leave that bass to it.

When you make the player, pick one of these under **Layout**:

- **Stereo pair with subwoofer**: a left and a right speaker and a subwoofer
- **Speaker with subwoofer**: one speaker and a subwoofer. The speaker plays the left and the right channel in stereo when it can, and otherwise both channels mixed into one

To add a subwoofer to a stereo pair you already have, select **Add subwoofer…** in the ⋮ menu at the top right of its settings and pick the speaker. The stereo pair keeps its settings. **Remove subwoofer** in the same menu makes the subwoofer a player of its own again, with default settings. A speaker with a subwoofer has no **Remove subwoofer**: take it apart instead.

On the **Output protocols** page, the row of a single speaker with a subwoofer shows **Left + right** when it plays in stereo and **Center** when it plays both channels mixed into one. A speaker that can play stereo has both as a choice under **Channel**.

A player with a subwoofer has these settings above its speakers:

- <b>The subwoofer has its own crossover.</b> Turn this on when the subwoofer filters out the higher frequencies itself. It then gets the full range
- <b>High-pass the main speakers at the crossover.</b> On by default. While the subwoofer plays, the other speakers leave the bass below the crossover to it. Turn this off to let them play the full range
- <b>Crossover frequency.</b> Where the subwoofer hands over to the other speakers, from 40 to 200 Hz. The default is 80 Hz
- <b>Subwoofer level (dB).</b> The level of the subwoofer next to the other speakers, from -12 to 0 dB

While the subwoofer is offline, the other speakers play the full range. A subwoofer does not play on its own: while none of the other speakers is connected, the player is unavailable.

### Home Theater Sets

The layouts from **3.0** to **7.1** add a center speaker, surround speakers or rear speakers to the front pair. Surround music plays on the speakers it was mixed for. Stereo music plays on the front speakers, unless you change **Stereo upmix**, see [Surround Sound](/settings/individual-player/#surround-sound).

To make a home theater set:

1. Open the settings of one of the speakers, then [Output protocols](/settings/individual-player/#output-protocols), and open the ⋮ menu of its Sendspin output
2. Select **Make multi-channel player…**
3. Pick the **Layout**
4. Pick a speaker for each channel. The surround speakers go beside your seat, the rear speakers behind it. The speaker you started from is on **Left**: to move it, pick it for another channel first and then pick another speaker for **Left**
5. Give the player a **Name** and select **Create**

<img src="/assets/screenshots/multi-channel/create-5.1.png" alt="Making a 5.1 player, with one speaker on both the center and the subwoofer channel" style="width: 400px;" loading="lazy" />

The player works as one, in the same way as a stereo pair: one volume, one set of [DSP](/dsp/) settings and one player in a group. A set with a subwoofer has the same crossover and level settings as [any player with a subwoofer](#with-a-subwoofer). Its subwoofer plays the subwoofer channel of surround music as well as the bass of the other speakers.

<img src="/assets/screenshots/multi-channel/settings-5.1.png" alt="The settings of a 5.1 player, with a row for each speaker" style="width: 700px;" loading="lazy" />

If the set has no speaker for a channel, the speakers nearest to it play that channel. Without a center speaker, for example, the front speakers play the center channel. The exception is the subwoofer channel of surround music, which is left out on a set without a subwoofer.

#### One Speaker on Several Channels

If a device can play several channels at once, you can use it for more than one channel. Pick the same device for each of them. A device that plays stereo can take two, which is useful for an amplifier with two speakers connected to it. Common choices are:

- **Surround left + right** or **Rear left + right**: one amplifier for a pair of speakers
- **Center + subwoofer**: one amplifier for the center speaker and the subwoofer

The first channel in that name plays on the left output of the device and the second on its right output. With **Center + subwoofer**, the center speaker is on the left output and the subwoofer on the right.

A device that plays more channels, such as an amplifier that takes a whole 5.1 signal, can take those six channels of a **7.1** player, with other speakers on the rear channels. It gets its channels in the order of the rows in the dialog, from top to bottom.

<img src="/assets/screenshots/multi-channel/create-7.1-one-speaker-on-six-channels.png" alt="Making a 7.1 player, with one speaker on six channels and two other speakers on the rear channels" style="width: 400px;" loading="lazy" />

- A set has two speakers or more, so one device can't take every channel of the layout. To play 5.1 or 7.1 on a single device, set its [Output channel mode](/settings/individual-player/#surround-sound) instead
- When a device is on a number of channels it can't play together, a message below the channels says which numbers it can play. You can't select **Create** until the number of channels is one the device can play
- A device that plays one channel at a time moves to the channel you pick it for

The row of the device on the **Output protocols** page shows the channels it plays, such as **Center + subwoofer**, or the name of the layout when it plays a whole one, such as **5.1**. **Channel** in that row swaps the device with another speaker of the set, when each of the two can play the channels of the other. To divide its channels over more devices, remove the device and add speakers in its place, see [Add or Remove Speakers](#add-or-remove-speakers). Where the menu does not offer that, take the set apart and make it again.

#### Add or Remove Speakers

The ⋮ menu at the top right of the player's settings shows what you can add to or remove from the layout it has now, such as **Add center speaker…**, **Add surround speakers…** or **Remove subwoofer**. This also turns a stereo pair into a home theater set.

- Surround speakers and rear speakers are added and removed as a pair
- The menu only offers changes that result in one of the layouts above. Rear speakers can only be added to a **5.1** player, and on a **7.1** player the rear speakers are removed first
- A device you add plays one channel, or both channels of a pair. To use a device for more channels than that, take the set apart and make it again
- A device on several channels leaves with all of them, for example **Remove Center + subwoofer**
- If the set can't work without a device, such as one that plays six channels of a **7.1** player, the menu has no option to remove it
- A removed speaker becomes a player of its own again, with default settings
- **Take apart** makes every speaker a player of its own again

<img src="/assets/screenshots/multi-channel/menu-5.1.png" alt="The menu of a 5.1 player, with the items to add and remove speakers" style="width: 700px;" loading="lazy" />

#### When a Speaker Is Missing

The row of each speaker on the **Output protocols** page shows its state:

- **Offline**: the other speakers keep playing their own channels. You won't hear the missing speaker's channels until it is back. If it plays the subwoofer channel, the other speakers play the full range in the meantime
- **Can't play**: the device can no longer play the number of channels it is sent, for example two channels on a device that now only accepts one. It stays silent until it can. If that does not change, swap its **Channel** with a speaker that can, or remove it from the set. Where neither is offered, take the set apart

## Older Devices

Sendspin is still evolving, and some players and clients still use an older development version of it. Future versions of Music Assistant will stop supporting these, so update them when an update is available:

- <b>Devices without encryption.</b> Play straight away without any setup, but cannot be paired and cannot use an audio input. Their security status shows that they are connected without encryption
- <b>Devices with an older pairing version.</b> Pair and play like current devices

## Known Issues / Notes

- Many Sendspin devices ask for 16 bit audio, so higher resolution material may be converted on the way out
- Artwork clears briefly when you pause, seek, or move on to the next track. With <b>Allow legacy clients</b> off, it does not clear when a track ends and the next one starts
- A Sendspin device plays for one server at a time. Playing to a device moves it to this server, even while another server is playing on it. A device that another server is using can still be set up here, but pairing only works while the other server is not playing on it
- Players must be on the same network as Music Assistant to connect directly. Listening from elsewhere works through the web player, and Home Assistant Link gives the most reliable connection through a firewall
- If using Sendspin on a Chromecast device, be aware that, due to the lack of reported metadata, the Home Assistant media player entity may show 'idle' with no track details even while audio is playing correctly; check the Music Assistant UI for the true playback state

## Supported Clients

Several client types can connect to Music Assistant via Sendspin:

| Client | Description |
|--------|-------------|
| **Web Browser** | The built-in Music Assistant web player uses Sendspin for local playback |
| **[Google Cast (Sendspin mode)](/player-support/google-cast/)** | Experimental Sendspin mode for Chromecast devices, off by default. See [Sendspin on Cast devices](/player-support/google-cast/#sendspin-on-cast-devices) |
| **<a href="https://esphome.github.io/home-assistant-voice-pe/" target="_blank" rel="noopener noreferrer">Home Assistant Voice PE</a>** | Built into recent Voice PE firmware. Update the device with the official installer, choosing a pre-release build if the current stable one does not show up as a player |
| **[Local Audio](/player-support/local-audio/)** | Plays to the soundcard, USB DAC or built-in output of the machine it runs on. Deploys as a Home Assistant App or with Docker Compose |
| **<a href="https://github.com/trudenboy/sendspin-bt-bridge" target="_blank" rel="noopener noreferrer">Sendspin Bluetooth Bridge</a>** | Bridges Bluetooth speakers as MA players, with multi-device support, multiroom sync and a web dashboard. Deploys as a Home Assistant App, Docker, or LXC |
| **<a href="https://www.sendspin-audio.com/code/" target="_blank" rel="noopener noreferrer"> Various Sendspin Clients</a>** | Clients are becoming available for various platforms |

## The Web Player

The player built into the Music Assistant web interface is itself a Sendspin player. It plays wherever the web interface works, at home or through [Remote Access](/settings/remote-access/).

The web player starts switched off, and you switch it on in each browser you want to listen in. Until you have chosen, the [player list](/ui/#player-list) shows a **Play on this device** card. **Enable** switches the web player on and selects it, and it is then listed as **This device**. **No thanks** keeps it off. Your choice is kept in that browser, and you can change it with **Enable built-in (Sendspin) Web Player** in [**Settings → Profile → This device**](/settings/profile/#web-player).

Like any other Sendspin player, the web player has a **Static playback delay (ms)** setting on its [Output protocols](/settings/individual-player/#output-protocols) page. It starts at 0 and may need adjusting if the web player is heard out of step with your other speakers.

The audio format the web player uses depends on the browser:

- **Chrome, Edge and other Chromium based browsers, including on Android**: Opus when the web interface is opened over HTTPS, which includes Remote Access. Lossless FLAC when it is opened over plain HTTP, for example at `http://192.168.1.100:8095`
- **Firefox, except on iPhone and iPad**: lossless FLAC
- **Safari, and every browser on iPhone and iPad**: Opus

A Chromium based browser can play lossless FLAC over HTTPS too: set the web player's **Playback quality** to **Lossless, compressed**.

## Connecting Other Sendspin Players

Sendspin players on your network are found automatically, so there is usually no address to enter anywhere.

If a player does ask you for a server address, Music Assistant listens at `ws://192.168.1.100:8927/sendspin` — replace the IP address with that of your Music Assistant server. In the rare case that port 8927 is already in use, for example by a second Music Assistant server on the same machine, Sendspin uses the next free port starting at 8929, and the Music Assistant log shows which one. Building a client of your own? The <a href="https://contributors.music-assistant.io/api/#if-you-build-a-player" target="_blank" rel="noopener noreferrer">contributors site</a> shows where to start.

> [!NOTE]
> The same `/sendspin` path exists on the main web interface port (8095), but that one is reserved for the built-in web player and will reject other clients.
