# leandrous.com

Website for **Leandrous LLC**, hosted free on **GitHub Pages**. No build step and no extra services.

- Preview: https://adminsentinelparadiseai.github.io/leandrous-preview/
- Pages: `index.html` (main site), `sponsors/` (Quasar Sponsoring Program), `secure.html` (Secure Portal), `privacy.html`
- SEO: canonical + Open Graph tags, Organization schema, `robots.txt`, `sitemap.xml` (all point at https://leandrous.com/)

## Secure Portal (per-person logins)

Each person signs in with their own username (their @Leandrous.com address) and their own password.

- The portal files (`vault.bin`, `briefing.k*`) are encrypted with one random master key.
- The leandrous.com host runs `portal-api.php` (cPanel only, not in this repo). Per person it stores the key slot (the master key encrypted in the browser with that person's password), sha256 of a PBKDF2 auth key, and a "set your password" flag. No passwords are stored anywhere.
- First sign-in with a temporary password asks the person to set their own (once). Temporary passwords ignore case, dashes and spaces; the username can be the @Leandrous.com address, the short name, or the email the login was sent to.
- This GitHub copy redirects `secure.html` to https://leandrous.com/secure.html (GitHub Pages cannot run the API).
- Logins are managed with `portal-tools/portal.rb` (kept off GitHub, with its `secrets/` folder):
  - `ruby portal.rb reset USERNAME` gives one person a new temporary password
  - `ruby portal.rb add "Name" USERNAME EMAIL` / `ruby portal.rb remove USERNAME`
  - then upload `cpanel-only/portal-data/seed.json` to cPanel `newdesign/portal-data/`
- Removing someone stops new sign-ins but not copies they already saved. For a hard cut-off, re-key the portal.

## Updating the site

Edit or upload files on GitHub. Pages republishes them within about a minute.
Bump the number in `version.json` with each update.

## Point leandrous.com here (when Ted approves)

DNS for leandrous.com is at the current web host (nameservers `ns1–ns4.mysecurecloudhost.com`; registrar Squarespace Domains; renews 2/3/2027).
The website and **company email** both run on that host at `185.181.252.197` (MX = `leandrous.com`), so email must be protected first.

1. **Protect email first.** In the host's DNS zone editor: make `mail.leandrous.com` an **A** record → `185.181.252.197` (it is currently a CNAME to `leandrous.com`, which would follow the website away). Change **MX** to `0 mail.leandrous.com`. Send a test email to an @Leandrous.com address and confirm it forwards.
2. In this repo: **Settings → Pages → Custom domain** → `leandrous.com` → Save (this adds a `CNAME` file).
3. In the DNS zone: replace the `leandrous.com` **A** record with four A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and set `www` to **CNAME** `adminsentinelparadiseai.github.io`. Leave `dms`, `mail`, `cpanel`/`webmail` and the SPF TXT record pointing at the old host.
4. When the certificate is ready (minutes to a day), tick **Enforce HTTPS** in Settings → Pages.
5. Keep the old hosting plan active: it still runs company email and dms.leandrous.com.
