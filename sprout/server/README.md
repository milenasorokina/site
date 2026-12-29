# sprout-server

Accounts and farms for Sprout. A Cloudflare Worker with two Durable Objects:

- `Hub` knows who is who: accounts, sessions, which farm belongs to whom.
- `Farm` keeps one farm and decides whose browser runs it at the moment.

Passwords are never stored, only a salted PBKDF2 hash. Session keys are stored as a hash too.
There are no secrets in this repository.

`npm install`, `npm run dev`, then `npm test` in a second window.
