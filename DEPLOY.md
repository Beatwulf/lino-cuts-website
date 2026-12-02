# Putting the Lino Cuts website online

The site is plain HTML/CSS/JS, so there is nothing to build.
Render hosts it, and your Hostinger domain points to Render.

```
website/
  index.html        the page
  styles.css        design
  script.js         download link, version and size (edit the top 3 lines)
  assets/           logo and hairstyle photos
  downloads/        put lino-cuts.apk here
```

## 1. Add the APK

Copy the new APK into `website/downloads/` and name it `lino-cuts.apk`.

GitHub refuses files over 100 MB. If the APK is bigger:
1. On GitHub, open your repo → **Releases** → **Draft a new release**.
2. Attach the APK file and publish.
3. Right-click the APK under the release → **Copy link**.
4. Paste that link as `APK_URL` at the top of `script.js`.

## 2. Put the site on GitHub

1. Create a new repository on github.com, e.g. `lino-cuts-website`.
2. Upload **the contents of the `website` folder** (index.html at the top
   level, not inside a folder). The web upload ("Add file → Upload files")
   works for this.

## 3. Host it on Render

1. render.com → **New** → **Static Site** → connect the GitHub repo.
2. Settings:
   - **Build command:** leave empty
   - **Publish directory:** `.`
3. Click **Create Static Site**. You get a link like `https://lino-cuts.onrender.com`.
4. **Settings → Headers → Add header** (so phones recognise the APK):
   - Path: `/*.apk`
   - Name: `Content-Type`
   - Value: `application/vnd.android.package-archive`

Every time you push a change to the repo, Render updates the site.

## 4. Connect your Hostinger domain

1. In Render: your site → **Settings → Custom Domains** → add
   `yourdomain.com` and `www.yourdomain.com`.
   Render shows the DNS records to create. Use the values it shows.
2. In Hostinger: **hPanel → Domains → your domain → DNS / Nameservers → DNS records**.
   - Delete any existing **A** record for `@` and **CNAME** for `www`.
   - Add **A** record: Name `@`, Points to `216.24.57.1` (Render's address; use the one Render shows if different).
   - Add **CNAME** record: Name `www`, Target `lino-cuts.onrender.com` (your Render address).
3. Back in Render, click **Verify**. DNS can take from a few minutes up to 24 hours.
   Render adds HTTPS (the padlock) automatically once verified.

## Updating the app later

1. Build a new APK and replace `downloads/lino-cuts.apk` (or upload a new GitHub Release).
2. Change `VERSION` (and `SIZE`) at the top of `script.js`.
3. Push / upload the changes. Render redeploys by itself.
