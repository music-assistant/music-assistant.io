---
title: "Remote Access"
---

# Remote Access Settings <img src="/assets/icons/remote-access-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Remote Access allows you to securely connect to your Music Assistant server from anywhere in the world. It is also what lets the [built-in web player](/player-support/sendspin/#the-web-player) reach your server from outside your own network. You find it under **Settings → System → Network → Remote Access**.

## Configuration

- Toggle the Remote Access Status to on. Setup is automatic and further instructions are shown in the MA UI
- If you have a Home Assistant Link subscription from <a href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Nabu Casa</a>, ensure the option `WebRTC Connections` (in the Home Assistant Link settings) is ON

To connect from elsewhere, go to <a href="https://app.music-assistant.io" target="_blank" rel="noopener noreferrer">app.music-assistant.io</a> and enter **Your Remote Access ID** shown on this page, or scan the QR code shown below it.

For most users this is all that is needed.

## Signing in

Over Remote Access you sign in with your username and password. The login page can also have the button of another way to sign in:

- <b>A passkey.</b> Open <a href="https://app.music-assistant.io" target="_blank" rel="noopener noreferrer">app.music-assistant.io</a> in your browser and add one in your [profile](/settings/profile/#passkeys) first. A passkey for your External URL does not work here, and each Music Assistant server needs its own. See [Passkeys](/integration/sign-in/#passkeys)
- <b>Home Assistant.</b> Your Home Assistant has to be reachable from the internet, through Home Assistant Link or an external URL of its own
- <b>An identity provider.</b> A [sign-in method](/integration/sign-in/) whose issuer URL is an address on the internet, such as `https://auth.example.com`, and not one on your home network. Register the redirect URI `https://app.music-assistant.io/auth/callback/` at the identity provider. The setup lists it with the others, and so does **Reconfigure**

The first time you sign in to your server on a device, the app shows **New server on this device** with the name and the Remote ID of the server. Check that the Remote ID matches the one on the **Remote Access** page in your Music Assistant settings, and choose **Continue to sign in**. Once you have signed in, the device remembers your server and does not ask again.

In your [profile](/settings/profile/#linked-sign-ins) you link an account at such an identity provider over Remote Access as well.

## Setting up music services

You can set up music services over Remote Access. When a service asks you to sign in, such as Google Drive or LastFM, you end up on a page that says **Finish the sign-in**. Select **Continue to Music Assistant** if you just started this sign-in yourself, and go on with the setup in Music Assistant. The same happens when you open Music Assistant from the Home Assistant sidebar at an internet address while Remote Access is on.

Some setups need you to be at home:

- <b>Spotify.</b> Pairing Spotify Soloist needs the Spotify app on a device on your home network
- <b>Apple Music and Alexa.</b> Their sign-in page is on your own server. With an [External URL](/settings/core/#music-assistant-url) you can also set them up from elsewhere, opened at that address

## Links shared with guests

Links that Music Assistant hands out to guests, such as the QR codes in party and quiz invitations, need an address that works from outside your home. The **Music Assistant URL** card on [**Settings → System → Network**](/settings/core/#music-assistant-url) decides which one is used.

- <b>Internet.</b> With remote access on, administrators see a **Use remote access** switch. When it is on, guests' links open through remote access, and the card shows the link with a button to copy it. Switch it off to enter an **External URL** instead, for example the address of your own reverse proxy. A set external URL always takes priority over remote access. When remote access is off, the card offers **Set up remote access**, which opens this page
- <b>Local network.</b> **Automatic** is on by default and shows the address Music Assistant detected for devices in your home, with a button to copy it. Switch it off to enter an **Internal URL** yourself. See [Music Assistant URL](/settings/core/#music-assistant-url) for when that is needed

## Technical Details

Remote access usually works without a Home Assistant Link subscription. The exception is complex network environments, for example double NAT, mobile carriers, or corporate networks blocking standard <a href="https://medium.com/@jamesbordane57/what-is-a-stun-server-df3563dbf14a" target="_blank" rel="noopener noreferrer">STUN servers</a>. This is where TURN servers (which Home Assistant Link provides) are useful as they relay the traffic.

Further information is shown in the MA UI. For the network terms used elsewhere in this documentation, see [Networking Basics](/faq/networking/).
