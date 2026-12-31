# paint-mixer-app

## [View a WIP version here](https://paints.m11r.dev/).

There's 2 main applications in this monorepo.

- [apps/scraper](./apps/scraper/README.md) for scraping websites to get info about the paints.
- [apps/site](./apps/site/README.md) for the front end site that uses that scraped info.

I wanted a little tool for helping me when miniature painting. Something that could suggest complimentary colours.

## First-clone setup

Install Node.js 24 or newer, pnpm 10, and Docker Desktop with the Desktop CLI and
Compose v2. From the repository root, run this once after cloning.

```sh
./scripts/setup-local.sh
```

The script creates `apps/site/.env` if needed, installs the workspace dependencies,
starts PostgreSQL, applies the Prisma schema, and loads the bundled Citadel paints
if the paint table is empty.

## Daily development

From the repository root, run:

```sh
./scripts/start-local.sh
```

The script starts Docker Desktop if needed, waits for PostgreSQL to become healthy,
and prints the command to run in your terminal:

```sh
pnpm -F site dev --hostname 127.0.0.1 --port 3000
```

When Next.js prints `Ready`, open [My Hobby Shelf](http://127.0.0.1:3000/).
Press Ctrl+C in the dev-server terminal when you finish.

## High level user actions

- Store the list of paints they own
- Access a list of paints, optionally filtered by what they own.
- Selecting a colour displays information about it, it's location on the colour wheel.
- Picking a colour from a colour wheel. Then showing the paint closest to that colour.
- Picking a colour from an image. Then showing the paint closest to that colour.

## TODO

- Add more colours to complete the Citadel range.
- Add other brands of paints.
- Some filtering and sorting options.
- Light/dark mode support.
- Refactor this increasingly messy code.

## Deployment

This project is deployed on Vercel and the frontend [can be viewed here](https://paints.m11r.dev/)

I would like to move this to my own VPS in time.

### Process

- Ensure your changes are all committed and merged into master.
- run the site deployment flow from `apps/site`

## Notes

Relies on the [colourjs.io library](https://colorjs.io/)

https://en.wikipedia.org/wiki/Complementary_colors

https://planetcalc.com/7661/
