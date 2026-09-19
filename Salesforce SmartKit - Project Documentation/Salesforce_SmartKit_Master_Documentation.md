# Salesforce SmartKit - Master Technical Documentation

> **Current Version:** 1.0.21  
> **Last Updated:** September 20, 2026  

This document serves as the exhaustive, single source of truth for the **Salesforce SmartKit** Chrome Extension project. It is designed to be accessible to a new developer taking over the project while providing deep technical details about architecture, data flow, component structures, API interactions, and user interface features. 

---

## 1. Project Overview & Architecture

### High-Level Summary
Salesforce SmartKit is a Chrome Extension (Manifest V3) designed to significantly boost the productivity of Salesforce Administrators, Developers, and Consultants. It bridges the gap between the standard Salesforce UI and advanced metadata/API tools by injecting a sidebar directly into Salesforce tabs and providing a full-screen application view.

### Tech Stack
- **Framework:** React 19 + Vite
- **Styling:** Vanilla CSS + inline styles (minimal external dependencies, ensuring isolation)
- **Icons:** `lucide-react`
- **Code Editor:** Monaco Editor (used in the SOQL `DataTab` / `SmartExport` and Apex `DevTab` / `SmartCode`)
- **Virtualization:** `@tanstack/react-virtual`
- **Extension Architecture:** Manifest V3 (Service Worker, Content Script, Side Panel, Standalone Page)

### Core Extension Architecture

The extension is composed of three primary runtimes:

1. **Background Service Worker (`src/background.ts`)**
   - **Responsibility:** Session discovery, API request proxying, tab management.
   - **Session Discovery (`getSalesforceSession`):** Dynamically finds active Salesforce sessions by intercepting the `sid` cookie across open browser tabs. Converts varying Lightning/Visualforce domains (e.g., `org.lightning.force.com`) to their My Domain API equivalents (`org.my.salesforce.com`) using `toApiDomain`. 
   - **API Proxy (`sfApiFetch`):** Acts as a CORS bypass. Content scripts and the standalone App send `sfApiFetch` messages to the background script, which attaches the `Authorization: Bearer <sid>` header and executes `fetch()`. Parses Salesforce JSON error arrays gracefully.
   - **Tab Management (`openFullApp`):** Ensures clicking "Open Full App" reuses an existing tab if the user/org matches, rather than spawning duplicates.

2. **Content Script (`src/content/index.tsx`)**
   - **Responsibility:** Injects the SmartKit sidebar and "pull-string" toggle into all `.force.com`, `.salesforce.com`, and `.salesforce-setup.com` web pages.
   - **UI Injection:** Renders a floating container with `z-index: 2147483646` to float above Salesforce's UI.
   - **API Names Overlay (`injectApiNames`):** A DOM polling function (`setInterval` every 1500ms) that scans the Salesforce DOM for field labels and injects a small blue badge (e.g., `[Custom_Field__c]`). Maps visible UI labels against the object's `describe` metadata.
   - **User Session Switcher:** Reads the current page's `sid` cookie and matches it against all discovered sessions to determine active user context. Provides a UI to switch between orgs/users.

3. **Standalone App / Side Panel (`src/App.tsx`)**
   - **Responsibility:** Renders the primary workspace containing all major feature tabs.
   - **Routing:** Uses URL Hash fragments (`#tab=records&id=...`) to persist navigation state.
   - **0ms Instant Session Initialization (`fastInitialize`):** Retrieves the active session context from transferred hash params, `chrome.storage.local`, or `sessionStorage`. Hydrates `apiClient`, `session`, `currentUserInfo`, and `orgInfo` **instantly on frame 1 (0ms delay)** without blocking UI on network discovery. Background session validation (`triggerDiscovery`) populates multi-org account switcher options quietly.

---

## 2. Deep Dive: Core Features & Components

### 2.1 SmartView (Record Tab)
**File:** `src/components/SmartRecordTab.tsx`
- **Purpose:** Developer-centric interface for viewing, editing, and analyzing Salesforce records with multi-tab support.
- **Level 2 Navigation:** Cycle through open record tabs using `Cmd/Ctrl + Option/Alt + Shift + ← / →`. Active sub-tabs feature matching theme color indicators (`#f43f5e`) and auto `scrollIntoView`.
- **Editing Mechanics:** Standard fields render text inputs; picklists render custom lookup components (`Picklists.tsx`). Edits are batched and committed via `PATCH` (`api.updateRecord`).

### 2.2 SmartExport (Data Tab)
**File:** `src/components/SmartExportTab.tsx`
- **Purpose:** Full-featured SOQL editor and data execution environment.
- **Editor:** Uses `@monaco-editor/react` with custom SOQL autocomplete for `SELECT`, `FROM`, standard keywords, Object API Names, and Field API Names.
- **Multi-Tab & Scroll-Into-View:** Supports multiple query tabs. Level 2 keyboard navigation (`Cmd/Ctrl + Option/Alt + Shift + ← / →`) automatically scrolls the active query tab into view smoothly (`scrollIntoView({ behavior: 'smooth', inline: 'center' })`). Sub-tab indicator uses `#10b981`.
- **Execution & Export:** Supports Composite API batching for large result sets and instant CSV/Excel export.

### 2.3 SmartImport (Import Tab)
**File:** `src/components/SmartImportTab.tsx`
- **Purpose:** Fast client-side CSV/Excel/JSON data loading with automated field mapping and SObject Collections API batching (`/composite/sobjects`).

### 2.4 SmartSchema (Schema Tab)
**File:** `src/components/SmartSchemaTab.tsx`
- **Purpose:** Inspect database architecture without navigating through Setup UI. Shows fields, required attributes, unique constraints, picklists, and child relationships.

### 2.5 SmartSecurity (Permissions Tab)
**File:** `src/components/SmartPermissionsTab.tsx`
- **Purpose:** Rapidly audit field-level and object-level security access across Profiles and Permission Sets with assigned user resolution.

### 2.6 SmartCode (Dev Tab)
**File:** `src/components/SmartDevTab.tsx`
- **Purpose:** Execute Anonymous Apex, query Tooling API objects, inspect execution debug logs, and directly edit Apex Classes, Triggers, LWCs, and Visualforce pages.

### 2.7 SmartLimits (Limits Tab)
**File:** `src/components/SmartLimitsTab.tsx`
- **Purpose:** Real-time monitoring and visualization of Salesforce API and governor limits.

### 2.8 SmartMatch (Match Tab)
**File:** `src/components/SmartMatchTab.tsx`
- **Purpose:** Detect duplicate records and compare field values side-by-side for deduplication.

### 2.9 SmartMetadata (Metadata Tab — BETA)
**File:** `src/components/SmartMetadataTab.tsx`
- **Purpose:** Package and deploy metadata (custom fields, objects, Apex classes, triggers, LWCs, layouts) between orgs with dry-run validation, Apex-based field permission handling, auto-backup, and rollback.

---

## 3. Global Utilities & Keyboard Navigation

### 3.1 Global Keyboard Shortcuts

| Shortcut | Action | Scope |
| :--- | :--- | :--- |
| `⌘ + K` / `Ctrl + K` | Open SmartSearch Command Palette | Global |
| `⌘ + Shift + K` / `Ctrl + Shift + K` | Toggle SmartKit Sidebar on Salesforce Tab | Salesforce Page |
| `⌘ + Option + Shift + ↑ / ↓` / `Ctrl + Alt + Shift + ↑ / ↓` | Level 1: Master App Navigation (Switch Main Tabs) | App / Sidebar |
| `⌘ + Option + Shift + ← / →` / `Ctrl + Alt + Shift + ← / →` | Level 2: In-Tab Sub-Navigation (Switch Records / Queries) | SmartView / SmartExport |
| `⌘ + S` / `Ctrl + S` | Save Record Edits in SmartView | SmartView |
| `⌘ + Enter` / `Ctrl + Enter` | Execute SOQL Query / Run Anonymous Apex | SmartExport / SmartCode |
| `Double-Click` | Quick-edit Cell or Tab Title | SmartView / SmartExport |
| `Esc` | Hierarchical close (1st: Close modal/dialog, 2nd: Close sidebar) | Global |

### 3.2 SmartSearch Engine (`src/hooks/useSmartSearch.ts`)
Debounced search engine powering the sidebar search and `CommandPalette`:
- **Static Search:** Matches `QUICKFIND_ITEMS` and `SMARTKIT_TOOLS` in `src/constants.ts`.
- **Live Metadata Search:** Queries `User`, `Profile`, `PermissionSet`, `Group`, `LightningComponentBundle`, `EntityDefinition`, `ApexClass`, `ApexTrigger`, and `ApexPage`.

### 3.3 Redirection Utilities (`src/utils/redirection.ts`)
Resolves internal Durable IDs (`00N...`) via Tooling API to navigate directly to field definitions in Setup Object Manager.

---

## 4. Design System & Theme Architecture

Salesforce SmartKit is engineered with a **dual-theme design architecture** supporting both **Dark Theme (`:root`)** and **Light / White Theme (`:root.light-theme`)**. 

### 4.1 Side-by-Side Theme Design Tokens

| Token / Purpose | CSS Variable | Dark Theme Default | Light / White Theme |
| :--- | :--- | :--- | :--- |
| **Main App Canvas** | `--bg-primary` | `#0a0e1a` | `#f1f5f9` |
| **Card & Container Surface** | `--bg-surface` | `#0f172a` | `#ffffff` |
| **Glass Card Translucent BG** | `--bg-card` | `rgba(30, 41, 59, 0.7)` | `rgba(255, 255, 255, 0.85)` |
| **Hover State Highlight** | `--bg-item-hover` | `rgba(255, 255, 255, 0.05)` | `rgba(0, 0, 0, 0.04)` |
| **Form Inputs & Search** | `--bg-input` | `#0f172a` | `#ffffff` |
| **Elevated Surface (Modals/Drawers)** | `--bg-elevated` | `#1e293b` | `#ffffff` |
| **Heading Text** | `--text-heading` | `#ffffff` | `#0f172a` |
| **Primary Body Text** | `--text-primary` | `#f1f5f9` | `#1e293b` |
| **Secondary Body Text** | `--text-secondary` | `#cbd5e1` | `#334155` |
| **Muted / Timestamp Text** | `--text-muted` | `#64748b` | `#64748b` |
| **Primary Brand Accent** | `--accent` | `#6366f1` | `#4f46e5` |
| **Accent Hover State** | `--accent-hover` | `#818cf8` | `#6366f1` |
| **Standard Card Border** | `--border-color` | `rgba(255, 255, 255, 0.08)` | `rgba(0, 0, 0, 0.08)` |
| **Input / Focus Border** | `--border-input` | `#334155` | `#cbd5e1` |
| **Elevated Header Line** | `--border-elevated` | `#334155` | `#e2e8f0` |

### 4.2 Feature Module Signature Accents

| Workspace Module | Signature Accent HEX | Color Name |
| :--- | :--- | :--- |
| **SmartView (Record Inspector)** | `#f43f5e` | Crimson Rose |
| **SmartExport (SOQL IDE)** | `#10b981` | Emerald Green |
| **SmartImport (Bulk Data Loader)** | `#f59e0b` | Amber |
| **SmartSchema (Schema Inspector)** | `#06b6d4` | Cyan |
| **SmartSecurity (Access Analyzer)**| `#8b5cf6` | Violet |
| **SmartCode (Web IDE / Apex)** | `#6366f1` | Indigo |
| **SmartLimits (Org Limits)** | `#0ea5e9` | Sky Blue |
| **SmartMatch (Deduplication)** | `#be185d` | Deep Pink |
| **SmartMetadata (Deployments)** | `#f97316` | Orange |

> For complete design system rules, shadow elevations, font stacks, and status alert tints, see [THEME_DESIGN_SYSTEM.md](file:///Users/kevin/Desktop/Development/Chrome%20Extensions/Salesforce%20SmartKit/docs/THEME_DESIGN_SYSTEM.md).

---

## 5. Permissions & Manifest (`manifest.json`)
- **Manifest Version:** 3
- **Permissions:** `sidePanel`, `storage`, `unlimitedStorage`, `activeTab`, `scripting`, `tabs`, `cookies`
- **Host Permissions:** `*://*.salesforce.com/*`, `*://*.force.com/*`, `*://*.salesforce-setup.com/*`
