---
title: Creative Tonie Plugin
description: Put tracks of your own music files on the Creative Tonies of your Toniebox, and arrange their chapters from Music Assistant.
pluginGroup: other-systems
---

# Creative Tonie

Music Assistant can put music on your <a href="https://tonies.com" target="_blank" rel="noopener noreferrer">Creative Tonies</a>. Contributed and maintained by <a href="https://github.com/redeye86" target="_blank" rel="noopener noreferrer">redeye86</a>

A Creative Tonie is a figure for the Toniebox that you fill with your own audio. Normally you do that in the mytonies app or website, one file at a time. The plugin lets you fill it straight from your Music Assistant library: pick albums, playlists or tracks, arrange the chapters, and save.

:::note
Creative Tonie is in alpha. It uses the same interface as the mytonies app, which tonies does not document, so a change on their side can stop it working until the plugin is updated.
:::

## Features

- A **Creative Tonies** page in the main navigation, with your library on the left and the chapters of the chosen tonie on the right
- Add whole albums, playlists, artists or single tracks, or right-click anything in the library and choose **Add to Creative Tonie**
- Rename, remove and reorder chapters, also several at once
- Changes stay in a draft until you select **Save**, so you can rearrange freely first
- Shows how much of the tonie is used, including chapters the Tonie Cloud is still converting
- Optionally plays new tracks up to 15 % faster without changing the pitch, so a little more fits on a tonie

## Before you start

- A **mytonies account** with at least one Creative Tonie
- Music in **your own files**, through the [Local Files](/music-providers/local-files/) source (a folder, a drive or a network share). Tracks from streaming services can not be put on a tonie and are left out
- The plugin is for official Creative Tonies in the Tonie Cloud. It does not work with TeddyCloud

## Setting it up

1. Go to **Settings → Plugins → Add a plugin**.
2. Add **Creative Tonie**.
3. Log in with the e-mail address and password of your mytonies account.
4. **Creative Tonies** then appears in the main navigation.

To change the account later, choose **Reconfigure** from the plugin's menu.

## Filling a tonie

1. Open **Creative Tonies** from the navigation.
2. Choose a tonie at the top. Each card shows how many minutes are used.
3. Find music on the left and add it. New tracks go to the end of the chapter list.
4. Rename, reorder or remove chapters on the right as you like.
5. Select **Save**.

Saving converts the new tracks, uploads them and then sets the chapters, so it takes a while for long tracks. You can keep using Music Assistant in the meantime. After the upload, the Tonie Cloud converts the new chapters for a few minutes; the tonie's card shows that part as a striped bar until it is done. Place the tonie on the Toniebox afterwards to load the new content.

**Discard** drops all changes that are not saved yet and loads the tonie again as it is.

## Fitting more on a tonie

A Creative Tonie holds about 90 minutes and 99 chapters. If a draft is a little too long, set **Tempo of new tracks** to play the new tracks faster. The plugin suggests the tempo at which they fit. The pitch stays the same, but the faster it plays, the more you notice it, in songs more than in stories. Chapters already on the tonie keep their speed.

## Known issues and notes

- Unsaved changes are kept in memory only. They are lost when Music Assistant restarts.
- The Tonie Cloud reports a new chapter with no length while it converts it. The plugin counts the length it uploaded until then.
- Changes made in the mytonies app at the same time are picked up when you reload, but a chapter you deleted there also disappears from an unsaved draft.
