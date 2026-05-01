# fixie deploy/ — portearchive.com `/fixie/` + `/api/`

This directory holds the production-deployment files for Fixie at
`https://www.portearchive.com/fixie/` and `/api/`. The droplet is shared
with two other apps (the History Network at `/`, kaggle2 DONUT demo at
`/teb2/`) so the routing contract is documented centrally in
[`aiparallel0/site` → `PORTEARCHIVE_ROUTING.md`](https://github.com/aiparallel0/site/blob/main/PORTEARCHIVE_ROUTING.md).
Read that first.

## Install on the droplet

```bash
# 1. Build and run the api + web containers (loopback-bound, see below).
docker-compose up -d --build api web

# 2. Drop the nginx snippet into the apex apps directory — the site
#    repo's template auto-includes it. No manual edit of the apex vhost.
sudo install -m 0644 deploy/nginx-fixie.conf \
    /etc/nginx/snippets/portearchive-apps/fixie.conf
sudo nginx -t && sudo systemctl reload nginx
```

## Ports

All service ports in `docker-compose.yml` are bound to `127.0.0.1` so
they are NOT publicly reachable. Public traffic enters via nginx only:

| Service          | Bind                | Public path on portearchive.com |
|------------------|---------------------|---------------------------------|
| `api` (NestJS)   | `127.0.0.1:3001`    | `/api/`                         |
| `web` (Vite)     | `127.0.0.1:3000`    | `/fixie/`                       |
| `postgres` (dev) | `127.0.0.1:5432`    | none (dev-only, hosted Supabase in prod) |
| `redis` (dev)    | `127.0.0.1:6379`    | none (dev-only, hosted Upstash in prod)  |

If you change a port in `docker-compose.yml`, update the corresponding
`proxy_pass` in `deploy/nginx-fixie.conf` AND the Ports table in the
apex `PORTEARCHIVE_ROUTING.md` in lockstep. A drift between the three
is a routing bug.

## Stripe webhook

Register `https://www.portearchive.com/api/v1/payments/webhook` in the
Stripe dashboard. nginx forwards the request body unchanged; NestJS
must be created with `rawBody: true` so the Stripe signature header can
be verified against the original bytes.

## Cross-repo notes

- The shared security-headers snippet at
  `/etc/nginx/snippets/portearchive-security-headers.conf` is owned by
  the `site` repo. Do not edit it from this repo — it will be clobbered
  on the next `site` deploy.
- The apex vhost at `/etc/nginx/sites-available/portearchive.com` is
  also owned by the `site` repo (rendered from its `setup.sh`). Same
  rule.
- The `kaggle2` repo owns `/etc/nginx/snippets/portearchive-apps/teb2.conf`
  on the same droplet. Do not modify it from here.
