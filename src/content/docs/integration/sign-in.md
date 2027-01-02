---
title: "Sign-in Methods"
description: Sign in to Music Assistant with a passkey, or with an account at an identity provider, such as Authelia, Keycloak or Google
---

# Sign-in Methods

You sign in to Music Assistant with a username and password, or with a [passkey](#passkeys). You can also add a sign-in method, which puts a button on the login page that signs you in with an account you already have at an identity provider, such as Authelia, Keycloak or Google. Any identity provider that supports OpenID Connect can be used.

Administrators find the page under **Settings → System → Sign-in methods**.

![The Sign-in methods page with one identity provider](/assets/screenshots/sign-in/page.png)

Signing in with Home Assistant is not set up here. It comes with the connection to Home Assistant, see [Signing in with Home Assistant](#signing-in-with-home-assistant).

## What you need

- An account with the identity provider that lets you register an application there, often called a client
- An issuer URL that starts with `https://`. This is the address that identifies your identity provider, and you can find it in the provider's settings or documentation
- The addresses people use to open Music Assistant, set correctly in [Music Assistant URL](/settings/core/#music-assistant-url). The identity provider sends the browser back to one of them. See [Which address is used](#which-address-is-used)

## Adding an identity provider

Select **Add a sign-in method**, then **OpenID Connect**. The setup takes you through these steps:

1. <b>Choose your identity provider.</b> Pick yours from the list, or **Other OpenID Connect provider** when it is not there. What each choice fills in is described [below](#identity-providers)
2. <b>Find your identity provider.</b> Enter the **Issuer URL**. Music Assistant reads the rest of the settings from that address. **Verify SSL** is an advanced setting, on by default. Only turn it off when your identity provider uses a certificate that Music Assistant does not trust, as anyone who can intercept the connection can then sign in as somebody else
3. <b>Connect Music Assistant.</b> This step lists one or more redirect URIs. Register Music Assistant as an application at your identity provider with all of them, exactly as shown. Then enter the **Client ID** and **Client secret** it gives you. Leave the secret empty when the application is registered as a public client, which has none
4. <b>Who can sign in.</b> Choose whether people without a Music Assistant user get one. See [Who can sign in](#who-can-sign-in)
5. <b>Test the sign-in.</b> Ticked by default. Select **Finish**, then **Open**, and sign in at your identity provider. Nothing is saved until you have done this. To finish without a test, untick it

<img src="/assets/screenshots/sign-in/redirect-uris.png" alt="The setup step with the redirect URIs to register" style="width: 450px;" loading="lazy" />

After a test that worked, **The sign-in works** shows what Music Assistant received about you. Tick **Link this sign-in to my account** to sign in as your current user with this account from now on, and select **Finish**. As an administrator you need this link to use the new button yourself.

<img src="/assets/screenshots/sign-in/test-result.png" alt="The result of a test, with the option to link the sign-in" style="width: 450px;" loading="lazy" />

The login page now has a **Sign in with** button for the identity provider. To change the name on the button, open the sign-in method and select the pencil next to its name.

<img src="/assets/screenshots/sign-in/login.png" alt="The login page with a button for an identity provider" style="width: 350px;" loading="lazy" />

Once the button works for everyone, you can [turn off passwords](#turning-off-passwords) or let the login page [open the identity provider by itself](#opening-a-sign-in-method-automatically).

## Identity providers

For every identity provider, the setup asks for the issuer URL, client ID and client secret, and shows the redirect URIs to register. Register the application with the help of the identity provider's own documentation.

Music Assistant asks for the scopes `openid`, `profile` and `email`, unless noted otherwise. The scopes decide what the identity provider tells about a user, and can be changed under **Scopes** in the [options](#options).

### authentik

The setup shows the form of the issuer URL, `https://authentik.example.com/application/o/music-assistant/`. Use your own address and the name of your application.

See the <a href="https://docs.goauthentik.io/add-secure-apps/providers/oauth2/" target="_blank" rel="noopener noreferrer">authentik documentation</a>.

### Authelia

The issuer URL looks like `https://auth.example.com`. Music Assistant also asks for the `groups` scope, so allow it for the client when you want to [give roles by group](#roles-by-group).

See the <a href="https://www.authelia.com/configuration/identity-providers/openid-connect/clients/" target="_blank" rel="noopener noreferrer">Authelia documentation</a>.

### Keycloak

The issuer URL holds the name of your realm, as in `https://keycloak.example.com/realms/example`.

Keycloak refuses a sign-in that asks for a scope it does not know. Only add one under **Scopes** after it exists in Keycloak.

See the <a href="https://www.keycloak.org/docs/latest/server_admin/" target="_blank" rel="noopener noreferrer">Keycloak documentation</a>.

### Pocket ID

The issuer URL is the address of your Pocket ID, such as `https://id.example.com`. Music Assistant also asks for the `groups` scope.

See the <a href="https://pocket-id.org/docs/introduction" target="_blank" rel="noopener noreferrer">Pocket ID documentation</a>.

### Google

The issuer URL is filled in for you.

Google only sends people back to an address that starts with `https://` on a public domain. Set such an [External URL](/settings/core/#music-assistant-url) before you start, as the setup does not continue without it. Everyone who signs in with Google returns to the External URL, also at home, so it has to work from there too. Only a sign-in over [Remote Access](/settings/remote-access/#signing-in) returns to the remote app.

Leave **Create users** off, unless anyone with a Google account may have a user on your server.

See the <a href="https://developers.google.com/identity/openid-connect/openid-connect" target="_blank" rel="noopener noreferrer">Google documentation</a>.

### Other OpenID Connect provider

Use this for any other identity provider. It has to support the authorization code flow and PKCE with S256, and sign with an RSA or elliptic curve key, such as RS256 or ES256. The setup tells you when one of these is missing.

## Who can sign in

When someone signs in with an identity provider, Music Assistant looks for the user in this order:

1. The user this account is linked to
2. The user with the same email address, when an administrator entered that address in [user management](/settings/user-management/#email-address) and the identity provider says it is verified. The account is linked to that user from then on
3. With **Create users** on, a new user, which the account is then linked to

Anyone else is told that no Music Assistant account belongs to the sign-in. A username never counts as a match: someone with the same username at the identity provider does not get in as your user.

Users with a password can link their account themselves, in their [profile](/settings/profile/#linked-sign-ins).

Administrators are never found by their email address. An administrator links their account first, with the test in the setup or in their profile.

**Create users** starts out off. With it on, everyone who can sign in at the identity provider gets a user on your server, so only use it with an identity provider where you decide who has an account.

### Roles by group

New users get the role chosen in **Role of new users**, which starts out as **User**. With **Roles by group** the role depends on the groups someone is in at the identity provider. Add an entry of the form `group=role` for each group, for example `admins=Administrator`. If someone is in more than one of the groups, the first matching entry is used. The Guest and Service roles cannot be given.

The role is given when the user is created. When the groups change later, the role stays as it is, and you change it in [user management](/settings/user-management/#editing-users).

If a role does not come through, check `groups` in the result of the test. When it is empty, the identity provider does not send the groups. It may need an extra scope, or use another name for them, which you enter under **Groups claim** in the options.

## Which address is used

Signing in takes the browser to the identity provider and back to Music Assistant. It comes back to one of these addresses, followed by `/auth/callback`:

- The **External URL**, when that is the address you started from
- The **Internal URL**, from any other address
- `https://app.music-assistant.io`, when you sign in over [Remote Access](/settings/remote-access/#signing-in)

The External URL and Internal URL are set under [**Settings → System → Network**](/settings/core/#music-assistant-url). Set an **External URL** when people sign in through your own domain, for example behind a reverse proxy, or when you use Google. Without one, a sign-in always returns to the Internal URL, which usually only works at home.

When you change one of these addresses, register the new redirect URI at the identity provider as well. **Reconfigure** on the sign-in method shows the current list.

## Signing in with Home Assistant

The **Home Assistant** sign-in method appears on this page once Music Assistant is connected to Home Assistant, on [**Settings → System → Home Assistant**](/settings/core/#home-assistant). The login page then has a **Sign in with Home Assistant** button.

**Create users** is on by default. Anyone who signs in with Home Assistant and does not have a Music Assistant user gets a new one. When it is off, people can only sign in with Home Assistant if their Home Assistant account is linked to a user, or has the same username as one. Unlike with an identity provider, a matching username is enough here. The **Sign in with Home Assistant** switch on the Home Assistant settings page changes the same option.

Someone who opens Music Assistant from the Home Assistant sidebar gets a user either way.

## Passkeys

With a passkey you sign in with your fingerprint, face or screen lock instead of a password. It is kept by your device, or by a password manager such as iCloud Keychain, Google Password Manager or 1Password. Every user except a guest can add passkeys in their [profile](/settings/profile/#passkeys).

### Where a passkey works

A passkey only works on the address it was added on. Music Assistant has two addresses for them:

- The [**External URL**](/settings/core/#music-assistant-url), when it starts with `https://` and has a domain name instead of an IP address
- `https://app.music-assistant.io`, while [Remote Access](/settings/remote-access/) is on

If you use both addresses, add a passkey on each of them. You cannot add one on a local address that starts with `http://`, such as `http://192.168.1.1:8095`.

Administrators find the addresses of their server under **Passkeys** in the [**Music Assistant account**](#how-everyone-signs-in) row. When there are none, it has links to set up Remote Access or an External URL.

When you turn off Remote Access or change the domain name of the External URL, the passkeys for that address stop working. They work again when you set it back.

### Signing in with a passkey

The login page has the button **Sign in with a passkey** once someone on your server has a passkey that can be used from there.

- <b>On the address of the passkey.</b> Your browser asks for the passkey right away. You do not enter a username
- <b>At the username field.</b> If you are at the address the passkey was made for, you do not need the button. Select the **Username** field, and choose your passkey from the list your browser or password manager shows
- <b>Automatically.</b> If you have added a passkey in this browser, or signed in with one before, the login page asks for your passkey as soon as it opens. Close the prompt to sign in another way. This happens only once in each browser tab, and not after you sign out. If a sign-in method is set to [open automatically](#opening-a-sign-in-method-automatically), that opens instead
- <b>On another address or in an app.</b> The button opens a page of your server on the External URL, for example when you are at a local address. Your browser asks for the passkey there, and you return to where you started, signed in. The desktop app and the mobile app open this page in your browser. The External URL has to work on the device you use, even when you are at home

Over Remote Access, see [Signing in](/settings/remote-access/#signing-in).

## How everyone signs in

Two parts of the page set how signing in works for everyone on your server:

- <b>Music Assistant account.</b> The first row in the list of sign-in methods. It has the switch to [turn off passwords](#turning-off-passwords), and shows [where passkeys work](#where-a-passkey-works)
- <b>Login page.</b> The card above the list, with the sign-in method that [opens automatically](#opening-a-sign-in-method-automatically). It only shows when there is a sign-in method that can open by itself. You cannot choose a passkey here, because the login page already [asks for it automatically](#signing-in-with-a-passkey) in a browser that has used one before

![The Login page card with a sign-in method that opens automatically, and the Music Assistant account row with passwords turned off](/assets/screenshots/sign-in/policy.png)

### Turning off passwords

**Allow signing in with a username and password** starts out on. Turn it off to have people sign in with a passkey or a sign-in method only. The login page then shows the buttons for these, without the fields for a username and password.

- <b>An administrator needs another way to sign in first.</b> The switch can be used once an administrator has added a [passkey](/settings/profile/#passkeys), or has linked a sign-in method to their account, with the test in the setup or in their [profile](/settings/profile/#linked-sign-ins). It has to work at the moment you turn passwords off
- <b>Users who only have a password can no longer sign in.</b> Before you turn passwords off, ask them to add a passkey or link a sign-in method in their profile. You can also enter their [email address](/settings/user-management/#email-address), so that the account they sign in with is linked to their user
- <b>Administrators can always use their password.</b> They do so on [the login page with a password](#the-login-page-with-a-password)
- <b>Some apps only support a username and password.</b> Only administrators can sign in to these, which include older versions of the mobile app. The Apple TV app can [sign in with a code](/settings/profile/#sign-in-a-device) instead

Passwords stay off if a sign-in method cannot be reached for a while. Until it is back, users who have no other way to sign in cannot sign in, but administrators can still use their password.

Passwords work for everyone again when no administrator has a working passkey or a linked sign-in method left, for example because that sign-in method was disabled or removed. They are turned off again once an administrator has one. The **Music Assistant account** row tells you when this is the case.

### Opening a sign-in method automatically

Choose a sign-in method under **Open a sign-in method automatically** to have the login page go straight to it. People see **Taking you to** with its name for a moment, and then the page of the identity provider. **Use another way to sign in** stops this and shows the login page.

This happens only once in each browser tab. The login page does not open the sign-in method again after you sign out or after a sign-in that did not work. It also does not open for guests who join a party or quiz. Over Remote Access, it does not open on a device that has not signed in to your server before, or when the sign-in method is [not offered there](/settings/remote-access/#signing-in).

**None** turns it off. If the sign-in method you chose cannot be used at the moment, it shows as **Not available right now**, and the login page does not open it until it can be used again.

### The login page with a password

Add `?local=1` to the address of Music Assistant, as in `http://192.168.1.1:8095/?local=1`, for a login page that always has the fields for a username and password and opens nothing automatically. The **Login page** card shows this address under **Open a sign-in method automatically**, with a button to copy it. Opened from the Home Assistant sidebar, it shows the Internal URL of your server, as there is no login page inside Home Assistant. Over Remote Access it is the address of the remote app with your Remote ID in it.

Keep this address at hand as an administrator. It is how you sign in with your password while passwords are turned off, also when the identity provider cannot be reached.

## Managing a sign-in method

Select a sign-in method to open it. **Reconfigure** goes through the issuer URL, the client and the test again. Leave **Client secret** empty to keep the one that is stored.

The ⋮ menu has **Disable** and **Remove**. After either one nobody can sign in with it, so make sure everyone has a password or another way to sign in. Your users themselves stay.

### Options

- <b>Create users</b>, <b>Role of new users</b> and <b>Roles by group.</b> The same as in the setup, see [Who can sign in](#who-can-sign-in)
- <b>Scopes.</b> What Music Assistant asks the identity provider for, separated by spaces
- <b>Username claim</b>, <b>Display name claim</b> and <b>Groups claim.</b> The names under which the identity provider sends these. Advanced settings, starting out as `preferred_username`, `name` and `groups`

## Known Issues / Notes

- <b>The button is missing from the login page.</b> Music Assistant cannot reach or use the identity provider at the moment. The button comes back once it can. The log has the reason
- <b>The "Sign in with a passkey" button is missing from the login page.</b> Nobody on the server has a passkey that can be used from the address you are on. See [Where a passkey works](#where-a-passkey-works)
- <b>"This passkey does not belong to an account on this server, or it could not be verified. Choose another one, or sign in another way."</b> The passkey was removed from your profile, or it belongs to another Music Assistant server. The name of a passkey on your device holds your username and the name of the server. The log has the exact reason
- <b>"Your passkey only works at this address:"</b> The passkey page was opened on another address than the External URL. Select the button below the message to open the right one
- <b>The identity provider refuses the redirect URI.</b> Compare what is registered there with the list that **Reconfigure** shows
- <b>"No Music Assistant account belongs to this sign-in."</b> The account is not linked to a user, and no user has its email address. The test shows whether the identity provider sends `email_verified` as `true`. See [Who can sign in](#who-can-sign-in)
- <b>"The identity provider did not accept the sign-in of Music Assistant."</b> Check the client ID and client secret with **Reconfigure**
- <b>"The answer of the identity provider could not be verified."</b> Check that the clocks of the Music Assistant server and the identity provider are right. The log has the exact reason
- <b>"The Music Assistant account with your email address already belongs to another account at this sign-in service."</b> The user is linked to a different account there. Sign in with that one, or let an administrator unlink it in [user management](/settings/user-management/#linked-sign-ins)
- <b>"Signing in with a password is disabled. Use another way to sign in."</b> Passwords are [turned off](#turning-off-passwords) on this server. Use one of the buttons on the login page. When your sign-in method cannot be reached at the moment, wait until its button is back. When your account is not linked yet, an administrator can enter your [email address](/settings/user-management/#email-address)
- <b>The login page has no fields for a username and password, or goes straight to the identity provider.</b> Open [the login page with a password](#the-login-page-with-a-password)
- When Music Assistant is opened from the Home Assistant sidebar, Home Assistant signs you in and there is no login page
