# Wordle

A Wordle clone with accounts, daily streaks and profile pictures. Built with React, Vite, Express and SQLite.

## Requirements

- Node.js 24 or later (the server uses `node:sqlite`)
- A Cloudinary account, for profile pictures

## Setup

1. Copy `server/.env.example` to `server/.env` and fill it in.
2. Start the server: `cd server && npm install && npm run dev`
3. In another terminal, start the client: `cd client && npm install && npm run dev`
4. Open http://localhost:5173

To point the client at a different server, set `VITE_SERVER_URL` in `client/.env.local`.

## Data

The database is created at `server/wordle.db`. Delete it, with the server stopped, to start again.
