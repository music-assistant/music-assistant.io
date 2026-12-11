---
head:
  - tag: meta
    attrs:
      property: "og:image"
      content: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/11/critical-security-update-in-music-assistant-2-10-6"
  - tag: meta
    attrs:
      name: "twitter:image"
      content: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/11/critical-security-update-in-music-assistant-2-10-6"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "Critical security update in Music Assistant 2.10.6"
  - tag: meta
    attrs:
      property: "og:image:title1"
      content: "Critical security update in"
  - tag: meta
    attrs:
      property: "og:image:title2"
      content: "Music Assistant 2.10.6"
  - tag: meta
    attrs:
      property: "og:image:author"
      content: "Marcel van der Veldt"
  - tag: meta
    attrs:
      property: "og:image:category"
      content: "Public Service Announcement"

title: "Critical security update in Music Assistant 2.10.6"
description: "Update Music Assistant to 2.10.6 now to fix critical orjson vulnerabilities. Here’s how to update the app or container, and what else to update."
cover:
    image: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/2026/12/11/critical-security-update-in-music-assistant-2-10-6"
    alt: "Critical security update in Music Assistant 2.10.6"
excerpt: "Please update your Music Assistant to 2.10.6 now to fix critical security vulnerabilities."
date: 2026-12-11T00:00:00.000Z
authors:
  - marcel
tags:
  - security
---

Please update your Music Assistant to 2.10.6 now to fix critical security vulnerabilities.

<!--more-->

There is no evidence the vulnerabilities were exploited in any Music Assistant instance. As with all threats of this severity, we took action immediately, and will continuously monitor and analyze the situation as it moves forward.

On December 10, 2026, security researchers Trail of Bits publicly disclosed critical vulnerabilities in orjson, a Python library Music Assistant uses to handle JSON. We have immediately released version 2.10.6 to address this. If you are currently running a beta version of Music Assistant, please update to 2.11.0rc6 instead.

**Music Assistant app in Home Assistant:** If you don’t see the update in Home Assistant yet, go to Settings → ⋮ (top right) → Check for updates. An update to the Music Assistant app 2.10.6 will then become available to install.

**Music Assistant Container:** Pull the 2.10.6 image and recreate your container.

If you are running Music Assistant as an app in Home Assistant, make sure you also update Home Assistant to 2026.12.2. As a precaution, <a href="https://www.nabucasa.com/news/2026-12-10-remote-access-security-update/" target="_blank" rel="noopener">Nabu Casa has disabled remote access</a> through Home Assistant Link (formerly Home Assistant Cloud) for Home Assistant 2026.12.1 and older, and began notifying all Link users by email. Once you are on 2026.12.2, Link works as normal again. We know this is disruptive, especially if you are away from home.

If you are not near your Home Assistant and your remote access is disabled, you can temporarily re-enable it from the <a href="https://account.nabucasa.com/" target="_blank" rel="noopener">Nabu Casa Account page</a>. If you do, please start the update right away. For full instructions, see <a href="https://support.nabucasa.com/hc/en-us/articles/41353664169757-Reconnect-Home-Assistant-Link-after-remote-access-has-been-disabled" target="_blank" rel="noopener">Nabu Casa’s support documentation</a>.

For more details, you can read Trail of Bits’ security advisory <a href="https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/" target="_blank" rel="noopener">“Unpatched critical vulnerabilities in orjson,”</a> which explains they found vulnerabilities that *“... can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON.”*

Once we became aware of these vulnerabilities, developers at the Open Home Foundation immediately started working on updates for all affected projects, including Home Assistant and its Supervisor, as well as Music Assistant and ESPHome. All projects have updates available now that replace orjson with meteorjson, a fork by Trail of Bits that contains the fixes. We want to thank Trail of Bits for their research and for making these fixes available.

If you are also a user of <a href="https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/" target="_blank" rel="noopener">Home Assistant</a> or <a href="https://esphome.io" target="_blank" rel="noopener">ESPHome</a>, please update those projects as well.
