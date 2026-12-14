---
title: "API"
---

# API <img src="/assets/icons/api-icon.png" alt="Preview image" style="width: 70px; float: right;"  loading="lazy" />

Music Assistant has an API to control your library, your players and their queues. The examples on this page work from a terminal with `curl`, or from Home Assistant automations with `rest_command`.

Building a client, a dashboard or an integration of your own? <a href="https://contributors.music-assistant.io/api/" target="_blank" rel="noopener noreferrer">Build on the API</a> on the contributors site explains how to connect, sign in and keep up with changes to the API.

The API documentation is automatically generated and available at http://YOUR_MA_SERVER_IP:8095/api-docs

## Before you start

- Every request needs an authentication token. Create a long lived access token in the MA UI via [**Settings → Profile → Security**](/settings/profile/#long-lived-access-tokens) and send it in the `Authorization: Bearer <token>` header (the examples below show a truncated token)
- The `message_id` is any string of your choosing; it is echoed back in the response so you can match responses to requests
- Each example below is shown in two forms: a `curl` command you can run from any terminal, and the equivalent Home Assistant <a href="https://www.home-assistant.io/integrations/rest_command/" target="_blank" rel="noopener noreferrer">rest_command</a> YAML for use in automations

## Examples

<a href="https://github.com/orgs/music-assistant/discussions/4438" target="_blank" rel="noopener noreferrer">Play a random track from a playlist</a>

<a href="https://github.com/orgs/music-assistant/discussions/1240#discussioncomment-12396494" target="_blank" rel="noopener noreferrer">Save current queue as a playlist</a>

<details><summary>Get All Available Player Settings</summary>

```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "config/players/get",
  "args": {
    "player_id": "RINCON_48A6B820191201400"
  }
}'
```
```yaml
rest_command:
  ma_get_player_settings:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "config/players/get",
        "args": {
          "player_id": "{{ player_id }}"
        }
      }
    content_type:  'application/json; charset=utf-8'
```

</details>

<details><summary>Set One or More Player Settings</summary>

```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "config/players/save",
  "args": {
    "player_id": "RINCON_48A6B820191201400",
    "values": {
        "airplay_mode": true
    }
  }
}'
```
```yaml
rest_command:
  ma_set_player_settings:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "config/players/save",
        "args": {
          "player_id": "b8:27:eb:8a:b8:8e",
          "values": {
            "crossfade": true
          }
        }
      }
    content_type:  'application/json; charset=utf-8'
```

</details>

<details><summary>Add Item to Favorites</summary>

item needs to be a URI or share URL

```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "music/favorites/add_item",
  "args": {
    "item": "spotify://track/1234567"
  }
}'
```
</details>

<details><summary>Get Album Tracks</summary>

```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "music/albums/album_tracks",
  "args": {
    "item_id": "1",
    "provider_instance_id_or_domain": "library",
    "in_library_only": true
  }
}'
```
```yaml
rest_command:
  ma_album_tracks:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "music/albums/album_tracks",
        "args": {
          "item_id": "{{ item_id }}",
          "provider_instance_id_or_domain": "{{ provider_instance_id_or_domain }}",
          "in_library_only": "{{ in_library_only }}"
        }
      }
    content_type:  'application/json; charset=utf-8'
```
</details>

<details><summary>Get Full Item Details (By Providing a URI)</summary>

```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "music/item_by_uri",
  "args": {
    "uri": "spotify://track/1234"
  }
}'
```
</details>

<details><summary>Get Recently Played Items</summary>

limit and media_types are optional
```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "music/recently_played_items",
  "args": {
    "limit": 10,
    "media_types": ["track", "album"]
  }
}'
```
</details>

<details><summary>Get In Progress Items (Audiobooks, Podcast Episodes)</summary>

Return a list of the Audiobooks and PodcastEpisodes that are in progress.
limit is optional
```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "music/in_progress_items",
  "args": {
    "limit": 10
  }
}'
```
</details>

<details><summary>Starting Sync</summary>

Start running the sync of (all or selected) musicproviders.
  media_types: only sync these media types. None for all.
  providers: only sync these provider instances. None for all.
```bash
curl --location 'http://192.168.1.1:8095/api' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR......I' \
--data '{
  "message_id": "1",
  "command": "music/sync",
  "args": {
    "media_types": ["track", "album"],
    "providers": ["filesystem--1234"]
  }
}'
```
</details>

<details><summary>Refresh Playlist</summary>

```yaml
rest_command:
  ma_refresh_playlist:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "music/playlists/playlist_tracks",
        "args": {
          "item_id": "1234",
          "provider_instance_or_domain": "builtin",
          "force_refresh": true
        }
      }
    content_type:  'application/json; charset=utf-8'
```
</details>


<details><summary>Change crossfade state of a player</summary>

player_id can be found at the top of the individual player settings

```yaml
rest_command:
  ma_set_player_settings:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "config/players/save",
        "args": {
          "player_id": "b8:27:eb:8a:b8:8e",
          "values": {
            "crossfade": true
          }
        }
      }
    content_type:  'application/json; charset=utf-8'
```
</details>

<details><summary>Get all items in the queue</summary>

`queue_id` will be the same as the `player_id` unless the player is grouped. To confirm create a `rest_command` that calls `player_queues/all` and review the information returned. The `limit` defaults to 500 if you omit it. You are cautioned to not set a value greater than 500 to avoid breaking your system. The practical limit will depend on the resources available on your host. `offset` can also be omitted.

```yaml
rest_command:
  ma_get_full_queue:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "player_queues/items",
        "args": {
          "queue_id": "b8:27:eb:8a:b8:8e",
          "limit": 500,
          "offset": 0
        }
      }
    content_type:  'application/json; charset=utf-8'
```
</details>

<details><summary>Play latest podcast episode</summary>

Pass `latest` or `newest` as the `start_item` parameter.

```yaml
rest_command:
  ma_podcast_latest:
    url: http://192.168.1.58:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "player_queues/play_media",
        "args": {
          "queue_id": "115ee854-3ac5-38c1-277d-7bdb4f3c126d",
          "media": "library://podcast/2",
          "start_item": "latest"
        }
      }
    content_type:  'application/json; charset=utf-8' 
```
</details>

<details><summary>Play from a specific playlist item or podcast episode</summary>

Pass a 3 character or more string as the `start_item`. For example, passing `Mirrors` will find the first item in the playlist with that word (case insensitive) within and then play the playlist from that point.

```yaml
rest_command:
  ma_playlist_specific:
    url: http://192.168.1.58:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "player_queues/play_media",
        "args": {
          "queue_id": "115ee854-3ac5-38c1-277d-7bdb4f3c126d",
          "media": "library://playlist/13",
          "start_item": "Mirrors"
        }
      }
    content_type:  'application/json; charset=utf-8' 
```
</details>

<details><summary>Refresh a podcast and play the latest episode</summary>

A podcast's episode list is cached, so a new episode can take a while to show up. Fetching the episodes with `force_refresh` gets the list from the provider again, without any cache. The call returns once the new list is in, so the latest episode can be played right after it.

The podcast is given by its id and provider, the same as in its URI: `library://podcast/2` is `item_id` `2` on provider `library`.

```yaml
rest_command:
  ma_refresh_podcast_episodes:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "music/podcasts/podcast_episodes",
        "args": {
          "item_id": "{{ item_id }}",
          "provider_instance_id_or_domain": "{{ provider }}",
          "limit": 1,
          "force_refresh": true
        }
      }
    content_type: 'application/json; charset=utf-8'
    timeout: 60

  ma_play_podcast_latest:
    url: http://192.168.1.1:8095/api
    method: POST
    headers:
      accept: "application/json, text/html"
      authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR......I"
    payload: >
      {
        "message_id": "1",
        "command": "player_queues/play_media",
        "args": {
          "queue_id": "{{ queue_id }}",
          "media": "library://podcast/{{ item_id }}",
          "start_item": "latest"
        }
      }
    content_type: 'application/json; charset=utf-8'

script:
  ma_play_latest_podcast_fresh:
    alias: Refresh podcast and play latest episode
    fields:
      queue_id:
        description: MA queue id (same as the player_id unless the player is grouped)
        required: true
      item_id:
        description: Library id of the podcast, e.g. 2 for library://podcast/2
        required: true
    sequence:
      - action: rest_command.ma_refresh_podcast_episodes
        data:
          item_id: "{{ item_id }}"
          provider: library
      - action: rest_command.ma_play_podcast_latest
        data:
          queue_id: "{{ queue_id }}"
          item_id: "{{ item_id }}"
```
Example call:

```yaml
action: script.ma_play_latest_podcast_fresh
data:
  queue_id: 115ee854-3ac5-38c1-277d-7bdb4f3c126d
  item_id: 2
```
</details>

