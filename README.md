# Assignment-Snr-FE-Engineer-Pratik-Ghosh

# Configurable Form Builder

A React + TypeScript application for building dynamic forms using a visual editor or JSON schema, with live preview and validation.

---

## Features

- Visual form builder
- Nested groups support
- JSON editor with schema validation
- Safe JSON to form generation (invalid JSON never overrides state)
- Live form preview with validation

---

## Tech Stack

- React
- TypeScript
- Vite

---

## Setup & Run

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Install dependencies

npm install

### Start development server

npm run dev

The app will be available at:

http://localhost:5173

---

## Usage Overview

Builder tab  
Create and manage form fields visually.

JSON tab  
Paste or edit a form schema and generate the form. Invalid JSON is safely rejected.

Preview tab  
Interact with the generated form and submit it to see validations.

---

## Limitations

- No drag-and-drop reordering
- No persistent storage (state resets on refresh)
- No conditional fields or dynamic visibility

---

## Future Scope

- Drag-and-drop field ordering
- Undo / redo support
- Schema persistence and versioning
- Additional field types (select, checkbox, radio)
- Conditional fields support

---
