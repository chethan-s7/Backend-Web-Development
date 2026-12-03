# Database Integration Assignment Starter

Replace the in-memory repository implementation with PostgreSQL through Prisma. The starter already uses an asynchronous repository contract so services and controllers can remain stable during the swap.

## Configure and run

```bash
npm install
npx prisma generate
npx prisma migrate dev --name add_community_models
npm run db:seed
npm start
```

Create a local `.env` by copying `.env.example` and set `DATABASE_URL` to a PostgreSQL database you control. Never commit `.env` or real credentials. `npm run db:deploy` applies committed migrations in deployed environments. The seed uses upserts and can be run again safely; it does not delete or reset data.

The API listens on port 3000 by default. The sample posts use author ID 1, which the seed creates. The foreign key on `Post.authorId` rejects posts whose author is missing. Votes are unique per user and post, follows use a composite primary key, and post-tag links are unique by pair.

```bash
npm run prisma:format
npm run prisma:validate
npm run prisma:generate
npm run db:studio
```

The shared Prisma client is in `src/db/prisma.js`; only database setup and repositories import Prisma. Repository operations stay asynchronous and services/controllers keep their existing API contract. Unique violations return a safe 409 message, invalid foreign keys return a safe 422 message, and unexpected server errors return a generic 500 response.

The migration is committed under `prisma/migrations`. For a clean local database, create an empty PostgreSQL database, set `DATABASE_URL`, run the commands above, and then start the API. To validate the HTTP contract manually, exercise list, existing/missing read, create, existing/missing update, existing/missing delete, and a create with an unknown `authorId` (expect a safe 422 response).
