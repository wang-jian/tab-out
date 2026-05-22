# Tab Out

**Keep tabs on your tabs.**

[中文文档](README.zh-CN.md)

Tab Out is a Chrome extension that replaces your new tab page with a dashboard of everything you have open. Tabs are grouped by domain, with homepages (Gmail, X, LinkedIn, etc.) pulled into their own group. Close tabs with a satisfying swoosh + confetti.

No server. No account. No external API calls. Just a Chrome extension.

> **Fork notice:** This project is forked from [zarazhangrui/tab-out](https://github.com/zarazhangrui/tab-out). Upstream credit goes to the original author. This fork adds tab sorting, open-duration tracking, global search, and domain tab-share visualization.

**Repository:** https://github.com/wang-jian/tab-out

---

## Features

![Tab Out dashboard — domain share, search, grouped tabs, and open duration](docs/dashboard.png)

| Area in the screenshot | What it does |
| ---------------------- | ------------ |
| **Tab share by domain** | Stacked bar + legend — see which sites dominate your tab bar (counts and %) |
| **Search tabs** | Find any open tab by title or URL across windows; press `/` to focus |
| **Open tabs grid** | Domain cards with favicons, titles, and how long each tab has been open |
| **Sort / close actions** | Reorder tabs in the current window by site, or close in bulk |

**Core**

- **See all your tabs at a glance** on a clean grid, grouped by domain
- **Homepages group** pulls Gmail inbox, X home, YouTube, LinkedIn, GitHub homepages into one card
- **Close tabs with style** with swoosh sound + confetti burst
- **Duplicate detection** flags when you have the same page open twice, with one-click cleanup
- **Click any tab to jump to it** across windows, no new tab opened
- **Save for later** bookmark tabs to a checklist before closing them
- **Localhost grouping** shows port numbers next to each tab so you can tell your vibe coding projects apart
- **Expandable groups** show the first 8 tabs with a clickable "+N more"

**Fork additions**

- **Sort tabs in this window** — one click reorders tabs in the current Chrome window so same-site tabs sit together (pinned tabs stay put; grouping matches the dashboard)
- **Open duration** — each tab shows how long it has been open (e.g. `8 hrs`), tracked locally per tab and persisted across browser restarts
- **Global tab search** — search all open tabs by title or URL; press `/` to focus; click a result to jump to that tab
- **Tab share by domain** — stacked bar and per-domain breakdown showing which sites dominate your tab bar

**Privacy & stack**

- **100% local** — your data never leaves your machine
- **Pure Chrome extension** — no server, no Node.js, no npm, no setup beyond loading the extension

> **Maintainers:** When you add or change a user-facing feature, update this file, [README.zh-CN.md](README.zh-CN.md), and replace or add screenshots under `docs/` so the README stays accurate.

---

## Install with a coding agent

Send your coding agent (Claude Code, Codex, etc.) this repo and say **"install this"**:

```
https://github.com/wang-jian/tab-out
```

The agent will walk you through it. Takes about 1 minute.

---

## Manual Setup

**1. Clone the repo**

```bash
git clone https://github.com/wang-jian/tab-out.git
cd tab-out
```

**2. Load the Chrome extension**

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Navigate to the `extension/` folder inside the cloned repo and select it

**3. Open a new tab**

You'll see Tab Out.

After code changes, reload the extension on `chrome://extensions` (click the reload icon on the Tab Out card).

---

## How it works

```
You open a new tab
  -> Tab Out shows your open tabs grouped by domain
  -> Tab share bar shows which domains use the most tabs
  -> Search with / or the header box to jump to any tab
  -> Homepages (Gmail, X, etc.) get their own group at the top
  -> Each tab chip shows how long that tab has been open
  -> Click "Sort tabs in this window" to group tabs by site in the tab bar
  -> Click any tab title to jump to it
  -> Close groups you're done with (swoosh + confetti)
  -> Save tabs for later before closing them
```

Everything runs inside the Chrome extension. No external server, no API calls, no data sent anywhere. Saved tabs and open timestamps are stored in `chrome.storage.local`.

---

## Tech stack

| What       | How                                     |
| ---------- | --------------------------------------- |
| Extension  | Chrome Manifest V3                      |
| Storage    | chrome.storage.local                    |
| Sound      | Web Audio API (synthesized, no files)   |
| Animations | CSS transitions + JS confetti particles |

---

## License

MIT

---

Built by [wjian84](https://github.com/wang-jian/tab-out)
