# South African Wordle

Guess the six-letter South African word of the day in six tries. Includes accounts, daily streaks and profile pictures.

## Parts

| Folder | What it does | Port |
|---|---|---|
| `client` | React and Vite front end | 5173 |
| `server` | Express API with a SQLite database | 3000 |
| `word-api` | Serves the daily word and definition | 3001 |

## Requirements

- Node.js 24 or later
- A Cloudinary account, for profile pictures

## Setup

1. Copy `server/.env.example` to `server/.env` and fill it in.
2. Run `npm install` in each of the three folders.
3. Start each in its own terminal with `npm run dev`: `word-api`, then `server`, then `client`.
4. Open http://localhost:5173

Optional settings: `WORD_API_URL` in `server/.env`, and `VITE_SERVER_URL` in `client/.env.local`.

## Word list

`word-api/words.json` currently holds 158 words. To rebuild it, set `USER_AGENT` to your app name and contact details, then run `npm run build` in `word-api`.

- Add your own words to `extras.txt`, as `word` or `word: definition`.
- Exclude words with `blocklist.txt`.
- Read through `words.json` after every build.

## Data

Locally, accounts are stored in `server/wordle.db`. Delete it, with the server stopped, to start again. When deployed, set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to use Turso.

## Known limitations

- The daily answer is visible in the browser's developer tools.
- The server trusts the client's win or loss, so streaks can be faked.
- Login has no rate limit.

## Credits

Definitions from [Wiktionary](https://en.wiktionary.org/), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). They have been converted to plain text.
