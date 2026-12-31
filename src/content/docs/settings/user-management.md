---
title: "User Management"
---

# User Management <img src="/assets/icons/user-management-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

This page allows management of users, their roles and permissions.

## Managing Users

On the right side of each username is a ⋮ menu which has four menu items

- <b>Edit User.</b> See the section below
- <b>Manage access tokens.</b> Allows management of login sessions and long lived tokens the same as is shown on an individuals [profile settings](/settings/profile/#security)
- <b>Disable User.</b> Prevents user access. Settings are preserved
- <b>Delete User.</b> Completely removes a user and all of their settings. Music sources they owned lose their owner, and a source only they could use is then off limits to everyone until an administrator changes its access. Their Music Assistant playlists become visible to everyone

## Account access

Below the users, on the **Users** tab:

- <b>Allow user self-registration.</b> Allows users to create accounts by logging in with Home Assistant. On by default. Only appears when Music Assistant is connected to Home Assistant under [**Settings → System → Home Assistant**](/settings/core/#home-assistant), since the login goes through your HA instance

## Editing Users

![Preview image](/assets/screenshots/edit-user.png)

The dialog shown above appears when clicking on a username or via the ⋮ menu.

Each user can be restricted to a specific set of players. Restricted users automatically gain access to any new browser window, desktop app, or mobile companion app player(s) linked to their profile. Which music sources a user can use is not set here. Each music source has an owner and a sharing setting instead, described below.

What a user sees the first time they sign in is covered under [First Run](/first-run/#the-first-time-a-user-signs-in).

## How users sign in

Each user shows how they sign in: **Password**, **Passkey** and the name of each linked [sign-in method](/integration/sign-in/). **Passkey** only shows while the user has one that [works on your server](/integration/sign-in/#where-a-passkey-works). Users manage their passkeys themselves, in their [profile](/settings/profile/#passkeys). **No active sign-in** means that the user has an email address, but nothing to sign in with at the moment, for example because they have not signed in for the first time.

![The users with how each of them signs in](/assets/screenshots/sign-in/users.png)

### Users without a password

With an identity provider set up under [Sign-in methods](/integration/sign-in/), **Create user** asks **How will they sign in?**

- <b>With a password.</b> You enter a password for them. They can link a sign-in later in their [profile](/settings/profile/#linked-sign-ins)
- <b>Through a sign-in method.</b> You enter the email address they have at the identity provider instead. The first time they sign in there, their account is linked to this user. They can set a password in their profile afterwards

Administrators and guests can only be created with a password.

<img src="/assets/screenshots/sign-in/create-user.png" alt="Creating a user who signs in through a sign-in method" style="width: 400px;" loading="lazy" />

### Email address

The **Email** field of a user is there to recognize them when they sign in with an identity provider. It only counts when the identity provider says the address is verified, and it does not work for administrators and guests. Two users cannot have the same address. Only administrators can enter or change it.

### Linked sign-ins

At the bottom of **Edit user** are the accounts the user signs in with, each with a button to unlink it. The user stays signed in on their devices. Use **Manage access tokens** to end those sessions, or **Disable user** to block the user.

If the user still has the same email address as the unlinked account, that account is linked again the next time they sign in with it. To prevent that, clear or change the **Email** field as well.

An administrator can unlink the last sign-in of a user who has no password and no passkey. That user can then no longer sign in, until you enter a **New password** for them or they are recognized by their email address.

<img src="/assets/screenshots/sign-in/edit-user.png" alt="Editing a user with an email address and a linked sign-in" style="width: 400px;" loading="lazy" />

## Roles

Every user has a role, and the role controls what they can do. A new user gets the User role unless you pick another. The **Roles** tab lists the built-in roles and, under **Custom roles**, any role you make yourself. The built-in roles are:

- <b>Administrator.</b> Has access to everything, including users, roles, every music source, the whole library, the server settings and system maintenance
- <b>User.</b> Can browse and play, add and remove items in the library and favorites, and add music sources of their own. A user can also show dashboards, host a music quiz, and see the music source and server settings and the background tasks
- <b>Guest.</b> Can browse the library and see what is playing, but cannot play music, control the players or change the queue. It is meant for temporary sessions: the guests of the [Party](/plugins/party/) and [Music Quiz](/plugins/music-quiz/) plugins, who can still do what their guest page offers, and [dashboards](/dashboards/) on a TV. For someone in your household, pick User or a [role of your own](#roles-of-your-own)
- <b>Service.</b> The role of the [Home Assistant account](#the-home-assistant-account), which no other user is given

Select a built-in role to see what it allows. Built-in roles cannot be changed.

### Roles of your own

Select **Create role** to make one. Give it a name, start from **Guest** or **User**, and switch the permissions on or off:

- <b>Library.</b> Add and remove items in the library and favorites
- <b>Players.</b> Change player settings and create player groups
- <b>Music sources.</b> See the settings of the music sources, and add and manage their own music sources
- <b>Users.</b> See the other users, and show dashboards and host a music quiz
- <b>Server.</b> See the server settings, and see the background tasks and their logs

Browsing the library, playing music, controlling the players and the queue, seeing the music sources and seeing the player settings are always allowed in a role of your own, also when it starts from Guest, and are listed under **Always allowed**. Managing users, the whole library, every music source, the server settings and system maintenance stay with administrators, so you cannot hand those to a role of your own.

Some permissions need another one. Switching on **Add and manage their own music sources** also switches on **See the settings of the music sources** and holds it there.

A role that still has users cannot be deleted. Give those users another role first.

When you change someone's role, or change what a role allows, the app of everyone affected reconnects and starts again with their new permissions. They stay signed in.

## The Home Assistant account

The Home Assistant integration signs in with an account of its own, shown with a **System** badge and the **Service** role. Its username, role and password are fixed, and it cannot be disabled or deleted. Its display name, avatar, player restriction and access tokens work like any other user's.

The Service role can do what the User role can, and it can also see the other users, change player settings and act on behalf of other users. It cannot own a music source, although a music source can be shared with it.

## Personal and shared music sources

Every music source is either shared or personal.

- <b>Shared (no owner).</b> Administrators manage the source. Every user who can use it can also change what is on it, as far as their role allows.
- <b>Personal.</b> The source belongs to one user. Playback from it and its listening history use that user's account. Only the owner can change what is on it.

Changing what is on a source means:

- Adding to its library or removing from it
- Editing its playlists
- Creating a playlist on it or copying one to it

On a personal source, only the owner can do this. Sharing it lets other users play from it, but not change it, and that includes administrators. They can still make playlists of their own in Music Assistant itself, see [Playlists](/usage/#playlists).

If everyone in the home should be able to add to and edit one streaming account, leave the source without an owner.

Who else can use a source depends on its sharing:

- <b>Only me.</b> Only the owner. Administrators see this as <b>Not shared</b>
- <b>Selected users.</b> The owner, if there is one, and the users you pick
- <b>All users except guests.</b> Everyone signed in with a role other than Guest
- <b>Everyone, including guests.</b> Any user

An administrator sets the owner and the sharing with **Access** in the source's ⋮ menu under [Settings → Music](/settings/music-provider-settings/#owner-and-sharing). A source an administrator adds starts out shared with everyone, including guests. To set one up for themselves or for a user, they add it, make that person its owner and choose who else can use it, for example **Only me**. The owner of a personal source changes who it is shared with through **Sharing** in the same menu. Only an administrator can change the owner.

Users only see what comes from the music sources they can use, in the library, when browsing and in search. That includes administrators, although they see every source in the settings so they can manage it. When you play something, Music Assistant never uses an account that is not shared with you.

Sharing covers the whole source: everyone who can use a streaming account sees all of its playlists. To keep the playlists of an account to one user, make that user its owner and set it to **Only me**. The other users then connect an account of their own for that service, as described under [Adding your own music sources](#adding-your-own-music-sources).

Users who can use more than one source can narrow a library view, such as Playlists, to one of them with the [source filter](/ui/#view---artist--album--track). The filter is remembered for each user. A playlist made in Music Assistant itself has [sharing of its own](/usage/#sharing-a-playlist).

If a source has no owner, library changes made by any user also change the streaming account itself. For example, a user who removes a playlist from the library also removes it from the library of that account. This happens as long as [**Sync back library additions/removals**](/music-providers/#library-import-control) is on for the source, which it is by default. Once a source has an owner, only what the owner adds or removes reaches the account.

### Which account plays

When a streaming service is added with more than one account, Music Assistant plays from the account that is closest to you: your own account, else an account shared with you through **Selected users**, else an account shared with all users. So an account that is shared with everyone does not play for someone who has an account of that service themselves.

The owner of an account decides when it plays for the users it is shared with, under **Playback by others** in the same **Sharing** or **Access** dialog:

- <b>Only the owner.</b> Others can still browse its music, but never play from it
- <b>Users without an account of their own [default].</b> It plays for users who have no account of the service themselves, nor one shared with them by name
- <b>Also when their own account is busy.</b> It also steps in for users whose own account is busy or unavailable. It is only used when no other source can play the track

Your listening history goes to your own account, also when another account stepped in.

When the owner starts music on their account while someone else is playing from it, the owner goes first. The other playback carries on at the same place from another account it may use, or stops and keeps its place when there is none.

### Adding your own music sources

Users can add music sources of their own when their role allows it, which the standard User role does. They find their sources under **Settings → Music**, with the sources they own under **Your sources** and every other source they can use under **Shared with you**. There they can connect their own account for a service that can be added more than once, such as Spotify or Tidal, and reconfigure, share or remove it. A source a user adds starts out as **Only me**. Users whose role does not allow adding sources can still find the page, and see the sources shared with them.

A user can also add a [Local files](/music-providers/local-files/) source of their own, on a folder in one of the storage locations. Only an administrator can add storage locations, on the [Storage](/settings/storage/) page.

### Audiobook and podcast progress

Some audiobook and podcast sources, such as [Audiobookshelf](/music-providers/audiobookshelf/), [Audible](/music-providers/audible/), [gPodder](/music-providers/gpodder/) and [Overcast](/music-providers/overcast/), keep your listening progress on the account the source signs in with. The progress and listening history that come from that account go to the owner of the source, or to every user when the source has no owner.

Each user who wants their own progress adds the source with their own account, which makes them its owner. An administrator can also add it for them and make them the owner. A source that can only be added once, such as [Storytel](/music-providers/storytel/), has a single account, so it cannot give each user their own progress.
