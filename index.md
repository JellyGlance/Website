---
layout: home

hero:
  name: JellyGlance
  text: Jellyfin and Emby admin, without the tab juggling.
  tagline: A self-hosted dashboard for live sessions, libraries, users, stats and recaps, requests, downloads, transcodes, invites, cleanup, Jellyfin jobs, health checks, backups, imports, newsletters, and webhooks.
  image:
    src: /full-logo-transparent.png
    alt: JellyGlance
  actions:
    - theme: brand
      text: Documentation
      link: https://docs.jellyglance.com/
    - theme: alt
      text: Live Demo
      link: https://demo.jellyglance.com/
    - theme: alt
      text: Features
      link: /features

features:
  - title: Live Playback
    details: See who is watching, from where, on which client, with direct play, stream, transcode, bitrate, subtitle, audio, and progress details.
  - title: Library Insight
    details: Review library totals, recent additions, search and switch library views, scan individual libraries, and spot metadata gaps.
  - title: Request Management
    details: Bring Jellyseerr and Overseerr requests into JellyGlance with poster cards, filters, requester context, source badges, request status, and admin actions.
  - title: Download Awareness
    details: Connect torrent and Usenet clients for queue visibility, progress, stalled items, and integration health without showing empty download pages.
  - title: 3rd Party Apps
    details: Connect Wizarr invites, Tdarr transcodes, Maintainerr and Cleanuparr cleanup, and SickChill series automation from one clearer integrations area.
  - title: Stats And Recaps
    details: Top titles, users, clients, and libraries, watch-time trends, activity heatmaps, and weekly, monthly, and yearly recaps with shareable cards.
  - title: Ask Blobbo
    details: The built-in helper answers questions about your server, finds a title, opens it in the right app, and walks new admins through troubleshooting.
  - title: Sign-In Your Way
    details: Local accounts, Jellyfin Quick Connect, or OIDC single sign-on with Authentik, Authelia, or Keycloak, plus roles, group mapping, and an admin audit trail.
  - title: Household Friendly
    details: A household role gives family members their own My Glance page, per-user newsletter digests, and the app in nine languages.
  - title: Install Anywhere, Use Everywhere
    details: Install with Docker or from Unraid Community Apps, then use the Android Companion app on your phone and the OpenDeck plugin on Stream Deck keys.
    link: /apps
  - title: Custom Dashboards
    details: Reorder widgets, tune kiosk mode, adjust density, choose widget sizes, and keep integration pages hidden until they are useful.
  - title: Operations Tools
    details: Manage Jellyfin jobs, tasks, logs, backups, API keys, webhooks, imports, newsletters, health checks, authorised devices, plugins, and repair workflows. Backups can go off-server and are test-restored every week.
---

## Built For Daily Server Checks

JellyGlance is not trying to replace Jellyfin. It sits beside it and gathers the routine admin checks into one interface: active sessions, recent library changes, playback history, request queues, download queues, sync jobs, health signals, and operational logs.

<div class="home-surface-grid">
  <section>
    <span>Now</span>
    <h2>Playback that is easy to scan.</h2>
    <p>Open JellyGlance and immediately see current viewers, playback method, device, client, title, runtime progress, and transcode state.</p>
  </section>
  <section>
    <span>Next</span>
    <h2>Integration pages only when useful.</h2>
    <p>Requests, Downloads, Active Transcodes, Invites, Maintainerr, and Automation Health stay hidden until their matching integrations are configured.</p>
  </section>
  <section>
    <span>Admin</span>
    <h2>Settings are easier to navigate.</h2>
    <p>Settings uses category-based sections, a collapsible sidebar, custom kiosk controls, Active Sessions privacy, and user visibility options.</p>
  </section>
  <section>
    <span>History</span>
    <h2>Activity, jobs, imports, and release notes.</h2>
    <p>Review watch history, Jellyfin jobs, task logs, imported legacy history, About-page release notes, and the operational context behind the dashboard.</p>
  </section>
</div>

## New In 1.4

The 1.4 releases added a lot beyond the dashboard. Full notes for every release are on the [Releases](/releases) page.

<div class="home-surface-grid">
  <section>
    <span>Backups</span>
    <h2>Backups that leave the server and get tested.</h2>
    <p>Portable, Database, or Full backups on several schedules, copied to SMB, NFS, FTP, SFTP, WebDAV, or S3. The newest Database or Full backup is test-restored every week, and scheduled runs can alert your webhooks. A passphrase-protected settings file moves your configuration and keys to a new server. Database and Full backups need PostgreSQL 18.</p>
  </section>
  <section>
    <span>Arr apps</span>
    <h2>Several Sonarrs and Radarrs.</h2>
    <p>Add a 4K or anime instance next to the main one. Request rules route titles to the right instance and folder, the calendar filters by tag, and Automation Health compares two instances side by side.</p>
  </section>
  <section>
    <span>Dashboards</span>
    <h2>Homarr and Homepage widgets.</h2>
    <p>36 ready-made widgets with previews, and with a write key they get buttons to pause downloads, stop streams, and approve requests. See <a href="/apps#dashboard-widgets">Apps</a>.</p>
  </section>
  <section>
    <span>Collections</span>
    <h2>Collections that build themselves.</h2>
    <p>Follow a TMDB franchise, a Trakt list, or a Letterboxd list, and JellyGlance creates and refreshes the matching Jellyfin collection, with a generated poster and a list of titles you don't have yet.</p>
  </section>
  <section>
    <span>Storage</span>
    <h2>Duplicates, upgrades, and a storage forecast.</h2>
    <p>Find movies stored more than once and the space the extra copies use, list titles below the quality you want and ask Radarr for better copies, and see where library space is heading on the Storage and Forecast tabs.</p>
  </section>
  <section>
    <span>Cleanup</span>
    <h2>Cleanup rules that are hard to get wrong.</h2>
    <p>Rules start from presets that are all switched off, dry run is on by default, and favourites and anything someone is partway through are always protected. A leaving soon webhook warns people first.</p>
  </section>
  <section>
    <span>Newsletter</span>
    <h2>A newsletter builder.</h2>
    <p>Poster cards, more blocks, per-recipient language, and seasonal themes. Post the same digest to Discord or Telegram, and send welcome, milestone, and welcome-back emails.</p>
  </section>
  <section>
    <span>Letterboxd</span>
    <h2>Letterboxd, properly.</h2>
    <p>Link a profile on My Glance to see your diary and friends' reviews on film pages, get a Friends are watching rail, request from your Letterboxd watchlist, and export Jellyfin history in Letterboxd's import format.</p>
  </section>
</div>
