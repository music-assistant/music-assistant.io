---
title: MCP Server
description: Let AI assistants such as Home Assistant Assist and Claude search your music and control your players.
pluginGroup: other-systems
---

# MCP Server <img src="/assets/icons/mcp-server-icon.svg" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

The MCP server lets an AI assistant use Music Assistant for you. You ask for something in your own words, such as "play some quiet jazz", and the assistant searches your music and starts it on a player. It uses the <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer">Model Context Protocol (MCP)</a>, which many AI assistants support.

It is built into Music Assistant and on by default. An administrator switches it on and off with **Enable the built-in MCP server** on [**Settings → AI**](/settings/ai/#access-for-ai-assistants).

How to connect an assistant depends on where it runs:

| Your assistant | How to connect it |
|:--|:--|
| Assist in Home Assistant | [Add Music Assistant to Home Assistant](#assist-in-home-assistant) |
| Any assistant that is connected to Home Assistant | [Through Home Assistant](#other-assistants-through-home-assistant) |
| An assistant on your own computer, such as Claude Code or Codex | [Directly, with a token](#connecting-directly-with-a-token) |
| Any assistant, when your server has its own `https://` address | [Directly, by signing in](#connecting-directly-by-signing-in) |

## What an assistant can do

- <b>Find music.</b> Search your library and music sources for music, radio, podcasts and audiobooks, and look up your favorites, your playlists and what you played recently
- <b>Play it.</b> Start something on a player, play it next or add it to the queue, or start an Endless Mix from it
- <b>Control players.</b> Pause, skip and seek, change the volume, mute, switch a player on or off, set shuffle and repeat, and group players
- <b>Look after the queue.</b> See what is playing and what comes next, and clear the queue
- <b>Manage favorites and playlists.</b> Add and remove favorites, and add items to your playlists or remove them

Changing settings and managing users are not part of it.

An assistant always acts as a Music Assistant user, and never gets more access than that user has. It only sees the players and music sources that user can use, and can only do what the [role](/settings/user-management/#roles) of that user allows. For a guest, that means looking things up but not playing anything.

## Assist in Home Assistant

You need:

- Music Assistant running as the Home Assistant App
- Home Assistant 2026.12 or later
- A conversation agent in Home Assistant that uses AI, such as the ones from OpenAI, Anthropic, Google Gemini or Ollama

Home Assistant finds the MCP server by itself:

1. In Home Assistant, go to **Settings → Devices & services**. Under **Discovered** is a card for the **Model Context Protocol Client** integration with the name of the Music Assistant app
2. Add it and confirm. There is no address or token to enter
3. Open the settings of your conversation agent and select **Music Assistant** under **AI tools**. Keep **Device control** selected if the agent should also control the rest of your home

See the <a href="https://www.home-assistant.io/integrations/mcp/#using-the-mcp-tools-in-a-conversation-agent" target="_blank" rel="noopener noreferrer">documentation from Home Assistant</a> for these steps in detail.

To only start music by voice, you don't need any of this. [Voice Control](/integration/voice/) describes what Assist understands without AI.

### Whose music it plays

When you ask Assist for something while you are signed in to Home Assistant, it acts as your own Music Assistant user, with your playlists, your favorites and the players you can use. For this, your Music Assistant user has to be linked to your Home Assistant user. That happens when you open Music Assistant from the Home Assistant sidebar or sign in to it with Home Assistant. You see the link in your [profile](/settings/profile/#linked-sign-ins).

Sometimes Home Assistant does not know who is asking, as with a voice satellite, or that person has no linked user. The assistant then acts as [the Home Assistant account](/settings/user-management/#the-home-assistant-account), with the players, music sources and playlists that account can use. To keep it away from certain players, an administrator limits the players of that account, as for any other user.

## Other assistants through Home Assistant

Home Assistant has an MCP server of its own, the <a href="https://www.home-assistant.io/integrations/mcp_server/" target="_blank" rel="noopener noreferrer">Model Context Protocol integration</a>. Once you have [added Music Assistant to Home Assistant](#assist-in-home-assistant), an assistant that is connected to Home Assistant can use Music Assistant too. This also works for assistants on the internet, such as Claude and ChatGPT, when your Home Assistant can be reached from there.

The documentation of that integration explains how to connect each assistant. Two things to decide while you do:

- <b>What the assistant can use.</b> The **Main URL** gives it every set of AI tools in Home Assistant, not only Music Assistant. To give it only your music, go to **Settings → System → AI** in Home Assistant and copy the URL of Music Assistant under **Individual URLs**
- <b>Who can connect.</b> You sign in with a Home Assistant user, which has to be an administrator. To let other users connect, select **Configure** next to the **Main URL**. Turn off **Expose all AI tools** and select only **Music Assistant**, then turn off **Require an administrator account**

The assistant acts as the person who signed in, as described under [Whose music it plays](#whose-music-it-plays).

## Connecting directly with a token

An assistant that runs on a computer in your home network can connect to Music Assistant itself, without Home Assistant. It needs two things:

- <b>The address.</b> This is the address of your Music Assistant server followed by `/mcp`, such as `http://192.168.1.1:8095/mcp`. You find the address of your server on [**Settings → System → Network**](/settings/core/#music-assistant-url), under **Local network**
- <b>A token.</b> Create one with **Create new token** under [**Settings → Profile → Security**](/settings/profile/#long-lived-access-tokens), and name it after the assistant. Copy it right away, as it is not shown again. It works for one year

The assistant acts as the user who created the token. Unlike a sign-in, a token gives access to everything that user can do in Music Assistant, so only put it in an assistant you trust, and never in a file you share with others. Remove the token from the list to end the access.

In the examples below, replace the address and `YOUR_TOKEN` with your own.

### Claude Code

Run this in a terminal:

```bash
claude mcp add --transport http music-assistant --scope user http://192.168.1.1:8095/mcp \
  --header "Authorization: Bearer YOUR_TOKEN"
```

See the <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer">Claude Code documentation</a>.

### Codex

Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.music-assistant]
url = "http://192.168.1.1:8095/mcp"
bearer_token_env_var = "MUSIC_ASSISTANT_TOKEN"
```

Codex reads the token from the environment variable `MUSIC_ASSISTANT_TOKEN`, so set that to your token.

See the <a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer">Codex documentation</a>.

### Cursor

Add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "music-assistant": {
      "url": "http://192.168.1.1:8095/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_TOKEN"
      }
    }
  }
}
```

See the <a href="https://cursor.com/docs/context/mcp" target="_blank" rel="noopener noreferrer">Cursor documentation</a>.

### VS Code and GitHub Copilot CLI

Both read `~/.copilot/mcp-config.json`. Add this to it:

```json
{
  "mcpServers": {
    "music-assistant": {
      "type": "http",
      "url": "http://192.168.1.1:8095/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_TOKEN"
      },
      "tools": ["*"]
    }
  }
}
```

See the documentation of <a href="https://code.visualstudio.com/docs/agents/reference/mcp-configuration" target="_blank" rel="noopener noreferrer">VS Code</a> and <a href="https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers" target="_blank" rel="noopener noreferrer">GitHub Copilot CLI</a>.

### Antigravity CLI

Run this in a terminal:

```bash
agy mcp add --type http -H "Authorization: Bearer YOUR_TOKEN" music-assistant http://192.168.1.1:8095/mcp
```

See the <a href="https://antigravity.google/docs/mcp/" target="_blank" rel="noopener noreferrer">Antigravity documentation</a>.

### Other assistants

Any assistant that can connect to an MCP server over HTTP and send a header of your choice works the same way. Give it the address, and a header named `Authorization` with the value `Bearer YOUR_TOKEN`.

## Connecting directly by signing in

When your Music Assistant server has its own `https://` address, an assistant can ask you to sign in, and you don't need to create a token.

This does not work with an `http://` address on your home network. Use [a token](#connecting-directly-with-a-token) there, or connect [through Home Assistant](#other-assistants-through-home-assistant). [Remote Access](/settings/remote-access/) does not give your server an address of its own either.

You need:

- An address for your server that starts with `https://`, for example through a reverse proxy. An assistant on the internet, such as Claude or ChatGPT in the browser, can only connect when the address can be reached from the internet
- That address as the **External URL** on [**Settings → System → Network**](/settings/core/#music-assistant-url), with nothing after the host name and port. Only an administrator can set it
- An assistant that can sign in to an MCP server

Then connect the assistant:

1. In the assistant, add an MCP server with your External URL followed by `/mcp`, such as `https://music.example.com/mcp`. Leave out the token
2. Start the sign-in in the assistant, if it does not do so by itself. Your browser opens the sign-in page of Music Assistant
3. Sign in as you always do. The page **Give an app access to Music Assistant?** shows the name of the assistant and the address your browser goes back to
4. Select **Allow** if you started this yourself and recognize the address. **Cancel** gives no access

The assistant acts as the user who signed in, and its access is limited to the MCP server. It lasts for one year. Guests cannot give an assistant access.

The assistant is now in the list of [long-lived access tokens](/settings/profile/#long-lived-access-tokens) in your profile, under its own name. Remove it there to end the access.

## Known Issues / Notes

- <b>The card does not show up in Home Assistant.</b> Check that the MCP server is on, that Music Assistant runs as the Home Assistant App, and that Home Assistant is new enough
- <b>The assistant does not see a player or music source.</b> Check which user it acts as, and what that user can use in [user management](/settings/user-management/#editing-users)
- <b>The assistant asks for a token instead of a sign-in.</b> The address you entered has to be the External URL followed by `/mcp`. A reverse proxy has to pass on the host name of the request
- <b>The assistant has to sign in again after the External URL changed.</b> The access belongs to the address it was given for
