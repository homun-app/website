# The video across assistants

One memory, two assistants of two companies, and the person in between:
Claude Code proposes a correction, the app shows it and the person accepts
it, ChatGPT reads it. About a minute, recorded by hand on the real apps,
then cut.

## Before recording

1. The memory of the video, apart from the person's own:

   ```sh
   APP_DEMO_ROOT=$HOME/.engramma-demo APP_DEMO_BIN=$HOME/.cargo/bin/engramma \
   APP_DEMO_PROPOSALS=0 APP_DEMO_SERVE=0 node scripts/capture/app-demo/build.mjs
   ```

2. The two assistants on it (copies of their files beside them, `.bak`):

   ```sh
   engramma --root ~/.engramma-demo connect --client claude-code,claude-desktop,codex --yes
   ```

3. Quit and reopen ChatGPT and Claude (they read their configuration at start); open a
   NEW Claude Code session (a running one keeps the server it started), in
   a folder of no project — `~/Orion`, empty — so nothing of a real
   project shows on screen.
4. The app, in its own browser window:

   ```sh
   engramma --root ~/.engramma-demo app
   ```

5. Dry run once, without recording: the three shots below. ChatGPT must
   show it calls Engramma; if it does not, stop here.
6. The screen: dark mode everywhere, one window at a time at the same size
   (1440×900), the sidebars with past chats closed, Do Not Disturb on.

## The three shots

Record each with Cmd+Shift+5 → «Record Selected Portion», around the window.

1. **Claude Code** — write, naming Engramma (a bare «remember this» goes
   to Claude Code's own memory, a file of its own, not to Engramma):

   > Save this in Engramma: Gaia moved the Orion public launch to 3 February 2027.

   Claude searches the memory, finds «Orion public launch» (20 January),
   and proposes the correction. It says the proposal waits for review.

2. **The app** — Manage shows 1. Open the proposal: from
   `mcp:claude-code`, a correction, Before «20 January 2027». Click
   **Accept**.

3. **ChatGPT** — write:

   > When does Orion go public? Check Engramma.

   ChatGPT calls Engramma and answers 3 February 2027.

## After

- Put the assistants back on the person's memory:

  ```sh
  engramma connect --client claude-code,claude-desktop,codex --yes
  ```

  then reopen ChatGPT and start a new Claude Code session.
- The three clips are cut (dead time out, waits sped up, three captions)
  and exported for the site.
- `~/.engramma-demo` can go: `rm -rf ~/.engramma-demo ~/.engramma-demo-bodies`.

## The cut on the site

The Engramma page played, until the film took its place, a branded cut of the three shots (`public/engramma/promo/across-assistants.mp4`,
1280×720, 42 s): an intro, the three clips in window frames with a note card that travels between
them, an outro. It was laid out as a timed web page and recorded with Playwright's `recordVideo`;
`across-assistants.jpg` is its first frame after the intro fades in.

When only the app changes, its shot alone is made again, with the memory of `build.mjs` running, no
proposals but the correction of «Orion public launch», and the shots of the two assistants untouched:

```sh
node scripts/capture/app-demo/video-decide.mjs shot
cp public/engramma/promo/across-assistants.mp4 before.mp4
node scripts/capture/app-demo/video-cut.mjs shot before.mp4 public/engramma/promo/across-assistants.mp4
```

The app of the current cut is 0.8.0-beta.9.
