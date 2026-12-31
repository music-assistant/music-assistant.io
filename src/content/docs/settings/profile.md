---
title: "Profile"
---

# Profile <img src="/assets/icons/profile-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

This page relates to the currently logged in user, and every user has it. At the top are your avatar, your name and your role. **Edit profile** changes your **Username**, **Display name** and **Avatar URL**, and **Sign out** signs you out. Both are hidden when Music Assistant is opened from the Home Assistant sidebar, as Home Assistant signs you in there.

## Theme and language

Both are saved to your user straight away.

- <b>Theme.</b> Allow selection of a light or dark theme. Options are `Automatic [default]`, `Light`, and `Dark`
- <b>Language.</b> Allow selection of the language used by the user interface. Options are `Auto (follow system configuration) [default]`, or a wide variety of languages. Translations are <a href="https://contributors.music-assistant.io/without-code/translate/" target="_blank" rel="noopener noreferrer">contributed by the community</a>. Note that the AUTO setting takes the language from the Browser's settings. Changing it reloads the app

## Interface

Preferences that follow your user on every device.

### Preferences

- <b>Expert mode.</b> Shows every option and technical detail. With it off, the [play menu](/ui/#play-button-) offers **Play Now**, **Play Next** and **Add to the queue**, and the [source details](/ui/#source-details) of an item show each source without its technical line. With it on, the play menu has every way to play, and the source details also show the audio format, the item's link at the source and a button to play a sample. Until you change them yourself, **Show advanced settings** on the settings pages, the waveform progress bar and the [MilkDrop visualizer](/plugins/milkdrop-visualizer/) are on in Expert mode and off without it. An administrator starts in Expert mode, unless Music Assistant was set up with **Connect my music apps to my speakers**; everyone else starts with it off. The [welcome](/first-run/#the-first-time-a-user-signs-in) asks the same as **Standard** or **Expert**
- <b>Customize menu.</b> This button enables the edit mode for the menu
- <b>Prefer waveform progress bar</b> Show a waveform-style progress bar in the now playing view when audio analysis data is available for the playing track. The data comes from the [Sonic Analysis](/audio-analysis/sonic-analysis/) provider, so the bar only appears on tracks it has analysed. On in Expert mode, off otherwise, until you change it
- <b>Show A to Z index</b> Show the letters of the alphabet vertically on the right hand side of the artists, albums and tracks views which are used to quickly jump to that starting letter of the items in the list. The index is removed if a search query is entered

### Audiobooks

- <b>Show chapter progress.</b> Shows the elapsed and remaining time of the current chapter of an audiobook or podcast episode, instead of the whole item. On by default

### Volume control

- <b>Volume slider behavior</b> Absolute (default) results in tapping or dragging the bar sets the volume to that position. Relative adjusts up or down from the current volume at half speed
- <b>Volume haptic feedback.</b> On mobile devices with vibration, enables feedback during volume changes. On by default

## Tap & play

What clicking an item does, with one setting each for artists, albums, playlists, genres, tracks, radio stations and podcast episodes. `Open it` opens the item, `Play it` starts playing it straight away. Tracks, radio stations and podcast episodes start out playing, everything else opening. Your choices follow your user on every device. How a track from an album or a playlist plays is set on [Play & queue](/settings/play-and-queue/#album-and-playlist-tracks). Guests don't see this page, as they can't play.

## This device

Settings that only apply on this device. They are kept in the browser, so another browser or device has its own.

### Display

- <b>Browser media controls.</b> Allow control of playback using the browser's and the operating system's media controls, such as keyboard media keys and lock-screen controls. `Any actively selected player` controls the player selected in Music Assistant, including speakers elsewhere in your home. `Built-in web player only [default]` controls only what the built-in web player plays on this device. `Disabled` leaves these controls alone. Device events such as a phone call, sleep, or closing a laptop lid may pause the controlled player. Not shown in the [desktop companion app](/companion-app/)
- <b>Force mobile layout.</b> The mobile layout has the menu at the bottom and has icons for HOME, and SEARCH and the remainder of the items are accessed via a single library icon
- <b>Mobile sidebar side.</b> Which side the navigation menu opens from. Default is left
- <b>Use the full screen in Home Assistant.</b> Hides the Home Assistant header and sidebar so Music Assistant gets the whole screen. The Home Assistant button in the menu brings them back. On by default. Only shown when Music Assistant is opened from the Home Assistant sidebar

### Web Player

- <b>Enable built-in (Sendspin) Web Player.</b> Allows playback to THIS DEVICE using [Sendspin](/player-support/sendspin/), MA's built-in web player. Off by default, and **Enable** on the **Play on this device** card in the [player list](/ui/#player-list) switches it on too. Not shown in the desktop companion app

## Security

### Change password

**Update password** sets a new password for your user, and asks for your current one. When you use Music Assistant from the Home Assistant sidebar, you need this password to sign in anywhere else.

If your user has no password, because you sign in another way, this card is called **Set a password**. Set one to sign in with your username and password as well.

### Passkeys

Sign in with your fingerprint, face or screen lock instead of your password. See [Passkeys](/integration/sign-in/#passkeys) for the addresses they work on and how to sign in with one. Each passkey shows its address, when you added it and when it was last used. Guests do not have this card.

- <b>Add.</b> Select **Add a passkey**, and your browser creates one on your device or in your password manager. It works on the address you are on. You cannot add one at a local address, in the desktop app or in the Home Assistant sidebar. The card then names the address to open instead, or says that Remote Access or an External URL has to be set up first
- <b>Rename.</b> The pencil changes the name, for example to that of the device it is on
- <b>Remove.</b> The bin icon removes the passkey, after a confirmation. You can no longer sign in with it, but devices that are signed in stay signed in. Delete it on your device or in your password manager as well, as it stays there

After you sign in with your username and password, Music Assistant may offer to add a passkey. It does this once on each device, and only if passkeys can be used at the address you are on and you do not have one for it yet. **Add a passkey** does the same as the button on this card. If you choose **Not now**, you are not asked again on that device, but you can still add a passkey here later.

In a browser where you added a passkey or signed in with one, the login page [asks for it by itself](/integration/sign-in/#signing-in-with-a-passkey) from then on.

A passkey marked **Can't be used: Music Assistant is not reachable at this address right now.** is for an External URL that has changed, or for Remote Access while that is off.

You cannot remove your only way to sign in, whether it is a passkey or a linked sign-in. Set a password, add another passkey or link another sign-in first. While [passwords are turned off](/integration/sign-in/#turning-off-passwords) on the server, setting a password is only enough for administrators.

### Linked sign-ins

The accounts you can sign in with instead of your password, such as one at an [identity provider](/integration/sign-in/) or your Home Assistant account.

![A linked sign-in, with a button to link another one](/assets/screenshots/sign-in/linked-sign-ins.png)

- <b>Link.</b> Every sign-in method has its own button, such as **Link Google**. It takes you to the identity provider to sign in, and back here. An account can only be linked to one user. The buttons are missing when Music Assistant is opened from the Home Assistant sidebar, and over [Remote Access](/settings/remote-access/#signing-in) for a sign-in method that is not offered there. Open Music Assistant at its own address to link such an account
- <b>Unlink.</b> The button behind an account removes the link, after a confirmation. Devices that are signed in stay signed in. You cannot unlink your [only way to sign in](#passkeys)

### Sign in a device

A TV or another device without a keyboard, such as the [Apple TV app](/dashboards/#apple-tv), can show a QR code and a short code to sign in with. You approve that here, and the device is signed in as you without typing your password on it. Guests do not have this card.

- <b>With the QR code.</b> Scan it with your phone. Music Assistant opens and asks whether to sign in the device. When you are not signed in on your phone yet, you sign in first
- <b>With the code.</b> Select **Enter a code**, and type the code that the device shows

![The question whether to sign in a device, with its name and code](/assets/screenshots/sign-in/sign-in-device.png)

Music Assistant shows the name of the device, its code and the user it will be signed in as. Check that the device in front of you shows the same code, then choose **Allow**. If you did not start this yourself, or someone sent you the code, choose **Deny**, as allowing it signs that device in as you. A code can only be used once, and stops working after 10 minutes.

The QR code opens Music Assistant at the [address your server shares](/settings/core/#music-assistant-url). This is the External URL or Remote Access if you have set one up. Otherwise it is the local address, so your phone has to be on your home network.

A device that is signed in this way is listed with its name under [Active Sessions](#active-sessions). The Apple TV app also gets a token of its own under [Long-lived access tokens](#long-lived-access-tokens). Remove both to sign the device out.

### Active Sessions

A list of active sessions that have been logged in with this user are shown and can be logged out by using the bin icon

### Long-lived access tokens

Tokens can be created here with **Create new token**, which can be used with the [API](/api/), with external applications, or to allow frontend access from [devices that have not been logged in](/faq/how-to/#access-the-ma-views-directly-via-url).
