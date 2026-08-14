# Date? — GitHub Pages

This version is a static GitHub Pages site. It does not require Flask, Python, Node, or Jekyll.

## Deploy

1. Upload the contents of this folder to the root of the repository.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Commit to `main`.
4. The `static.yml` workflow deploys the site.

## Notifications

The **ثبت ❤️** button publishes the selected date and time to the existing ntfy topic:

`https://ntfy.sh/ahooradate2026`

No private server token is stored in the repository.

The browser uses the ntfy HTTP publishing endpoint directly. ntfy's current documentation includes JavaScript `fetch()` as a supported publishing method.
