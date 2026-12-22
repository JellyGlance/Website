---
title: Apps
description: Install JellyGlance with Docker or from Unraid Community Apps, and add the Android Companion app and the OpenDeck / Stream Deck plugin.
---

# Apps

JellyGlance is a server you host yourself, next to Jellyfin or Emby. Install it once, then reach it from a browser, your phone, or your desk.

<div class="integration-jump-grid">
  <a href="#docker">
    <strong>Docker</strong>
    <span>One Compose file with PostgreSQL. Works on any Linux host or NAS.</span>
  </a>
  <a href="#unraid">
    <strong>Unraid</strong>
    <span>Official template in Community Apps.</span>
  </a>
  <a href="#android-companion">
    <strong>Android</strong>
    <span>Native Companion app with 10 widgets, alerts, and offline mode.</span>
  </a>
  <a href="#opendeck-stream-deck">
    <strong>Stream Deck</strong>
    <span>Live widgets on OpenDeck or Stream Deck keys.</span>
  </a>
</div>

## Install The Server

### Docker {#docker}

<div class="integration-service-card featured">
  <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/webp/docker.webp" alt="">
  <div>
    <h3>Docker Compose</h3>
    <p>JellyGlance runs as a single container next to PostgreSQL. The image is <code>ghcr.io/jellyglance/server:latest</code> and the web UI listens on port <code>3000</code>. On first run, you enter your Jellyfin or Emby URL and API key.</p>
    <ul>
      <li>Runs on any Docker host, including Synology, TrueNAS, and plain Linux.</li>
      <li>Backups are saved to a plain folder you can see and copy.</li>
      <li>Free, with no ads, subscriptions, or paid tiers.</li>
    </ul>
    <p><a href="https://docs.jellyglance.com/guide/getting-started/" target="_blank" rel="noreferrer">Getting started guide</a> · <a href="https://github.com/JellyGlance/Server/pkgs/container/server" target="_blank" rel="noreferrer">Container image</a></p>
  </div>
</div>

### Unraid {#unraid}

<div class="integration-service-card featured">
  <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/webp/unraid.webp" alt="">
  <div>
    <h3>Unraid Community Apps</h3>
    <p>JellyGlance is an official app in Unraid Community Apps. Search for <strong>jellyglance</strong> in the Apps tab and install it with a couple of clicks.</p>
    <ul>
      <li>Install the <strong>jellyglance-db</strong> template first for PostgreSQL, or point JellyGlance at a database you already run.</li>
      <li>Set the same <code>POSTGRES_PASSWORD</code> on both containers, and choose a long random <code>JWT_SECRET</code>.</li>
      <li>Config and backups go to <code>/mnt/user/appdata/jellyglance</code>, so Unraid's appdata backups include them.</li>
      <li>Open the web UI on port <code>3000</code>, then connect Jellyfin in the setup wizard.</li>
    </ul>
    <p><a href="https://ca.unraid.net/apps/jellyglance-0pw2gvx1gtx74p" target="_blank" rel="noreferrer">View on Unraid Community Apps</a> · <a href="https://docs.jellyglance.com/installation/unraid/" target="_blank" rel="noreferrer">Unraid install guide</a></p>
  </div>
</div>

### In The Browser

Once the server is running, open it in any modern browser. JellyGlance is an installable PWA, so you can add it to your home screen or dock and use it without a browser tab. Want to look around first? Try the read-only [live demo](https://demo.jellyglance.com/).

## Companion Apps

These apps sign in to your own JellyGlance server. There is no cloud service in between.

### Android Companion {#android-companion}

<div class="integration-service-card featured">
  <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/webp/android.webp" alt="">
  <div>
    <h3>JellyGlance Companion for Android</h3>
    <p>A native Android app with your server's streams, stats, requests, libraries, and health. Sign in with your JellyGlance account, using a password or Jellyfin Quick Connect. The app stays signed in for 7 days and renews itself while you use it.</p>
    <ul>
      <li><strong>Home and Streams:</strong> health, what's playing, and today's numbers. Pause, resume, or seek a stream, message one viewer or everyone, or stop everything at once. Stopping or messaging a stream first asks for your device's screen lock.</li>
      <li><strong>Requests:</strong> discover and request titles in Seerr, and approve, decline, or edit requests one at a time or in bulk.</li>
      <li><strong>Activity and Statistics:</strong> play history, recaps, timeline, transcodes, recently added titles, a calendar shaded by plays or watch time, this week against last week, and missing episodes with a Sonarr search button.</li>
      <li><strong>My Glance:</strong> continue watching, watchlist, favourites, achievements, and goals.</li>
      <li><strong>Admin tab:</strong> tasks, downloads, webhooks, backups, Wizarr invites, the repair hub, and Jellyfin scheduled tasks.</li>
      <li><strong>Widgets:</strong> 10 home-screen widgets in dark, light, or Material You: at a glance, now playing, pending requests with Approve all, server health, server load, recently added, upcoming, downloads, tonight, and storage. If the server stops answering, they say so instead of showing old numbers.</li>
      <li><strong>Notifications:</strong> new streams with who, what, and which device, requests you can approve or decline from the shade, and optional alerts for transcodes, low disk space, new episodes, a daily digest, and a weekly recap. Quiet hours silence everything overnight except server problems, and an alert history keeps track.</li>
      <li><strong>Servers and sharing:</strong> keep several servers, each with its own sign-in, and set up a second phone from a QR code. Back up and restore your app preferences and server address; keys and sign-ins are never included. Read-only mode for shared phones hides approve, stop, message, and admin actions, and turning it off needs your screen lock.</li>
      <li><strong>Android extras:</strong> offline mode that shows the last data and how old it is, a Quick Settings tile, "Share to JellyGlance" from IMDb, TMDB, or Letterboxd, app lock, every JellyGlance theme, and 53 languages.</li>
    </ul>
    <p>Download the APK from GitHub Releases. After that, the app updates itself and checks each download against its SHA-256.</p>
    <p><a href="https://github.com/JellyGlance/Companion-App/releases/latest" target="_blank" rel="noreferrer">Download the APK</a> · <a href="https://github.com/JellyGlance/Companion-App" target="_blank" rel="noreferrer">Source on GitHub</a> · <a href="https://docs.jellyglance.com/guide/android-app/" target="_blank" rel="noreferrer">Docs</a></p>
  </div>
</div>

### OpenDeck / Stream Deck {#opendeck-stream-deck}

<div class="integration-service-card featured">
  <img src="/project-logo.png" alt="">
  <div>
    <h3>OpenDeck JellyGlance</h3>
    <p>Live JellyGlance widgets on your OpenDeck or Stream Deck keys: now playing, playback stats, library size, downloads, requests, calendar, health, and more.</p>
    <ul>
      <li>36 key types, plus a Custom key that reads any <code>/api/widgets/*</code> route.</li>
      <li>Press a key to cycle through its values, or hold it to open JellyGlance.</li>
      <li>Per-key warn and alert thresholds, an option to flash on alert, and custom labels and units.</li>
      <li><strong>Stop Stream:</strong> press to pick a stream, then hold to stop it. This needs a widgets-write or full API key.</li>
    </ul>
    <p>Unzip <code>dev.nerdytech.jellyglance.sdPlugin.zip</code> into your OpenDeck plugins folder (on Linux, <code>~/.config/opendeck/plugins/</code>) and restart OpenDeck. Then add your JellyGlance URL and an API key from <strong>Settings &gt; API keys</strong>.</p>
    <p><a href="https://github.com/JellyGlance/OpenDeck-JellyGlance/releases/latest" target="_blank" rel="noreferrer">Download the plugin</a> · <a href="https://github.com/JellyGlance/OpenDeck-JellyGlance" target="_blank" rel="noreferrer">Source on GitHub</a></p>
  </div>
</div>

### Dashboard Widgets

Already run Homepage or Homarr? JellyGlance serves 36 ready-made widgets for both, from now playing and recently added to requests, downloads, calendar, storage, and health. Download the ready-made [Homepage YAML](/widgets/jellyglance-homepage.yaml) or [Homarr JSON](/widgets/jellyglance-homarr.json), and create a widgets-only API key under **Settings &gt; API keys**. The Homarr files never contain your key, and **Settings &gt; Homarr &amp; Homepage** previews every widget at small, wide, and tall sizes before you add it.

With a Widgets + write key, widgets get buttons: pause or resume downloads, pause, resume, or stop a stream, and approve, decline, or retry requests. Widgets answer from a cache that JellyGlance warms at startup, so dashboards load straight away after a restart.
