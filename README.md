# Tide notes · Eleventy on Gregale

A two-page Markdown site with a shared Nunjucks layout, a stylesheet and a custom error page. The Docker build runs Eleventy 3.1.8 and tests the output. Only Caddy and the generated files are needed to serve requests.

[Deploy on Gregale](https://gregale.dev/deploy?repo=https://github.com/gregale-dev/eleventy-starter) · [Deployment guide](https://gregale.dev/articles/deploy-eleventy-on-gregale)

## Edit and preview

Use Node.js 24 with npm. Run the following from the repository root.

```sh
npm ci
npm test
npm run dev
```

Edit `src/index.md` or `src/field-guide.md`. The local preview prints its URL in the terminal. Eleventy turns the second file into `_site/field-guide/index.html`. Keep the leading slash in `/site.css` so the nested page loads the same stylesheet.

## Deploy a copy

[Install the Gregale CLI](https://gregale.dev/docs/cli) and sign in. The commands below create a **public** app containing only the example. Review the dry run before proceeding. Running the app uses your account allowance.

```sh
APP=tide-notes-$(date +%s)
gregale deploy --name "$APP" --source=worktree --dry-run
gregale deploy --name "$APP" --source=worktree --no-require-authn --wait
BASE="https://$APP.gregale.app"
```

For deploys from GitHub, put a copy in your own repository and [enable deployment on push](https://gregale.dev/docs/github-connect-repository). Each build runs `npm test`. A missing page or stylesheet fails the build.

## Check the deployed site

```sh
curl -fsS "$BASE/" | grep -F 'Reading the shore'
curl -sS -o /dev/null -w '%{http_code} %{redirect_url}\n' "$BASE/field-guide"
curl -fsS "$BASE/field-guide/" | grep -F 'A guide to tide marks'
curl -fsS "$BASE/site.css" | grep -F ':root'
curl -sS -w '\n%{http_code}\n' "$BASE/no-such-page"
```

The directory request returns 308 with a trailing slash in the new URL. The missing page should show your own HTML with HTTP 404. The reserved `/ready.txt` health path may return JSON from the platform, so check the homepage itself for rendered content.

When you finish, verify the name in `$APP` and run `gregale apps rm "$APP"` to remove your copy.
