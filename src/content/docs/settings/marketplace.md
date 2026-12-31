---
title: "Marketplace"
description: Find and add music sources, player support, metadata, plugins and audio analysis, including what people in the community make
---

# Marketplace <img src="/assets/icons/marketplace-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

The **Marketplace** is where you find and add music sources, player support, metadata, plugins and audio analysis. It is the first entry in the settings. The add buttons on the settings pages, such as **Add a music source** under **Settings → Music**, open it too, on the tab of that kind.

Administrators can add anything from it. Users see the Marketplace when their role lets them add music sources of their own, as the standard **User** role does, and it then only offers the music sources they can add for themselves, such as their own Spotify account or a folder of local files. See [Adding your own music sources](/settings/user-management/#adding-your-own-music-sources).

## Discover

![The Discover tab with the top pick and a row of suggestions](/assets/screenshots/marketplace/discover.png)

The **Discover** tab opens with a **Top pick for you**, followed by rows of suggestions. The top pick holds up to four picks: the dots below it, or a swipe, move between them, and the one shown first changes every day. The rows are:

- <b>Found on your network.</b> Support for devices your server sees on your network that you have not set up yet, such as your speakers
- <b>Goes well with what you have.</b> Something that pairs with what you already set up, such as Spotify Connect next to Spotify. The card says what it goes well with
- <b>Popular.</b> Well-known music sources, player support and plugins, such as Spotify, Sonos and AirPlay
- <b>New in</b> and the release of Music Assistant you run, such as 2.11. What is new in that release
- <b>New in the community catalog</b> and <b>Recently updated</b>. What entered the [community catalog](#the-community-catalog), or got a new version, in the last 30 days. Only while the community catalog is enabled

Only what you can still add is suggested, and a row without suggestions is left out. A suggestion found on your network, or one that goes well with what you have, can be turned down with **Don't suggest this**, or with the ✕ on its card. **Undo** in the message that follows brings it back. The choice is kept with your user, so it holds on every device.

Your server works out the suggestions itself, from what is set up, what it sees on your network and the lists that come with Music Assistant. Nothing about your setup leaves your server for them.

At the bottom of the tab, **Browse everything** leads to the tab of each kind.

## Browsing and searching

![The Music sources tab with the Stage filter](/assets/screenshots/marketplace/list.png)

Each kind has a tab of its own, with how many there are: **Music sources**, **Player support**, **Metadata sources**, **Plugins** and **Audio analysis**. A tab lists everything of that kind by name. The live sources, such as Spotify Connect, are on the **Music sources** tab. The **Music sources** and **Plugins** tabs have chips that filter on what an entry offers, the same as on [**Settings → Music**](/settings/music-provider-settings/#music-sources) and [**Settings → Plugins**](/plugins/#adding-a-plugin). **Stage** filters the list, and the link at the top right, such as **Manage your music sources**, opens the settings page of that kind.

**Search the Marketplace** looks through the names and descriptions. On the Discover tab it searches every kind; on another tab, only that kind.

The card of an entry says who made it: **by the Music Assistant team**, or by its maintainers, with their names on GitHub. Its badges say more:

- <b>Community.</b> It comes from the [community catalog](#the-community-catalog)
- <b>Beta.</b> It is complete, but not fully tested and may still have bugs
- <b>Alpha.</b> It is early in its development and not ready for everyday use
- <b>Experimental.</b> It may change at any time or break often, for example because the service it uses keeps changing. Not recommended for everyday use
- <b>Unmaintained.</b> Nobody looks after it any more, so it gets no updates or support and may stop working. The Music Assistant team is looking for someone to <a href="https://contributors.music-assistant.io/start/how-the-project-is-organized/#become-a-maintainer" target="_blank" rel="noopener noreferrer">take it over</a>
- <b>Added.</b> You have set it up already

An entry without a stage badge is stable. A card also shows what the entry offers, such as **Library** or **Radio** for a music source and **Scrobbling** for a plugin.

### The details of an entry

![The details of a plugin made by the Music Assistant team](/assets/screenshots/marketplace/details-team.png)

Select an entry to see its details: what it does, who created and maintains it, and its buttons.

- <b>Add.</b> Sets it up, the same way as on its card. Once it is set up, **Manage** opens its settings
- <b>Documentation.</b> Its documentation
- <b>Get help.</b> Where to ask questions and report problems: the maintainers' own page when they have one, otherwise the issue tracker of Music Assistant, or for something from the community catalog the issue tracker of its repository on GitHub
- <b>Request a change.</b> Asks the Music Assistant team for a change in the feature requests. Only on what the team looks after: a change to something from the community catalog is for its maintainers

Community entries also show their version number. If it's the latest version, it links to its release on GitHub.

Missing something altogether? **Request it** at the bottom of the page opens the feature requests as well.

## Installed

The **Installed** button at the top right shows everything that is set up, grouped by kind, and its number counts them. For an administrator that includes what comes with Music Assistant itself; a user sees the music sources they can use. Select something you manage to open its settings; a music source shared with you is listed, but its settings are not yours to open. The link next to a kind, such as **Manage your music sources**, opens its settings page. Select **Installed** again, or a tab, to go back.

A second number on the button, in a coloured circle, counts the updates waiting in the community catalog.

## The community catalog

The community catalog holds music sources, player support, metadata and plugins that people in the community make and maintain, rather than the Music Assistant team. Each one lives in its maintainer's own repository on GitHub.

The Music Assistant team checks what each one does against the <a href="https://github.com/music-assistant/.github/blob/main/COMMUNITY_CATALOG_RULES.md" target="_blank" rel="noopener noreferrer">rules of the community catalog</a> when it is listed, and every new version is checked automatically: that it loads and stays within those rules. That is all a listing means. The team does not review its code, does not test whether it works and does not support it. What you install runs as part of your Music Assistant server, with the same access your server has, so you install it at your own risk, and its maintainers are the people to ask when something does not work.

Only administrators see the community catalog.

### Enabling it

![The card that enables the community catalog](/assets/screenshots/marketplace/community-banner.png)

The community catalog starts out disabled. Enable it with **Enable** on the card at the bottom of the Discover tab, or with **Enable the community catalog** in the ⋮ menu at the top right of the page. **Don't show again** puts the card away for your user; the menu keeps the option.

![The confirmation before the community catalog is enabled](/assets/screenshots/marketplace/community-confirm.png)

Before it is enabled you confirm that you have read what it is: its entries are checked against the rules, but not tested or supported by the team, and they run as part of your server at your own risk. Its entries then join the tabs with a **Community** badge, and its own rows show on the Discover tab.

### Installing from it

Add something from the community catalog as you would anything else. A note comes first, every time:

![The note before something from the community catalog is installed](/assets/screenshots/marketplace/community-note.png)

It names its maintainers, says that it runs as part of your server, and links to where you ask for help. **Continue** installs it on your server and then sets it up as usual. Its settings are afterwards on the settings page of its kind, such as **Settings → Music**, like those of anything else.

### Updates

![The Installed view with two updates waiting](/assets/screenshots/marketplace/installed.png)

New versions install by themselves. Your server checks for them when it starts and once a day after that, and waits until nothing is playing before it installs one. To check immediately, choose **Check for changes** from the ⋮ menu.

To install new versions yourself, turn off **Update automatically** in the ⋮ menu.

![The menu of the Marketplace page](/assets/screenshots/marketplace/community-menu.png)

While there is a new version available but not installed, **Version … is available.** appears in the Community catalog section of the Installed view and on the entry's details page. Below it, **What's new** shows the maintainer's release notes and links to the full release on GitHub. Select **Update** to install it right away. You can do that while music is playing, but the entry and anything that depends on it will restart, so music playing through it will stop. If several updates are waiting, **Update all** installs them in one go.

When a new version fails to start because of a fault in that version, Music Assistant puts the version you had before back by itself and says so in the Installed view. Sometimes a restart of Music Assistant is needed to finish that. A failed login or a service that cannot be reached is not such a fault. While the version that failed is still the newest on offer, **Try again** installs it once more.

Some updates need a restart. The entry is then marked **Restart needed**: the version you had keeps running until you restart Music Assistant.

### Pre-releases

The maintainers of something in the community catalog can let a few people try a new version before everyone gets it. That is a pre-release: it is checked like any other version, but it can have bugs.

![The details of a plugin with a pre-release on offer](/assets/screenshots/marketplace/community-prereleases.png)

To try pre-releases of something you installed, select it in the Community catalog section of the Installed view. If it has a pre-release, its details show **Get pre-releases**. Turn this on to get its pre-releases as updates, marked **Pre-release**, until you turn it off again.

When a pre-release is ready for everyone, its maintainers release it as the latest version, and you do not have to do anything because you already have it. To stop trying pre-releases, turn **Get pre-releases** off and select **Go back to version …**, which puts back the version everyone has.

With **Update automatically** on, your server installs each new pre-release by itself. After you turn **Get pre-releases** off, it also goes back by itself. Both wait until nothing is playing.

### Removing something

**Remove**, next to it in the Installed view, removes it from your server. What you set up with it stays on the settings page of its kind, where you can remove it too. Install it again later and what you set up with it before comes back.

### Disabling it

**Disable the community catalog** is in the ⋮ menu. Remove what you installed from it first. Something Music Assistant installed by itself, because it [moved to the community catalog](#something-moved-to-the-community-catalog), does not count: it keeps running, but no longer updates by itself.

### When something no longer runs

In the Installed view, an entry can carry one of these labels:

- <b>Blocked.</b> It was found to break the rules, so it no longer runs on your server. The reason is shown, with **Read more** where there is more to read. Its settings and your library stay. Remove it; when its maintainers fix the cause, the community catalog can list it again
- <b>Withdrawn.</b> The community catalog no longer offers it. It keeps running until you remove it, but gets no more updates
- <b>Not running.</b> It is installed, but your server does not run it. The text below it says why, for example that it is not available for this version of Music Assistant, and, where there is something you can do, what. When a newer version is on offer, **Update** installs it

### Something moved to the community catalog

Now and then something that came with Music Assistant moves to the community catalog, where its own maintainers look after it. If you had it set up, Music Assistant installs it from the community catalog by itself, so it keeps working, also when you never enabled the community catalog. That happens as soon as your server can reach the community catalog and it offers a version for your release of Music Assistant. Until then, its settings say that it moved, or why it could not be installed, and Music Assistant tries again every time it starts and every time it checks the community catalog.

If you never enabled the community catalog, Music Assistant enables it at that moment, so that what moved [updates by itself](#updates) too. If you disabled it yourself, it stays disabled.

Once it is installed, a note, **… moved to the community catalog**, says so at the top of the Marketplace and on the settings page of its kind. **Details** shows the entry, or the Installed view when it does not run, and **Dismiss** puts the note away.

### Something moved into Music Assistant

Now and then something from the community catalog becomes part of Music Assistant itself. If you had installed it from the community catalog, Music Assistant removes that copy by itself the next time it starts. What you set up with it stays and keeps working with the one that now comes with Music Assistant, and the Marketplace no longer lists it.

### Safe mode

Nothing from the community catalog runs while Music Assistant is in [safe mode](/faq/troubleshooting/#ma-is-failing-to-start). The Marketplace then says that the community catalog is not available: what you installed from it does not show there until you start Music Assistant normally again.

### Getting help

Ask the maintainers of the entry, through **Get help** or **Source code** in its details, or the link in the note you read before you installed it. The Music Assistant team does not support what comes from the community catalog.

Something in the community catalog that breaks the rules? Report it with the <a href="https://github.com/music-assistant/community-catalog/issues/new?template=report-provider.yml" target="_blank" rel="noopener noreferrer">Report or change a provider</a> form of the community catalog on GitHub, with which entry it is, what it does and how you noticed. When it puts its users at risk, do not post the details in public: report it to the repository of that entry instead, preferably through **Report a vulnerability** on its **Security** tab if it has that enabled.

### Making something for it

Want to build a music source, player support or a plugin and list it in the community catalog? See <a href="https://contributors.music-assistant.io/providers/building-a-provider/" target="_blank" rel="noopener noreferrer">Building a provider</a> on the contributors site.
