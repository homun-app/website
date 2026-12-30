/// <reference path="../pb_data/types.d.ts" />
// The Totum beta list, on our own PocketBase (service "pocketbase-homuns", folder /app/pb_hooks).
// The site sends the form to /api/totum/beta of homun.app; nginx/default.conf passes it here.
// Nobody but an administrator can read, change or delete the list: every rule stays null.

onBootstrap((e) => {
  e.next();
  // PocketBase's own limits, off by default: they slow down password guessing on the dashboard.
  const settings = e.app.settings();
  if (!settings.rateLimits.enabled) {
    settings.rateLimits.enabled = true;
    e.app.save(settings);
  }
  try {
    e.app.findCollectionByNameOrId("totum_beta");
    return;
  } catch (_) {
    // First start: the collection is created below.
  }
  e.app.save(new Collection({
    type: "base",
    name: "totum_beta",
    listRule: null,
    viewRule: null,
    createRule: null,
    updateRule: null,
    deleteRule: null,
    fields: [
      { name: "email", type: "email", required: true },
      { name: "device", type: "select", required: true, maxSelect: 1, values: ["android", "android-foldable", "iphone"] },
      { name: "has_mac", type: "bool" },
      { name: "lang", type: "select", required: true, maxSelect: 1, values: ["en", "it"] },
      { name: "consent_version", type: "text", required: true, max: 10, pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
      { name: "created", type: "autodate", onCreate: true, onUpdate: false },
    ],
    indexes: ["CREATE UNIQUE INDEX idx_totum_beta_email ON totum_beta (email)"],
  }));
});

// The answer is the same whether the address is new or already there, so the form cannot be
// used to find out who is on the list.
routerAdd("POST", "/api/totum/beta", (e) => {
  // Only through the site, where nginx limits the requests: from the internet this service has
  // another host name.
  if (e.request.host !== "pocketbase-tmh438uf8wf4bzzaenlzay6o:8080") throw new NotFoundError();
  const body = e.requestInfo().body;
  const email = String(body.email || "").trim().toLowerCase();
  if (email.length > 254 || typeof body.has_mac !== "boolean") throw new BadRequestError("Invalid request.");

  const record = new Record(e.app.findCollectionByNameOrId("totum_beta"));
  record.set("email", email);
  record.set("device", String(body.device || ""));
  record.set("has_mac", body.has_mac);
  record.set("lang", String(body.lang || ""));
  record.set("consent_version", String(body.consent_version || ""));
  try {
    e.app.save(record);
  } catch (error) {
    let known = false;
    try {
      e.app.findFirstRecordByData("totum_beta", "email", email);
      known = true;
    } catch (_) {
      // Not a repeated address: the answers are wrong.
    }
    if (!known) throw new BadRequestError("Invalid request.");
  }
  return e.noContent(204);
}, $apis.bodyLimit(2048));
