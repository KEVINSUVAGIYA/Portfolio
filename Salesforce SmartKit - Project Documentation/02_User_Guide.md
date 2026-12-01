# Salesforce SmartKit — Complete User Guide & FAQs

> Consolidated documentation in `Project Documentation/02_User_Guide.md`.


---

<!-- Source: docs/part-06-user-guide.md -->
## User Guide & FAQs Manual (Latest)

# MASTER DOCUMENTATION: PART 6 — User Guide & FAQs Manual

> **Version 1.0.24** — Official Master User Guide & Runbook  
> **Official Website:** [Salesforce SmartKit](https://kevinsuvagiya.vercel.app/products/salesforcesmartkit)

---

## 📖 Table of Contents
1. [Overview & Access Modes](#1-overview--access-modes)
2. [Installation & Session Setup](#2-installation--session-setup)
3. [Master Navigation & Keyboard Shortcuts](#3-master-navigation--keyboard-shortcuts)
4. [Detailed Tool Feature Manuals](#4-detailed-tool-feature-manuals)
   - [4.1 SmartView (Record Inspector)](#41-smartview-record-inspector)
   - [4.2 SmartExport (SOQL Query IDE)](#42-smartexport-soql-query-ide)
   - [4.3 SmartImport (Data Loader)](#43-smartimport-data-loader)
   - [4.4 SmartSchema (Metadata Browser)](#44-smartschema-metadata-browser)
   - [4.5 SmartSecurity (Access Analyzer)](#45-smartsecurity-access-analyzer)
   - [4.6 SmartCode (Web IDE)](#46-smartcode-web-ide)
   - [4.7 SmartLimits (Governor Limits Monitor)](#47-smartlimits-governor-limits-monitor)
   - [4.8 SmartMatch (Deduplication & Compare)](#48-smartmatch-deduplication--compare)
   - [4.9 SmartMetadata (Deployment Engine — BETA)](#49-smartmetadata-deployment-engine--beta)
5. [In-Page Salesforce Page Tools](#5-in-page-salesforce-page-tools)
6. [Exhaustive Frequently Asked Questions (FAQs)](#6-exhaustive-frequently-asked-questions-faqs)

---

## 1. Overview & Access Modes

Salesforce SmartKit is an all-in-one productivity command center built for Salesforce Administrators, Developers, Architects, and Consultants. It integrates directly into your browser workflow to eliminate setup search fatigue, speed up data operations, and streamline code execution.

### Three Flexible Access Modes:
1. **In-Page Floating Sidebar Drawer:** Glides open natively on any Salesforce tab (`*.lightning.force.com`, `*.my.salesforce.com`, `*.salesforce-setup.com`) by clicking the pull-string widget or pressing `⌘ + Shift + K` / `Ctrl + Shift + K`.
2. **Chrome Side Panel:** Pins vertically alongside your main browser window for non-intrusive, side-by-side multitasking.
3. **Full Extension Application Tab:** Renders in a full-screen application window (`chrome-extension://.../index.html`) featuring full Monaco editor capabilities and multi-tab workspaces.

---

## 2. Installation & Session Setup

### 2.1 Installation
* **Chrome Web Store:** Search for **Salesforce SmartKit** and click **Add to Chrome**.
* **Developer Unpacked Mode:**
  1. Open `chrome://extensions/` in Google Chrome.
  2. Enable **Developer mode** (toggle top-right).
  3. Click **Load unpacked** and select the extension build folder (`dist/`).

### 2.2 Instant 0ms Session Connection
SmartKit uses zero-configuration **Session Token Extraction**. You do not need to configure OAuth apps, connected apps, or security tokens.
1. Log into your Salesforce org in any standard Chrome tab.
2. Open SmartKit (via toolbar icon, sidebar pull-string, or shortcut).
3. **0ms Instant Load:** SmartKit instantly extracts your active session cookie (`sid`), hydrates your user profile and org info on frame 1 (0 ms delay), and bypasses any loading spinners.
4. Background discovery (`triggerDiscovery`) populates multi-org session options quietly in the user menu.

### 2.3 Multi-Org Account Switcher & Dynamic API Version Settings
Click your profile avatar in the top-right header to open the Multi-Org Switcher & Settings menu. SmartKit automatically detects all active Salesforce tabs open across your browser windows (Production, Sandboxes, Developer Orgs). Clicking any account switches the active context instantly without a page reload.

Inside **Settings**, SmartKit also provides an **API Version** selector (powered by our custom upward-opening `CustomPicklist`):
* **Once-Per-Day Discovery:** Automatically queries `/services/data/` once per day to discover all REST API versions supported by your org.
* **Latest (Auto) Default:** Defaults to **Latest (Auto)** with zero static version numbers, automatically using your org's newest release.
* **Upgrade Prompt:** If you pin a specific older API version and a newer release becomes available on the org, SmartKit displays an in-app confirmation banner prompting you to upgrade to latest.

---

## 3. Master Navigation & Keyboard Shortcuts

SmartKit features a 2-level keyboard navigation system designed for maximum hands-on-keyboard speed.

### Global & App Keyboard Shortcuts

| Shortcut | Action | Scope | Description |
| :--- | :--- | :--- | :--- |
| `⌘ + K` / `Ctrl + K` | Open SmartSearch Command Palette | Global | Instant search across metadata, objects, setup links, and records. |
| `⌘ + Shift + K` / `Ctrl + Shift + K` | Toggle SmartKit Sidebar | Salesforce Tab | Opens or closes the floating in-page sidebar drawer. |
| `⌘ + Option + Shift + ↑ / ↓` / `Ctrl + Alt + Shift + ↑ / ↓` | Level 1: Master App Navigation | App / Sidebar | Cycles through master tabs (`SmartView` ↔ `SmartExport` ↔ `SmartImport` ↔ `SmartSchema` ↔ `SmartSecurity` ↔ `SmartCode` ↔ `SmartLimits` ↔ `SmartMatch` ↔ `SmartMetadata`). |
| `⌘ + Option + Shift + ← / →` / `Ctrl + Alt + Shift + ← / →` | Level 2: In-Tab Sub-Navigation | SmartView / SmartExport | Cycles through open record sub-tabs in SmartView or open query sub-tabs in SmartExport. |
| `⌘ + S` / `Ctrl + S` | Save / Execute | SmartView / SmartCode | In SmartView: Commits modified record fields. In SmartCode: Executes Anonymous Apex, saves local notepad, or initiates metadata deployment. |
| `⌘ + Enter` / `Ctrl + Enter` | Run Query / Run Apex | SmartExport / SmartCode | Executes the active SOQL query or Anonymous Apex script. |
| `Double-Click` | Quick-edit Cell / Tab Title / Select Header Field | SmartView / SmartExport | Unlocks inline cell editing, renames a sub-query tab, or selects a column header field name in SmartExport without triggering sorting. |
| `Esc` | Hierarchical Dismissal / Cancel Confirm | Global / Toast | Cancels in-app confirmation toasts; closes active modal/dialog (Shortcuts modal / User Menu); closes sidebar drawer. |

---

## 4. Detailed Tool Feature Manuals

### 4.1 SmartView (Record Inspector)
* **Tab Theme Color:** Rose Coral (`#f43f5e`)
* **Purpose:** Inspect and edit any Salesforce record on the fly bypassing Lightning page layouts.
* **Key Features:**
  * **Targeted Object Search & Sidebar:** Filter record search strictly to specific standard and custom objects using the in-tab left sidebar. Includes full keyboard navigation (`ArrowDown` to enter, `↑`/`↓` to cycle with auto-scroll, `Enter`/`Space` to toggle).
  * **Rapid Continuous Search:** Toggling an object automatically highlights and selects all text in the search input (`select()`) so typing the next search term immediately overwrites it without manual deletion.
  * **Accurate Standard vs Custom Classification:** Standard Salesforce objects (including `Knowledge__kav` and knowledge article versions) are accurately categorized as `Std`, with `Cust` reserved strictly for true `__c` custom objects.
  * **Live Search Feedback:** Contextual indicator displays active query state (`Searching in: [Objects]...`), found count (`✓ Found X results in: [Objects]`), or empty state notifications (`No results found in: [Objects]`) with smart 3-object formatting (`Obj1, Obj2, Obj3 and N more`).
  * **Strict 15/18-Char Record ID Validation:** "Open Record" button triggers exclusively for valid 15 or 18-character Salesforce IDs.
  * **Auto-Focus Toolbar Filter:** Landing on any record view automatically auto-focuses the field/relationship filter bar with a clean, unpopulated default state.
  * **Parent / Related Record Hover Previews:** Hovering over any relationship or parent record ID opens an instant preview popup displaying object label, ID, and primary fields without opening a new tab. Features clean outside-click dismissal.
  * **Multi-Tab Record Sessions:** Open multiple records simultaneously in separate sub-tabs. Switch tabs using `⌘ + Option + Shift + ← / →`. Active sub-tabs feature `#f43f5e` indicators and auto `scrollIntoView`.
  * **Inline Editing (SmartEdit):** Double-click any field value to edit. Picklists render custom lookup pickers with fuzzy search.
  * **Field Filter Chips:** Filter record fields by *All Fields*, *Custom Fields (`__c`)*, *Populated Only*, *System Fields*, or *Edited Fields*.
  * **Dual Hover Intelligence:** Hovering field labels displays a dual inspection tooltip presenting both the official Salesforce **Description** (violet badge `#6366f1`) and **Help Text** (emerald badge `#10b981`), ensuring full documentation visibility across standard, custom, and managed package fields. Hovering field types accurately distinguishes **Formula** fields (including managed-package/protected formulas) from **Roll-Up Summary** fields and lazily fetches rollup aggregation/filter details on hover.
  * **Unified Fields & Relationships Tab:** Displays **Fields** and **Relationships** in a single stacked view with always-collapsible section headers, `(filtered/total)` match counts during search/filtering, and unified search across field labels, API names, relationships, and compound/object values (e.g., `BillingAddress`).
  * **Compare Records Tab & Sidebar Staging:** Compare two records of the same object side-by-side with `All`, `Differences`, `Matches`, `Populated Only`, and `Custom (__c)` filter chips, `Swap A ↔ B`, same-object `Open Tabs` picker, live ID/name search, and field/value filtering. You can also stage 2 same-object records directly from the in-page Sidebar to launch SmartView on the **Compare** tab without modifying URLs; switching to any other record returns to **Fields & Relationships**.
  * **Object Manager Setup Link:** Gear/external link icons open the exact object or field definition in Salesforce Setup Object Manager (stripping trailing `Id` on standard lookup fields like `AccountId` → `Account` and resolving `DurableId` for custom objects).
  * **In-Page Sidebar QuickView:** Inspect and stage edits directly on any open Salesforce record page without leaving your current view. Includes:
    * **Native Date & DateTime Pickers:** Clean inline inputs formatted specifically for standard date and datetime fields.
    * **1-Click Copy Buttons:** Instant clipboard copy for Record IDs and field values with confirmation toasts.
    * **Direct SmartView Link:** Single-click external link icon navigates straight from QuickView into the full SmartView record inspection tab.
    * **Clean Null Indicators:** Unset values are cleanly presented in subtle italicized `Empty / null` text.
    * **Staged Unsaved Filter Pill:** Easily review only fields modified during the current editing session before saving.

### 4.2 SmartExport (SOQL Query IDE)
* **Tab Theme Color:** Emerald Green (`#10b981`)
* **Purpose:** Professional SOQL query editor and data execution environment.
* **Key Features:**
  * **Monaco SOQL Editor:** Syntax highlighting, auto-formatting, and intelligent autocomplete for `SELECT`, `FROM`, standard keywords, Object API Names, and Field API Names. Automatically positions the cursor at the end of the query when opening or loading queries.
  * **Multi-Tab Query Workspaces:** Manage multiple queries in separate sub-tabs (`Query 1`, `Query 2`). Rename tabs with a double-click. Level 2 keyboard navigation (`⌘ + Option + Shift + ← / →`) automatically scrolls active sub-tabs into view smoothly (`scrollIntoView`).
  * **3-Way Column Sorting & Header Selection:** Dedicated **Columns** toggle button cycles column order through **Query** → **A-Z** → **Z-A**. Double-clicking any column header's field name selects the field name text without triggering row sorting.
  * **Composite API Chunking:** Automatically handles queries returning over 2,000+ records via Composite API batching without hitting browser memory limits.
  * **Export to CSV / Excel:** One-click data export with automatic flattening of parent relationship queries (e.g., `Account.Owner.Name`).
  * **Query History & Bookmarks:** Automatically logs executed queries and lets you bookmark favorite SOQL snippets.

### 4.3 SmartImport (Data Loader)
* **Tab Theme Color:** Amber Orange (`#f59e0b`)
* **Purpose:** Client-side bulk data loader for CSV, XLSX, and JSON files without Data Loader installation.
* **Key Features:**
  * **Smart Mapping:** Automatically matches file headers against target object field API names and labels.
  * **Operations Supported:** `INSERT`, `UPDATE`, `UPSERT`, and `DELETE`.
  * **True Null Data Integrity:** Empty or null spreadsheet cell values are explicitly preserved as true nulls rather than defaulting or converting to numeric 0 or false. Empty fields are omitted on creation (preserving schema defaults) and explicitly set to null on updates/upserts.
  * **High-Speed Batching:** Uses SObject Collections REST API (`/composite/sobjects`), processing up to 200 records per HTTP payload.
  * **Error Reporting:** Generates downloadable row-by-row error logs showing specific validation rule failures.

### 4.4 SmartSchema (Metadata Browser)
* **Tab Theme Color:** Cyan (`#06b6d4`)
* **Purpose:** Browse sObjects, custom fields, picklists, and child relationships without loading slow Setup pages.
* **Key Features:**
  * **High-Speed Progressive Windowed Rendering:** Effortlessly scales to orgs with 3,500+ sObjects using lazy chunked rendering and memoized filtering with instantaneous (<5ms) search feedback.
  * **Smart Object Categorization & Filtering:** Automatically classifies and tags every object in your org with distinct color-coded badges and subtle border highlights:
    * **Standard:** Clean default styling for out-of-the-box standard objects (`Account`, `Contact`, `Opportunity`).
    * **Custom:** Indigo badge (`#6366f1`) for standard custom objects (`__c`).
    * **Event:** Amber badge (`#f59e0b`) for Change Data Capture objects (`*ChangeEvent`, `*__ChangeEvent`).
    * **Share:** Sky Blue badge (`#38bdf8`) for sharing rule objects (`*Share`, `*__Share`).
    * **History & Feed:** Purple (`#a855f7`) and Rose (`#f43f5e`) badges for audit history and Chatter feed tables.
    * **MDT:** Violet badge (`#8b5cf6`) for Custom Metadata Types (`__mdt`).
    * **Platform Event:** Tangerine badge (`#f97316`) for real-time Platform Events (`__e`).
    * **Setting:** Emerald badge (`#10b981`) for Custom Settings.
    * **External & Big Object:** Cyan (`#06b6d4`) and Gold (`#eab308`) badges for external objects (`__x`) and big data archives (`__b`).
    * **Compact Filter Pills:** A single-row filter bar right above the search box lets you isolate specific categories (e.g., custom objects only, platform events only, change events only) with live org count badges, eliminating search clutter.
  * **Object Description in Header:** Opening any object displays its official Salesforce Description directly beneath the object label and API name in the top header.
  * **On-Demand Refresh Action:** A dedicated 1-click **Refresh** button in the object header fetches fresh object describes and Tooling API descriptions on demand (`forceRefresh: true`), updating local caches with a smooth spinner animation.
  * **Unified Collapsible Fields & Relationships:** Displays **Fields** and **Relationships** stacked in one view with always-collapsible headers, `(filtered/total)` match counts when searching/filtering, and clickable sortable column headers for both **Fields** and **Relationships** (`RELATIONSHIP NAME`, `CHILD OBJECT`, `FIELD`, `CASCADE DELETE`).
  * **Child Object Schema Navigation:** In the **Relationships** section, every child object row features a direct SmartSchema button (`LayoutTemplate` icon) next to the child sObject name for 1-click schema navigation, plus Setup links that resolve `DurableId` for custom objects and strip trailing `Id` for standard lookup fields.
  * **Dual Field Description & Help Text Tooltips:** Hovering any field label displays an enriched dual inspection popover showing both the official Salesforce **Description** (violet badge `#6366f1`) and **Help Text** (emerald badge `#10b981`). Works seamlessly for custom fields, standard fields, and managed package fields (e.g. `Apttus_Config2__AdjustedPrice__c`). Field type badges and hover tooltips also accurately distinguish **Formula** fields (including managed-package/protected formulas) from **Roll-Up Summary** fields, fetching rollup details lazily on hover.
  * **1-Click Object Manager Quick Navigation:** Each object tile features dedicated direct-link action buttons for **Details** (Overview), **Fields** (Fields & Relationships), and **Layouts** (Page Layouts) with custom context tooltips, prioritizing the object's `DurableId` already retrieved during describe/metadata calls without extra API requests.
  * **Relationship Inspector:** View Lookup, Master-Detail, and Child Relationships with cascade deletion rules.
  * **1-Click Query Generation:** Select field checkboxes to auto-generate a `SELECT` query and open it directly in SmartExport.

### 4.5 SmartSecurity (Access Analyzer)
* **Tab Theme Color:** Purple (`#8b5cf6`)
* **Purpose:** Audit Effective Access across Profiles and Permission Sets.
* **Key Features:**
  * **Permission Matrix:** Evaluated Object and Field-Level Security (FLS) permissions (Read, Edit, Create, Delete).
  * **Permission Set Breakdown:** Identifies exact Permission Sets and Profiles granting specific access.
  * **User Access Trace:** Resolves assigned users for any Permission Set or Profile.

### 4.6 SmartCode (Web IDE)
* **Tab Theme Color:** Indigo (`#6366f1`)
* **Purpose:** Lightweight development environment for server-side code execution and tooling.
* **Key Features:**
  * **Anonymous Apex Console:** Execute raw Apex scripts with a dedicated Execute button or `⌘ + Enter` / `⌘ + S`. Includes real-time compilation error highlighting and debug log viewer with log level filters.
  * **Persistent Notepad / Scratchpad:** Built-in multi-file notes and scratchpad with automatic local storage synchronization across sessions. Supports file renaming, downloads, and safe isolation from org deployments.
  * **Safe Note Deletion & Undo Recovery:** Deleting notes uses in-app confirmation toasts (cancelable with <kbd>Esc</kbd>). Upon deletion, an instant **Undo** toast pill enables full single-click recovery of the note and its contents.
  * **File Inspection & Editing:** Open Apex Classes, Triggers, LWCs, and Visualforce pages directly from search or sidebar without VS Code setup.
  * **Log Inspector:** Query and view recent `ApexLog` records with level filtering.

### 4.7 SmartLimits (Governor Limits Monitor)
* **Tab Theme Color:** Sky Blue (`#0ea5e9`)
* **Purpose:** Monitor Salesforce API limits, storage usage, and system governor quotas in real time with visual gauge bars.

### 4.8 SmartMatch (Deduplication Tool)
* **Tab Theme Color:** Deep Rose (`#be185d`)
* **Purpose:** Detect duplicate records using matching rules, compare field values side-by-side, and initiate record deduplication.

### 4.9 SmartMetadata (Deployment Engine — BETA)
* **Tab Theme Color:** Orange (`#f97316`)
* **Purpose:** Inter-org metadata packaging and deployment utility.
* **Key Features:**
  * **Dry-Run Validation:** Validate deployment packages against target orgs before committing changes.
  * **Apex Permission Handling:** Deploys field permissions via Apex Anonymous execution, eliminating profile label mismatches.
  * **Auto-Backup & Rollback:** Creates automatic pre-deployment backups for safe rollbacks.

---

## 5. In-Page Salesforce Page Tools

When navigating standard Salesforce pages in Chrome, SmartKit injects helper tools directly into the page:

1. **Inject API Names Overlay:** Scans the active Lightning page and displays small blue badges (`[Custom_Field__c]`) next to visible field labels on the screen.
2. **Setup QuickFind Navigation:** Command Palette (`⌘ + K`) deep-links directly to Setup items (e.g., *Company Info*, *Flows*, *Users*, *Profiles*), bypassing the native Setup search bar.
3. **Sidebar QuickView & Field Staging:** Click **QuickView** (or press `Enter` when the record row is focused) on any Salesforce record page to inspect and stage field edits in a slide-out drawer without leaving your current work. Includes native date/datetime editors, 1-click ID and value copy buttons, direct links to full SmartView, a clean filter for staged changes, **auto-load when navigating between records**, and **auto-refresh when the active record is saved on Salesforce**.
4. **Interactive Pull-String & Sleek Position Scrubber:** The SmartKit pull-string floating on the side of your Salesforce page can be dragged vertically to any desired height. Additionally, the User Menu contains a compact, standalone single-row position bar (10% to 90% vertical offset) that lets you click or drag-scrub the toggle position with fluid pointer capture, real-time cross-tab synchronization, and full light/dark theme contrast.
5. **Setup Quick Navigation & Lightning Header Controls:** On any Salesforce Lightning Setup page, SmartKit injects your configured quick-nav tabs (such as **Flows**, **Users**, **Profiles**, or custom links) directly after **Object Manager**, preceded by a subtle click-to-configure SmartKit icon. Open **User Menu → Settings → Setup Quick Nav → Configure** (or click the SmartKit icon in the Setup bar) to manage both **Setup Quick Nav** and **Lightning Header** quick buttons via side-by-side full-tile toggles, full-tile tab selection, drag-and-drop reordering, preset search, and custom links.
6. **Instant App Launcher & Lightning Header Quick Action Icon Buttons:** Adds a SmartKit-branded 9-dots waffle button beside Salesforce's App Launcher for cached (<5ms) spotlight search across **Apps** (`/lightning/app/{appId}`) and **All Items** (UI API `nav-items`, `/tabs`, and `TabDefinition`, with `/appMenu/AppSwitcher` and DOM fallbacks for non-admin users), styled using Salesforce's native SLDS theme variables (`--slds-g-color-accent-1`). On non-Setup pages, filled theme-colored icon buttons beside the Setup gear provide 1-click **Setup** (always shown), **Edit Object**, and **Edit Page** (record pages only, 0 extra API requests).
7. **Smart Org Login (Extension Popup & Login Page Quick-Picker):**
   * **Extension Toolbar Popup:** Click the **Salesforce SmartKit** extension icon in Chrome's toolbar to open **Smart Org Login** (`popup.html`), search saved orgs, navigate with `↑`/`↓`/`←`/`→` arrow keys, and launch any org in **New Tab (Login)**, **New Window**, or **Incognito Window** with 1 click—or click **Full App** to open the full workspace.
   * **Add / Manage Orgs & Groups:** Click **+ Add Org** to save credentials with **Prod/Dev**, **Sandbox**, or **Custom** login URLs, organize orgs into custom groups via `CustomPicklist` (with inline group rename and safe delete-or-move), or click **Use Current Org** to auto-fill Alias, Username, and Instance URL from the active logged-in Salesforce tab.
   * **Login Page Quick-Picker:** On Salesforce login pages (`login.salesforce.com`, `test.salesforce.com`, My Domain), a centered **Smart Org Login** modal appears automatically so you can log into any saved org in 1 click (or minimize it to a centered pill to type new credentials).
   * **Automatic Post-Login Save Prompt:** When you log into a new org manually using a Salesforce username and password, SmartKit shows a centered **Save Org Login?** prompt with a blurred backdrop so you can save it encrypted with one click.

---

## 6. Exhaustive Frequently Asked Questions (FAQs)

### General & Security

**Q1: Does SmartKit store my Salesforce data on external servers?**  
**A:** No. SmartKit operates 100% locally within your Chrome browser. Your session tokens, queries, and record data are transported directly between your machine and Salesforce's official servers. Zero data is sent to third-party servers.

**Q2: How does SmartKit authenticate into my Salesforce org?**  
**A:** For API tools, SmartKit uses Session Token Extraction (`sid` cookie) from your active Salesforce browser session. For **Smart Org Login**, any org credentials you choose to save (usernames, passwords, and optional security tokens) are encrypted locally in `chrome.storage.local` using Web Crypto **AES-GCM 256-bit** encryption and **SHA-256** username hashing—never sent to external servers.

**Q3: What happens when my Salesforce session expires?**  
**A:** If your Salesforce session times out due to inactivity, API requests will return 401 Unauthorized. Simply refresh your Salesforce browser tab or log back in to renew the active session.

---

### Navigation & Shortcuts

**Q4: How do I open the floating sidebar drawer on a Salesforce page?**  
**A:** Press `⌘ + Shift + K` (Mac) or `Ctrl + Shift + K` (Windows), or click the pull-string widget floating on the right edge of the screen.

**Q5: How do I switch master tabs using keyboard shortcuts?**  
**A:** Use **Level 1 Navigation**: `⌘ + Option + Shift + ↑` or `⌘ + Option + Shift + ↓` (`Ctrl + Alt + Shift + ↑ / ↓` on Windows) to cycle sequentially through master tabs (`SmartView` ↔ `SmartExport` ↔ `SmartImport` ↔ `SmartSchema` ↔ `SmartSecurity` ↔ `SmartCode` ↔ `SmartLimits` ↔ `SmartMatch` ↔ `SmartMetadata`).

**Q6: How do I cycle through open record tabs or query sub-tabs?**  
**A:** Use **Level 2 Navigation**: `⌘ + Option + Shift + ← / →` (`Ctrl + Alt + Shift + ← / →` on Windows). Active sub-tabs automatically scroll into view smoothly (`scrollIntoView`).

**Q7: How does the `Escape` (`Esc`) key work when multiple windows or modals are open?**  
**A:** SmartKit uses hierarchical `Esc` key handling:
* **1st `Esc` Press:** Closes the active open modal overlay (e.g. Keyboard Shortcuts modal, User Menu popup) FIRST.
* **2nd `Esc` Press:** Closes the sidebar drawer.

---

### Data & Query Operations

**Q8: Why does SmartExport flatten relationship queries like `SELECT Account.Name FROM Contact`?**  
**A:** Standard Salesforce API responses return nested JSON objects for parent fields. SmartExport flattens these into clean tabular columns (e.g., `Account.Name`) so data can be viewed and exported to CSV/Excel cleanly without JSON formatting clutter.

**Q9: Can I edit system fields like `CreatedDate` or Formula fields in SmartView?**  
**A:** No. Fields flagged as `updateable: false` by Salesforce's API (Formulas, System Dates, Auto-Numbers) are locked permanently in the UI to prevent API DML errors.

**Q10: How do I switch between connected Salesforce org accounts?**  
**A:** Click your profile picture avatar in the top-right header to open the User Menu (which also shows the installed extension version badge beside your name) and Multi-Org Account Switcher. Select any active connected org tab to switch contexts instantly in 0 milliseconds.

---
**Salesforce SmartKit v1.0.26** — Built with ❤️ for the Salesforce Community.  
Official Product Page: [https://kevinsuvagiya.vercel.app/products/salesforcesmartkit](https://kevinsuvagiya.vercel.app/products/salesforcesmartkit)

---

<!-- Source: SOQL_UserExperienceHelper.md -->
## SmartExport SOQL UX & Autocomplete Helper

Your builder is currently behaving like a token suggester, not a true SOQL-aware query engine.

The query:

```sql
SELECT Id, Name WHERE NULL = Name AND rating = 'Warm' AND createddate TODAY FROM Account
```

should never have been possible from the suggestion engine if the parser and clause-state machine were strict enough.

The main issue is:

> Your autocomplete is not enforcing SOQL grammar flow.

A world-class SOQL builder must:

* understand legal next tokens
* prevent impossible clauses
* enforce clause ordering
* understand condition structure
* understand field types deeply
* understand SOQL literals/functions completely

Below is the upgraded specification for fixing these UX and logic problems.

---

# 1. STRICT CLAUSE ORDER ENFORCEMENT

Your engine must NEVER suggest clauses out of valid SOQL order.

Correct order:

```text
SELECT
FROM
WHERE
GROUP BY
HAVING
ORDER BY
LIMIT
OFFSET
FOR
UPDATE
ALL ROWS
```

Meaning:

| Current Clause | Allowed Next Clauses                                           |
| -------------- | -------------------------------------------------------------- |
| SELECT         | FROM                                                           |
| FROM           | WHERE, GROUP BY, ORDER BY, LIMIT, OFFSET, FOR UPDATE, ALL ROWS |
| WHERE          | GROUP BY, ORDER BY, LIMIT, OFFSET                              |
| GROUP BY       | HAVING, ORDER BY, LIMIT                                        |
| HAVING         | ORDER BY, LIMIT                                                |
| ORDER BY       | LIMIT, OFFSET                                                  |
| LIMIT          | OFFSET                                                         |
| OFFSET         | FOR UPDATE                                                     |
| FOR UPDATE     | ALL ROWS                                                       |

---

# 2. NEVER SUGGEST WHERE BEFORE FROM

This was a major issue.

INVALID:

```sql
SELECT Id, Name WHERE
```

Your autocomplete must NOT show:

* WHERE
* ORDER BY
* GROUP BY
* LIMIT

until AFTER:

```sql
FROM ObjectName
```

is completed.

---

# 3. FIELD LIST MODE VS CLAUSE MODE

Your parser must know whether user is still inside field selection.

Example:

```sql
SELECT Id, Name, |
```

You are still in:

```text
FIELD_SELECTION_MODE
```

Allowed suggestions:

* fields
* functions
* relationship fields
* subqueries

NOT:

* WHERE
* ORDER BY
* GROUP BY

---

# 4. AUTO COMMA RULES

You mentioned:

> It was adding comma after WHERE.

This should NEVER happen.

Comma auto-addition should ONLY happen in:

| Context             | Add Comma? |
| ------------------- | ---------- |
| SELECT field list   | YES        |
| GROUP BY field list | YES        |
| ORDER BY field list | YES        |
| WHERE conditions    | NO         |
| HAVING conditions   | NO         |

---

# 5. CONDITION BUILDER STATE MACHINE

Your WHERE clause must follow a strict sequence.

Correct state flow:

```text
FIELD
→ OPERATOR
→ VALUE
→ LOGICAL OPERATOR
→ FIELD
```

NOT:

```text
FIELD
→ VALUE
→ RANDOM
→ CLAUSE
```

---

# 6. WHERE CLAUSE BEHAVIOR

# Step 1 — After WHERE

Example:

```sql
WHERE |
```

ONLY suggest:

* fields
* functions returning comparable values

NEVER:

* operators
* AND
* OR
* commas

---

# 7. AFTER FIELD IN WHERE

Example:

```sql
WHERE Rating |
```

Now suggest:

* operators valid for field type

Example for picklist:

```text
=
!=
IN
NOT IN
INCLUDES
EXCLUDES
```

---

# 8. AFTER OPERATOR

Example:

```sql
WHERE Rating = |
```

NOW suggest:

* values
* literals
* field-aware options

NOT:

* AND
* ORDER BY
* GROUP BY

until value exists.

---

# 9. AFTER VALUE

Example:

```sql
WHERE Rating = 'Warm' |
```

NOW suggest:

* AND
* OR
* GROUP BY
* ORDER BY
* LIMIT

---

# 10. NULL HANDLING FIX

You generated:

```sql
NULL = Name
```

This is invalid UX behavior.

Correct behavior:

When user selects NULL:

```sql
WHERE Name = NULL
```

or:

```sql
WHERE Name != NULL
```

Meaning:

* NULL is a VALUE suggestion
* never a FIELD suggestion

---

# 11. DATE/DATETIME INTELLIGENCE

This is where most builders fail.

You should support ALL Salesforce date literals.

---

# 12. COMPLETE DATE LITERAL SUPPORT

For Date fields:

Suggest ALL literals:

```text
TODAY
YESTERDAY
TOMORROW

LAST_WEEK
THIS_WEEK
NEXT_WEEK

LAST_MONTH
THIS_MONTH
NEXT_MONTH

LAST_90_DAYS
NEXT_90_DAYS

LAST_N_DAYS:n
NEXT_N_DAYS:n

LAST_QUARTER
THIS_QUARTER
NEXT_QUARTER

LAST_YEAR
THIS_YEAR
NEXT_YEAR

THIS_FISCAL_QUARTER
LAST_FISCAL_QUARTER
NEXT_FISCAL_QUARTER

THIS_FISCAL_YEAR
LAST_FISCAL_YEAR
NEXT_FISCAL_YEAR
```

---

# 13. DYNAMIC DATE LITERAL TEMPLATES

For parameterized literals:

Selecting:

```text
LAST_N_DAYS
```

should insert:

```sql
LAST_N_DAYS:30
```

with:

* `30` selected
* editable immediately

Same for:

* NEXT_N_DAYS
* LAST_N_WEEKS
* NEXT_N_MONTHS
  etc.

---

# 14. REAL DATE SUGGESTIONS

Besides literals, also suggest actual dates.

For Date:

```text
2026-05-10
2026-05-01
2026-01-01
```

For DateTime:

```text
2026-05-10T12:00:00Z
2026-05-10T00:00:00Z
NOW
```

This massively improves UX.

---

# 15. DATE FUNCTION SUPPORT

For date/dateTime fields, support functions:

```text
CALENDAR_MONTH()
CALENDAR_YEAR()
DAY_IN_MONTH()
DAY_IN_WEEK()
DAY_IN_YEAR()
HOUR_IN_DAY()
WEEK_IN_MONTH()
WEEK_IN_YEAR()
FISCAL_MONTH()
FISCAL_QUARTER()
FISCAL_YEAR()
```

Example:

```sql
WHERE CALENDAR_YEAR(CreatedDate) = 2026
```

Autocomplete should help build this structure.

---

# 16. DATE FUNCTION FLOW

Example:

User types:

```sql
WHERE CALENDAR_YEAR(
```

Now ONLY suggest:

* Date fields
* DateTime fields

After field:

```sql
CALENDAR_YEAR(CreatedDate)
```

suggest:

```text
=
!=
<
>
```

Then numeric values.

---

# 17. SMART VALUE INSERTION

# Text

Insert:

```sql
'Value'
```

# Number

Insert:

```sql
100
```

# Boolean

Insert:

```sql
true
```

# Date Literal

Insert:

```sql
TODAY
```

without quotes.

---

# 18. TYPE-AWARE QUOTE ENGINE

Your builder must understand:

| Type          | Quotes |
| ------------- | ------ |
| Text          | YES    |
| Email         | YES    |
| Phone         | YES    |
| URL           | YES    |
| Picklist      | YES    |
| MultiPicklist | YES    |
| Date Literal  | NO     |
| Number        | NO     |
| Boolean       | NO     |
| Currency      | NO     |
| Percent       | NO     |

---

# 19. PREVENT INVALID SYNTAX LIVE

As user types:

INVALID:

```sql
WHERE CreatedDate TODAY
```

Engine should detect:

* missing operator

and suggest:

```sql
WHERE CreatedDate = TODAY
```

---

# 20. OPERATOR AUTO INSERTION

For date literals, selecting TODAY after field should optionally auto-add operator.

User selects:

```text
TODAY
```

Builder transforms:

```sql
CreatedDate |
```

into:

```sql
CreatedDate = TODAY
```

This feels extremely intelligent.

---

# 21. CLAUSE EXIT LOGIC

After valid WHERE condition:

```sql
WHERE Rating = 'Warm'
```

Only now allow:

* GROUP BY
* ORDER BY
* LIMIT

---

# 22. GROUP BY RULE IMPROVEMENT

When aggregate function exists:

```sql
SELECT COUNT(Id), Industry
```

builder should immediately prioritize:

```text
GROUP BY
```

and warn if Industry isn't grouped.

---

# 23. ORDER BY IMPROVEMENT

After:

```sql
ORDER BY CreatedDate
```

auto-insert:

```sql
ORDER BY CreatedDate DESC
```

for Date/DateTime fields.

For text:

```sql
ASC
```

default.

---

# 24. FUNCTION SUGGESTION ENGINE

When typing:

```sql
SELECT |
```

Functions should be grouped:

```text
AGGREGATE FUNCTIONS
COUNT()
COUNT_DISTINCT()
SUM()
AVG()
MIN()
MAX()

DATE FUNCTIONS
CALENDAR_MONTH()
CALENDAR_YEAR()

GEO FUNCTIONS
DISTANCE()
GEOLOCATION()
```

---

# 25. FIELD TYPE SMARTNESS

Your engine should deeply understand field capabilities.

Metadata should include:

```ts
isFilterable
isSortable
isGroupable
isAggregatable
isCalculated
isExternalId
isNameField
isPolymorphic
referenceTo
relationshipName
soapType
```

---

# 26. SANITIZATION IMPROVEMENTS

Before execution:

---

# A. Fix Clause Order

Transform:

```sql
SELECT Id WHERE Name = 'Test' FROM Account
```

into:

```sql
SELECT Id FROM Account WHERE Name = 'Test'
```

if safely repairable.

---

# B. Remove Dangling Keywords

Fix:

```sql
WHERE Name =
```

by:

* warning user
* not executing

---

# C. Remove Duplicate Logical Operators

Fix:

```sql
AND AND
OR OR
```

---

# D. Auto Capitalize Object/Field Names Properly

```sql
account → Account
createddate → CreatedDate
```

using metadata.

---

# E. Normalize Functions

```sql
count(id)
```

→

```sql
COUNT(Id)
```

---

# 27. LIVE QUERY VALIDATION

Show inline warnings BEFORE execution.

Example:

```text
Expected operator after field.
Expected value after operator.
GROUP BY required for non-aggregated field.
Unknown field: creatdDate
```

---

# 28. UX IMPROVEMENTS THAT FEEL "MAGICAL"

# A. Ghost Suggestions

Inline faded completion:

```sql
SELECT Id FR
          OM
```

---

# B. Smart Snippets

Typing:

```text
date
```

can suggest:

```sql
CreatedDate = TODAY
```

---

# C. Context Labels

Show:

```text
Industry
Picklist • Filterable • Groupable
```

---

# D. Explain Suggestions

Hover:

```text
LAST_N_DAYS:30
Records from previous 30 days
```

---

# 29. MOST IMPORTANT RULE

Your autocomplete engine should NEVER behave like:

> "Here are all SOQL keywords."

It should behave like:

> "Given this exact cursor position, grammar state, object metadata, field type, and previous tokens — these are the ONLY valid next steps."

That distinction is what separates:

* basic autocomplete
  from
* an enterprise-grade SOQL intelligence engine.

---

<!-- Source: Resources & Files/Project Documentation/04_User_Guide.md -->
## Supplemental User Guide Notes

# Salesforce SmartKit — Complete User Guide & FAQs Manual

> **Version 1.0.24** — Official Product & User Documentation  
> **Official Website:** [Salesforce SmartKit](https://kevinsuvagiya.vercel.app/products/salesforcesmartkit)

---

## 📖 Table of Contents
1. [Overview & Access Modes](#1-overview--access-modes)
2. [Installation & Session Setup](#2-installation--session-setup)
3. [Master Navigation & Keyboard Shortcuts](#3-master-navigation--keyboard-shortcuts)
4. [Detailed Tool Feature Manuals](#4-detailed-tool-feature-manuals)
   - [4.1 SmartView (Record Inspector)](#41-smartview-record-inspector)
   - [4.2 SmartExport (SOQL Query IDE)](#42-smartexport-soql-query-ide)
   - [4.3 SmartImport (Data Loader)](#43-smartimport-data-loader)
   - [4.4 SmartSchema (Metadata Browser)](#44-smartschema-metadata-browser)
   - [4.5 SmartSecurity (Access Analyzer)](#45-smartsecurity-access-analyzer)
   - [4.6 SmartCode (Web IDE)](#46-smartcode-web-ide)
   - [4.7 SmartLimits (Governor Limits Monitor)](#47-smartlimits-governor-limits-monitor)
   - [4.8 SmartMatch (Deduplication & Compare)](#48-smartmatch-deduplication--compare)
   - [4.9 SmartMetadata (Deployment Engine — BETA)](#49-smartmetadata-deployment-engine--beta)
5. [In-Page Salesforce Page Tools](#5-in-page-salesforce-page-tools)
6. [Exhaustive Frequently Asked Questions (FAQs)](#6-exhaustive-frequently-asked-questions-faqs)

---

## 1. Overview & Access Modes

Salesforce SmartKit is an all-in-one productivity command center built for Salesforce Administrators, Developers, Architects, and Consultants. It integrates directly into your browser workflow to eliminate setup search fatigue, speed up data operations, and streamline code execution.

### Three Flexible Access Modes:
1. **In-Page Floating Sidebar Drawer:** Glides open natively on any Salesforce tab (`*.lightning.force.com`, `*.my.salesforce.com`, `*.salesforce-setup.com`) by clicking the pull-string widget or pressing `⌘ + Shift + K` / `Ctrl + Shift + K`.
2. **Chrome Side Panel:** Pins vertically alongside your main browser window for non-intrusive, side-by-side multitasking.
3. **Full Extension Application Tab:** Renders in a full-screen application window (`chrome-extension://.../index.html`) featuring full Monaco editor capabilities and multi-tab workspaces.

---

## 2. Installation & Session Setup

### 2.1 Installation
* **Chrome Web Store:** Search for **Salesforce SmartKit** and click **Add to Chrome**.
* **Developer Unpacked Mode:**
  1. Open `chrome://extensions/` in Google Chrome.
  2. Enable **Developer mode** (toggle top-right).
  3. Click **Load unpacked** and select the extension build folder (`dist/`).

### 2.2 Instant 0ms Session Connection
SmartKit uses zero-configuration **Session Token Extraction**. You do not need to configure OAuth apps, connected apps, or security tokens.
1. Log into your Salesforce org in any standard Chrome tab.
2. Open SmartKit (via toolbar icon, sidebar pull-string, or shortcut).
3. **0ms Instant Load:** SmartKit instantly extracts your active session cookie (`sid`), hydrates your user profile and org info on frame 1 (0 ms delay), and bypasses any loading spinners.
4. Background discovery (`triggerDiscovery`) populates multi-org session options quietly in the user menu.

### 2.3 Multi-Org Account Switcher & Interactive Settings
Click your profile avatar in the top-right header to open the Multi-Org Switcher and Settings menu. On hover, the user avatar smoothly morphs into a rotating Settings gear icon (`90deg`), scaling gently with an accent glow. SmartKit automatically detects all active Salesforce tabs open across your browser windows (Production, Sandboxes, Developer Orgs). Clicking any account switches the active context instantly without a page reload.

Inside **Settings**, SmartKit also provides a dynamic **API Version** selector (using our custom upward-opening `CustomPicklist`):
* **Once-Per-Day Discovery:** Automatically queries `GET /services/data/` once per day to discover available REST API versions for your org.
* **Latest (Auto) Default:** Defaults to **Latest (Auto)** with zero static version numbers, automatically using your org's newest release.
* **Upgrade Prompt:** If you pin an older version and a newer release is detected on the org, an in-app confirmation toast prompts you to upgrade to latest.

---

## 3. Master Navigation & Keyboard Shortcuts

SmartKit features a 2-level keyboard navigation system designed for maximum hands-on-keyboard speed.

### Global & App Keyboard Shortcuts

| Shortcut | Action | Scope | Description |
| :--- | :--- | :--- | :--- |
| `⌘ + K` / `Ctrl + K` | Primary Toggle Sidebar / Open Palette | Salesforce Tab / Global | Instantly toggles the floating in-page SmartKit sidebar drawer across active Salesforce tabs, or launches the global Command Palette. |
| `⌘ + Shift + K` / `Ctrl + Shift + K` | Secondary Toggle SmartKit Sidebar | Salesforce Tab | Alternative toggle to open or close the floating in-page sidebar drawer. |
| `⌘ + Option + Shift + ↑ / ↓` / `Ctrl + Alt + Shift + ↑ / ↓` | Level 1: Master App Navigation | App / Sidebar | Cycles through master tabs (`SmartView` ↔ `SmartExport` ↔ `SmartImport` ↔ `SmartSchema` ↔ `SmartSecurity` ↔ `SmartCode` ↔ `SmartLimits` ↔ `SmartMatch` ↔ `SmartMetadata`). |
| `⌘ + Option + Shift + ← / →` / `Ctrl + Alt + Shift + ← / →` | Level 2: In-Tab Sub-Navigation | SmartView / SmartExport | Cycles through open record sub-tabs in SmartView or open query sub-tabs in SmartExport. |
| `⌘ + Option + Shift + N` / `Ctrl + Alt + Shift + N` | Open New Sub-Tab | SmartView / SmartExport | Opens a new record input in SmartView or a new query tab in SmartExport. |
| `⌘ + Option + Shift + C` / `Ctrl + Alt + Shift + C` | Close Current Sub-Tab | SmartView / SmartExport / SmartDev | Closes active sub-tab (prompts confirmation if unsaved edits exist, or closes with Undo toast). |
| `⌘ + S` / `Ctrl + S` | Save / Execute Action | SmartView / SmartCode | In SmartView: Commits modified record fields to Salesforce. In SmartCode: Executes Anonymous Apex, saves local note, or initiates metadata deployment. |
| `⌘ + Enter` / `Ctrl + Enter` | Run Query / Run Apex | SmartExport / SmartCode | Executes the active SOQL query or Anonymous Apex script. |
| `Double-Click` | Quick-edit Cell / Tab Title / Select Header Field | SmartView / SmartExport | Unlocks inline cell editing, renames a sub-query tab, or selects a column header field name in SmartExport without triggering sorting. |
| `Esc` | Hierarchical Dismissal / Cancel Confirm | Global / Toast | Cancels in-app confirmation toasts; closes active modal/dialog (e.g. Shortcuts modal / User Menu); closes sidebar drawer. |

---

## 4. Detailed Tool Feature Manuals

### 4.1 SmartView (Record Inspector)
* **Tab Theme Color:** Rose Coral (`#f43f5e`)
* **Purpose:** Inspect and edit any Salesforce record on the fly bypassing Lightning page layouts.
* **Key Features:**
  * **Targeted Object Search & Sidebar:** Filter record search strictly to specific standard and custom objects using the in-tab left sidebar. Includes full keyboard navigation (`ArrowDown` to enter, `↑`/`↓` to cycle with auto-scroll, `Enter`/`Space` to toggle).
  * **Rapid Continuous Search:** Toggling an object automatically highlights and selects all text in the search input (`select()`) so typing the next search term immediately overwrites it without manual deletion.
  * **Parent / Related Record Hover Previews:** Hovering over any relationship or parent record ID opens an instant preview popup displaying object label, ID, and primary fields without opening a new tab. Features clean outside-click dismissal.
  * **Multi-Tab Record Sessions:** Open multiple records simultaneously in separate sub-tabs. Switch tabs using `⌘ + Option + Shift + ← / →`. Active sub-tabs feature `#f43f5e` indicators and auto `scrollIntoView`.
  * **Quick Actions:** Developer-focused "Show API Names" is positioned directly before "Object Setup" for instant field inspection.
  * **Inline Editing (SmartEdit):** Double-click any field value to edit. Picklists render custom lookup pickers with fuzzy search.
  * **Field Filter Chips:** Filter record fields by *All Fields*, *Custom Fields (`__c`)*, *Populated Only*, *System Fields*, or *Edited Fields*.
  * **Hover Intelligence:** Hover field labels to inspect developer API names, field types, formula expressions, and custom help text.
  * **Unified Fields & Relationships Tab:** Displays **Fields** and **Relationships** in one collapsible stacked view with `(filtered/total)` counts and unified search across labels, API names, relationships, and compound/object values (e.g., `BillingAddress`).
  * **Compare Records Tab & Sidebar Staging:** Compare two records of the same object side-by-side (`All`, `Differences`, `Matches`, `Populated Only`, `Custom (__c)` filters, `Swap A ↔ B`, same-object `Open Tabs`, live search, and field/value filtering), or stage 2 same-object records from the in-page Sidebar to open **Compare** automatically.
  * **Object Manager Setup Link:** External link icons open the exact object or field definition in Salesforce Setup Object Manager (resolving `DurableId` for custom objects and stripping trailing `Id` on standard lookup fields).

### 4.2 SmartExport (SOQL Query IDE)
* **Tab Theme Color:** Emerald Green (`#10b981`)
* **Purpose:** Professional SOQL query editor and data execution environment.
* **Key Features:**
  * **Monaco SOQL Editor:** Syntax highlighting, auto-formatting, and intelligent autocomplete for `SELECT`, `FROM`, standard keywords, Object API Names, and Field API Names. Automatically positions the cursor at the end of the query when opening or loading queries.
  * **Multi-Tab Query Workspaces:** Manage multiple queries in separate sub-tabs (`Query 1`, `Query 2`). Rename tabs with a double-click. Level 2 keyboard navigation (`⌘ + Option + Shift + ← / →`) automatically scrolls active sub-tabs into view smoothly (`scrollIntoView`).
  * **3-Way Column Sorting & Header Selection:** Dedicated **Columns** toggle button cycles column order through **Query** → **A-Z** → **Z-A**. Double-clicking any column header's field name selects the field name text without triggering row sorting.
  * **Composite API Chunking:** Automatically handles queries returning over 2,000+ records via Composite API batching without hitting browser memory limits.
  * **Export to CSV / Excel:** One-click data export with automatic flattening of parent relationship queries (e.g., `Account.Owner.Name`).
  * **Query History & Bookmarks:** Automatically logs executed queries and lets you bookmark favorite SOQL snippets.

### 4.3 SmartImport (Data Loader)
* **Tab Theme Color:** Amber Orange (`#f59e0b`)
* **Purpose:** Client-side bulk data loader for CSV, XLSX, and JSON files without Data Loader installation.
* **Key Features:**
  * **Smart Mapping:** Automatically matches file headers against target object field API names and labels.
  * **Operations Supported:** `INSERT`, `UPDATE`, `UPSERT`, and `DELETE`.
  * **True Null Data Integrity:** Strictly preserves empty and null cell values in numeric (`int`, `double`, `currency`, `percent`), reference, and date columns. Fields are omitted on create (preserving schema defaults) and explicitly set to `null` on updates/upserts, preventing unintentional default conversion to `0` or `false`.
  * **High-Speed Batching:** Uses SObject Collections REST API (`/composite/sobjects`), processing up to 200 records per HTTP payload.
  * **Error Reporting:** Generates downloadable row-by-row error logs showing specific validation rule failures.

### 4.4 SmartSchema (Metadata Browser)
* **Tab Theme Color:** Cyan (`#06b6d4`)
* **Purpose:** Browse sObjects, custom fields, picklists, and child relationships without loading slow Setup pages.
* **Key Features:**
  * **High-Speed Progressive Windowed Rendering:** Effortlessly scales to orgs with 3,500+ sObjects using lazy chunked rendering (80 initial + 60 on scroll) and memoized filtering with instantaneous (<5ms) search feedback.
  * **1-Click Object Manager Quick Navigation:** Each object tile features dedicated direct-link action buttons for **Details** (Overview), **Fields** (Fields & Relationships), and **Layouts** (Page Layouts) opening adjacent tabs with custom context tooltips, prioritizing the object's `DurableId` already retrieved during describe/metadata calls without extra API requests.
  * **Unified Collapsible Fields & Relationships:** Displays **Fields** and **Relationships** stacked in a single view with always-collapsible section headers, `(filtered/total)` match counts, and clickable sortable columns for both **Fields** and **Relationships**.
  * **Relationship Inspector:** View Lookup, Master-Detail, and Child Relationships with cascade deletion rules, 1-click SmartSchema child navigation, and Setup Object Manager links.
  * **1-Click Query Generation:** Select field checkboxes to auto-generate a `SELECT` query and open it directly in SmartExport.

### 4.5 SmartSecurity (Access Analyzer)
* **Tab Theme Color:** Purple (`#8b5cf6`)
* **Purpose:** Audit Effective Access across Profiles and Permission Sets.
* **Key Features:**
  * **Permission Matrix:** Evaluated Object and Field-Level Security (FLS) permissions (Read, Edit, Create, Delete).
  * **Permission Set Breakdown:** Identifies exact Permission Sets and Profiles granting specific access.
  * **User Access Trace:** Resolves assigned users for any Permission Set or Profile.

### 4.6 SmartCode (Web IDE)
* **Tab Theme Color:** Indigo (`#6366f1`)
* **Purpose:** Lightweight development environment for server-side code execution and tooling.
* **Key Features:**
  * **Anonymous Apex Console:** Execute raw Apex scripts with a dedicated Execute button or `⌘ + Enter` / `⌘ + S`. Includes real-time compilation error highlighting and debug log viewer with log level filters.
  * **Persistent Notepad / Scratchpad:** Built-in multi-file notes and scratchpad with automatic local storage synchronization across sessions (`smartkit_notepad_files`). Supports file renaming, downloads, and safe isolation from org deployments.
  * **Safe Note Deletion & Undo Recovery:** Deleting notes triggers an in-app confirmation toast (cancelable with <kbd>Esc</kbd>). Upon deletion, an instant **Undo** toast pill enables full single-click recovery of the note and its contents.
  * **Standardized Action Buttons:** Uniform button dimensions, responsive styling, and descriptive context tooltips.
  * **File Inspection & Editing:** Open Apex Classes, Triggers, LWCs, and Visualforce pages directly from search or sidebar without VS Code setup.
  * **Log Inspector:** Query and view recent `ApexLog` records with level filtering.

### 4.7 SmartLimits (Governor Limits Monitor)
* **Tab Theme Color:** Sky Blue (`#0ea5e9`)
* **Purpose:** Monitor Salesforce API limits, storage usage, and system governor quotas in real time with visual gauge bars.

### 4.8 SmartMatch (Deduplication Tool)
* **Tab Theme Color:** Deep Rose (`#be185d`)
* **Purpose:** Detect duplicate records using matching rules, compare field values side-by-side, and initiate record deduplication.

### 4.9 SmartMetadata (Deployment Engine — BETA)
* **Tab Theme Color:** Orange (`#f97316`)
* **Purpose:** Inter-org metadata packaging and deployment utility.
* **Key Features:**
  * **Dry-Run Validation:** Validate deployment packages against target orgs before committing changes.
  * **Apex Permission Handling:** Deploys field permissions via Apex Anonymous execution, eliminating profile label mismatches.
  * **Auto-Backup & Rollback:** Creates automatic pre-deployment backups for safe rollbacks.

---

## 5. In-Page Salesforce Page Tools

When navigating standard Salesforce pages in Chrome, SmartKit injects helper tools directly into the page:

1. **Inject API Names Overlay:** Scans the active Lightning page and displays small blue badges (`[Custom_Field__c]`) next to visible field labels on the screen.
2. **Setup QuickFind Navigation:** Command Palette (`⌘ + K`) deep-links directly to Setup items (e.g., *Company Info*, *Flows*, *Users*, *Profiles*), bypassing the native Setup search bar.
3. **Setup Quick Navigation Menus:** Injects customizable quick-access tabs directly after **Object Manager** in Salesforce Lightning Setup, preceded by a subtle click-to-configure SmartKit icon. Supports Setup presets, custom label + link entries, drag-and-drop reordering, smooth horizontal scroll indicators, and persistent `chrome.storage.local` storage across all future Setup sessions.
4. **Instant App Launcher & Lightning Header Quick Action Icon Buttons:** Adds a SmartKit-branded 9-dots spotlight launcher beside Salesforce's App Launcher to search **Apps** and **All Items (Tabs)** from cache, plus icon-only **Setup**, **Edit Page**, and **Edit Object** buttons beside the Setup gear.
5. **Smart Org Login (Extension Popup & Login Page Quick-Picker):**
   * **Extension Toolbar Popup:** Click the **Salesforce SmartKit** extension icon in Chrome's toolbar to open **Smart Org Login** (`popup.html`), search saved orgs, navigate with `↑`/`↓`/`←`/`→` arrow keys, and launch any org in **New Tab (Login)**, **New Window**, or **Incognito Window** with 1 click—or click **Full App** to open the full workspace.
   * **Add / Manage Orgs & Groups:** Click **+ Add Org** to save credentials with **Prod/Dev**, **Sandbox**, or **Custom** login URLs, organize orgs into custom groups via `CustomPicklist` (with inline group rename and safe delete-or-move), or click **Use Current Org** to auto-fill Alias, Username, and Instance URL from the active logged-in Salesforce tab.
   * **Login Page Quick-Picker:** On Salesforce login pages (`login.salesforce.com`, `test.salesforce.com`, My Domain), a centered **Smart Org Login** modal appears automatically so you can log into any saved org in 1 click (or minimize it to a centered pill to type new credentials).
   * **Automatic Post-Login Save Prompt:** When you log into a new org manually using a Salesforce username and password, SmartKit shows a centered **Save Org Login?** prompt with a blurred backdrop so you can save it encrypted with one click.

---

## 6. Exhaustive Frequently Asked Questions (FAQs)

### General & Security

**Q1: Does SmartKit store my Salesforce data on external servers?**  
**A:** No. SmartKit operates 100% locally within your Chrome browser. Your session tokens, queries, and record data are transported directly between your machine and Salesforce's official servers. Zero data is sent to third-party servers.

**Q2: How does SmartKit authenticate into my Salesforce org?**  
**A:** For API tools, SmartKit uses Session Token Extraction (`sid` cookie) from your active Salesforce browser session. For **Smart Org Login**, any org credentials you choose to save (usernames, passwords, and optional security tokens) are encrypted locally in `chrome.storage.local` using Web Crypto **AES-GCM 256-bit** encryption and **SHA-256** username hashing—never sent to external servers.

**Q3: What happens when my Salesforce session expires?**  
**A:** If your Salesforce session times out due to inactivity, API requests will return 401 Unauthorized. Simply refresh your Salesforce browser tab or log back in to renew the active session.

---

### Navigation & Shortcuts

**Q4: How do I open the floating sidebar drawer on a Salesforce page?**  
**A:** Press `⌘ + Shift + K` (Mac) or `Ctrl + Shift + K` (Windows), or click the pull-string widget floating on the right edge of the screen.

**Q5: How do I switch master tabs using keyboard shortcuts?**  
**A:** Use **Level 1 Navigation**: `⌘ + Option + Shift + ↑` or `⌘ + Option + Shift + ↓` (`Ctrl + Alt + Shift + ↑ / ↓` on Windows) to cycle sequentially through master tabs (`SmartView` ↔ `SmartExport` ↔ `SmartImport` ↔ `SmartSchema` ↔ `SmartSecurity` ↔ `SmartCode` ↔ `SmartLimits` ↔ `SmartMatch` ↔ `SmartMetadata`).

**Q6: How do I cycle through open record tabs or query sub-tabs?**  
**A:** Use **Level 2 Navigation**: `⌘ + Option + Shift + ← / →` (`Ctrl + Alt + Shift + ← / →` on Windows). Active sub-tabs automatically scroll into view smoothly (`scrollIntoView`).

**Q7: How does the `Escape` (`Esc`) key work when multiple windows or modals are open?**  
**A:** SmartKit uses hierarchical `Esc` key handling:
* **1st `Esc` Press:** Closes the active open modal overlay (e.g. Keyboard Shortcuts modal, User Menu popup) FIRST.
* **2nd `Esc` Press:** Closes the sidebar drawer.

---

### Data & Query Operations

**Q8: Why does SmartExport flatten relationship queries like `SELECT Account.Name FROM Contact`?**  
**A:** Standard Salesforce API responses return nested JSON objects for parent fields. SmartExport flattens these into clean tabular columns (e.g., `Account.Name`) so data can be viewed and exported to CSV/Excel cleanly without JSON formatting clutter.

**Q9: Can I edit system fields like `CreatedDate` or Formula fields in SmartView?**  
**A:** No. Fields flagged as `updateable: false` by Salesforce's API (Formulas, System Dates, Auto-Numbers) are locked permanently in the UI to prevent API DML errors.

**Q10: How do I switch between connected Salesforce org accounts?**  
**A:** Click your profile picture avatar in the top-right header to open the User Menu (which also displays the installed extension version badge beside your name) and Multi-Org Account Switcher. Select any active connected org tab to switch contexts instantly in 0 milliseconds.

---
**Salesforce SmartKit v1.0.26** — Built with ❤️ for the Salesforce Community.  
Official Product Page: [https://kevinsuvagiya.vercel.app/products/salesforcesmartkit](https://kevinsuvagiya.vercel.app/products/salesforcesmartkit)
