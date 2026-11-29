---
title: Release Cycle
description: Details of the release cycle for the stable and beta versions of the server
---

# Release Cycle <img src="/assets/icons/release-cycle-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

## Stable Releases

Stable releases will be published every 3 months. These stable releases will come after a beta cycle has been concluded.

Patch releases may be issued on Fridays, once every two weeks, if there is a compelling need (e.g. an urgent bug fix).

## Beta Releases

In addition to the stable channel there is also a beta channel, for which there is a dedicated Home Assistant App (and docker image) and [documentation](https://beta.music-assistant.io/).
Once a new stable version has been published, a new beta cycle will start (with the minor version increased).
For example, once stable version 2.8 is released, the beta for version 2.9 starts.

Beta releases are planned to be released every Friday. In some cases, when a large feature is in development for example, expect multiple beta releases per week.

Want to help test? <a href="https://contributors.music-assistant.io/without-code/test-betas/" target="_blank" rel="noopener noreferrer">Test betas</a> on the contributors site explains how to report what you find.

### Nightly Releases

Each night, if there are at least two PRs merged, an automated Nightly Release will be built. Install this version if you want to keep up with the latest bleeding edge development of Music Assistant! Use it at your own risk, it might not be recommended for daily/production use because it can be unstable.

### DEV Channel

The **Music Assistant DEV SERVER** app runs code from a branch, a pull request or a fork that you name, to test a change before it is merged. It is not for daily use, and it shows up only when [Advanced mode](https://www.youtube.com/watch?v=JPSDVPChjm0&t=115s) is on in your Home Assistant user profile. <a href="https://contributors.music-assistant.io/without-code/test-betas/#try-a-pull-request-before-it-is-merged" target="_blank" rel="noopener noreferrer">Try a pull request before it is merged</a> on the contributors site explains how to use it.

## Running Parallel Server Versions

It is possible to run the stable, beta, nightly or dev server apps side by side as they don't share any data. For example, you can temporarily run the beta app to try out new features and then revert to the stable version. You can do this by manually stopping and starting the relevant server. Don't have two servers running on the same host at the same time.

> [!CAUTION]
> Be careful that you don't accidentally remove an app, because that will result in the loss of all your data (if you didn't back it up). The same applies to docker users: be careful with the data folder and be aware that the data folder is not backwards compatible. Don't try to use it between channels!
