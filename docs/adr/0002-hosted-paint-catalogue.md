# Use managed PostgreSQL for the hosted paint catalogue

Use the owner's existing Railway PostgreSQL database for the first hosted catalogue. The owner manages the database in Railway and supplies the connection string to whichever host runs the web app.

The first hosted version uses managed PostgreSQL for the shared paint catalogue and keeps each painter’s collection on their device. Keeping PostgreSQL preserves the local Docker workflow and lets the web app move from Vercel to the owner’s VPS independently of the database. Access to this DB should go through a dedicated lib in the monorepo, allowing easier migration in future. The owner publishes reviewed catalogue updates through a manual import independent of web deployments and accepts a delay on the first query after idle periods to stay within a free allowance.
