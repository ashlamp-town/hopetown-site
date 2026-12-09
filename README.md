# Hope Town / 希望镇

Official static site for [hopetown.win](https://hopetown.win/). Parent tale: 《赞美明天》. The player-facing title is Hope Town / 希望镇.

The playable build is [https://ashlamp-town.github.io/hopetown/?v=20261207b](https://ashlamp-town.github.io/hopetown/?v=20261207b). The North Gate action demo is in that build. Growth and the backpack are not.

## Open locally

From this directory:

```bash
python3 -m http.server 4173
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). The header switches 中文 / EN. Chinese is the default.

## Deploy to Cloudflare Pages

This folder is already the site. There is no install and no build.

**Dashboard**

1. [Cloudflare dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** (or **Direct Upload**).
2. Project name: `hopetown`.
3. Production branch: `main`.
4. Framework preset: **None**.
5. Build command: leave empty.
6. Build output directory: `/` (this repository root).
7. Save and deploy. The project overview shows a hostname such as `https://hopetown.pages.dev`.

**Wrangler (direct upload)**

```bash
npx wrangler login
npx wrangler pages deploy . --project-name hopetown
```

`wrangler.toml` sets `pages_build_output_dir` to `.`. Run the command from this directory.

## DNS for hopetown.win

Do both of these. DNS alone does not attach the hostname, and the Pages custom-domain screen alone does not help if the records point somewhere else.

1. Pages project → **Custom domains** → **Set up a custom domain** → `hopetown.win`.
2. Add `www.hopetown.win` the same way.
3. In the Cloudflare zone **hopetown.win**, the records below must be the only records on `@` and `www`.

If the zone is on the same Cloudflare account, the custom-domain button can create these records for you. If you add them by hand, paste this.

Delete any existing **A**, **AAAA**, or **CNAME** on `@` and `www` first, then:

```text
Type:    CNAME
Name:    @
Target:  hopetown.pages.dev
Proxy:   Proxied
TTL:     Auto

Type:    CNAME
Name:    www
Target:  hopetown.pages.dev
Proxy:   Proxied
TTL:     Auto
```

Cloudflare **CNAME flattening** turns the apex (`@`) CNAME into addresses at the edge. Enter the record as a CNAME. Do not also add A or AAAA records, and do not copy a Cloudflare anycast IP by hand.

Use the hostname printed on the Pages project if it is not `hopetown.pages.dev` (Cloudflare sometimes adds a suffix when the project name is taken). Both records use that same hostname.

**SSL**

Zone → **SSL/TLS** → encryption mode **Full (strict)** after the custom domain certificate shows as active. Pages provisions the certificate once the domain is attached and DNS answers.

**www → apex**

Zone → **Rules** → **Redirect Rules** → **Create rule**.

- Name: `www to apex`
- Custom filter expression:

```text
(http.host eq "www.hopetown.win")
```

- Then: **Dynamic**
- Expression:

```text
concat("https://hopetown.win", http.request.uri.path)
```

- Status code: **301**
- Preserve query string: on

Canonical URL: `https://hopetown.win/`.

## GitHub Pages (alternative)

Prefer Cloudflare Pages for hopetown.win. If you host this repo on GitHub Pages instead:

1. Settings → Pages → Deploy from branch → `main` → `/` (root).
2. The temporary URL is `https://<user>.github.io/<repo>/`.
3. Add a file named `CNAME` containing exactly `hopetown.win`.
4. On the Cloudflare zone, grey-cloud (DNS only) these records, and remove the Pages CNAMEs above so the two hosts are not both in front of the name:

```text
Type:    CNAME
Name:    @
Target:  <github-user>.github.io
Proxy:   DNS only

Type:    CNAME
Name:    www
Target:  <github-user>.github.io
Proxy:   DNS only
```

Apex CNAME flattening still applies. Leave the proxy off so GitHub can issue the certificate. Do not point the name at Cloudflare Pages and GitHub Pages at the same time.

## Fonts

Latin italics are a subset of Cormorant Garamond. Chinese is a subset of Noto Serif SC. Both are SIL Open Font License 1.1. Notices are in `assets/fonts/`.
