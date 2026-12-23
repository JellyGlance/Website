<script setup>
const products = [
  { id: "jellyglance", name: "JellyGlance", logo: "/project-logo.png", href: "/" },
  { id: "jellystat", name: "Jellystat", logo: "/icons/compare/jellystat.png", href: "https://github.com/CyferShepard/Jellystat" },
  { id: "jellydash", name: "Jellydash", logo: "/icons/compare/jellydash.png", href: "https://jellydash.madebymartz.com" }
];

// true = yes, false = no, a string = partial support (shown as ~ with the string as its tooltip).
const groups = [
  {
    name: "Watching now",
    rows: [
      { name: "Jellyfin and Emby", why: "Works with either server, picked during setup or detected from the URL.", values: { jellyglance: true, jellystat: true, jellydash: false } },
      { name: "Live playback sessions", why: "See who is watching, on which client, and how the stream is delivered.", values: { jellyglance: true, jellystat: true, jellydash: true } },
      { name: "Stop session / on-screen message", why: "Kick a stuck stream or send a note to the TV without opening Jellyfin.", values: { jellyglance: true, jellystat: false, jellydash: false } }
    ]
  },
  {
    name: "History and stats",
    rows: [
      { name: "Watch history", why: "What people finished, not only what is playing right now.", values: { jellyglance: true, jellystat: true, jellydash: true } },
      { name: "User and watch statistics", why: "Who uses the server and which titles they actually watch, compared with the previous period.", values: { jellyglance: true, jellystat: true, jellydash: true } },
      { name: "Weekly, monthly, and yearly recaps", why: "Look back on a week, month, or year, with shareable cards.", values: { jellyglance: true, jellystat: false, jellydash: "Monthly recap only" } },
      { name: "Library insight and metadata gaps", why: "Spot missing posters and thin libraries, find duplicate copies, and see the storage forecast.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Import Jellystat / Tautulli history", why: "Keep old watch stats when you switch dashboards.", values: { jellyglance: true, jellystat: false, jellydash: false } }
    ]
  },
  {
    name: "Requests and downloads",
    rows: [
      { name: "Seerr request management", why: "Approve or reject Jellyseerr and Overseerr requests in Glance, with Discover shelves, trailers, and bulk actions.", values: { jellyglance: true, jellystat: false, jellydash: true } },
      { name: "Download queues", why: "Torrent and Usenet progress next to the request that started them.", values: { jellyglance: true, jellystat: false, jellydash: "Read-only queues, not linked to requests" } },
      { name: "Arr release calendar", why: "Upcoming Sonarr, Radarr, and Lidarr dates in Month or Agenda view, filtered by type, with a Hide downloaded switch and a calendar feed.", values: { jellyglance: true, jellystat: false, jellydash: false } }
    ]
  },
  {
    name: "Integrations",
    rows: [
      { name: "Tdarr / transcode ops", why: "Watch encode jobs without opening Tdarr itself.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Wizarr invites", why: "Hand out Jellyfin access without a second admin tab.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Maintainerr and Cleanuparr cleanup", why: "See what is marked for deletion, and what Cleanuparr is already handling.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Audiobookshelf listening", why: "Who is listening and what was added, next to your video libraries.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Integration health checks", why: "Know which Arr or download client is down, with one alert when it stops answering.", values: { jellyglance: true, jellystat: false, jellydash: false } }
    ]
  },
  {
    name: "Alerts and admin",
    rows: [
      { name: "Webhooks and notifications", why: "Discord, ntfy, Telegram, and similar pings when something happens.", values: { jellyglance: true, jellystat: true, jellydash: true } },
      { name: "Email newsletters", why: "A digest builder with poster cards and per-recipient language, also posted to Discord or Telegram.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Jellyfin jobs and tasks", why: "Library scans and scheduled work from Glance.", values: { jellyglance: true, jellystat: false, jellydash: "Read-only task list" } },
      { name: "Backups and restore", why: "Scheduled Portable, Database, or Full backups, copied to SMB, NFS, FTP, SFTP, WebDAV, or S3, test-restored weekly. Database and Full backups need PostgreSQL 18.", values: { jellyglance: true, jellystat: true, jellydash: false } },
      { name: "Ask Blobbo", why: "A built-in helper that answers questions about your server and finds titles.", values: { jellyglance: true, jellystat: false, jellydash: false } }
    ]
  },
  {
    name: "Accounts and access",
    rows: [
      { name: "OIDC single sign-on", why: "Sign in through Authentik, Authelia, or Keycloak with group-to-role mapping.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Household logins and My Glance", why: "Family members sign in to their own page, not the admin home.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Translations", why: "The interface in your language, not only English.", values: { jellyglance: true, jellystat: true, jellydash: false } }
    ]
  },
  {
    name: "Apps and layout",
    rows: [
      { name: "Custom home / kiosk layout", why: "Family TV or admin desk, same app, different widgets.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Installable PWA", why: "Home-screen app instead of another browser tab.", values: { jellyglance: true, jellystat: false, jellydash: true } },
      { name: "Android companion app", why: "Streams, requests, health, and home-screen widgets on your phone.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Stream Deck / OpenDeck keys", why: "Live widgets on physical keys, with stop-stream on a long press.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Homepage / Homarr API widgets", why: "36 Homarr and Homepage widgets with previews, action buttons, widgets-only keys, and keys that can expire.", values: { jellyglance: true, jellystat: false, jellydash: false } },
      { name: "Docker self-host", why: "One Compose file for everyday installs.", values: { jellyglance: true, jellystat: true, jellydash: true } }
    ]
  }
];

function markClass(value) {
  if (value === true) return "is-yes";
  if (value) return "is-partial";
  return "is-no";
}

function markText(value) {
  if (value === true) return "✓";
  if (value) return "~";
  return "✕";
}

function markLabel(value) {
  if (value === true) return "Yes";
  if (value) return `Partly: ${value}`;
  return "No";
}
</script>

<template>
  <div class="features-compare" role="table" aria-label="Feature comparison">
    <div class="features-compare-row features-compare-head" role="row">
      <div class="features-compare-feature" role="columnheader">Feature</div>
      <a
        v-for="product in products"
        :key="product.id"
        class="features-compare-product"
        :href="product.href"
        :target="product.href.startsWith('http') ? '_blank' : undefined"
        :rel="product.href.startsWith('http') ? 'noreferrer' : undefined"
        role="columnheader"
      >
        <img :src="product.logo" :alt="product.name">
        <strong>{{ product.name }}</strong>
      </a>
    </div>

    <template v-for="group in groups" :key="group.name">
      <div class="features-compare-group" role="row">
        <span role="rowheader">{{ group.name }}</span>
      </div>
      <div v-for="row in group.rows" :key="row.name" class="features-compare-row" role="row">
        <div class="features-compare-feature" role="rowheader" :title="row.why">
          <strong>{{ row.name }}</strong>
          <small>{{ row.why }}</small>
        </div>
        <div
          v-for="product in products"
          :key="`${row.name}-${product.id}`"
          class="features-compare-mark"
          :class="markClass(row.values[product.id])"
          :title="typeof row.values[product.id] === 'string' ? row.values[product.id] : undefined"
          role="cell"
        >
          <span :aria-label="markLabel(row.values[product.id])">
            {{ markText(row.values[product.id]) }}
          </span>
        </div>
      </div>
    </template>
  </div>
  <p class="features-compare-legend">✓ yes · ~ partly (hover for details) · ✕ no. Checked against each project's README and site in November 2026.</p>
</template>
