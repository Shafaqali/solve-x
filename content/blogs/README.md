# SolveX guide collection

Four original English guides cover business AI assistants, IoT platform
architecture, AI tools, and business web development. `posts.json` holds the
metadata; the Markdown files hold the article bodies. The author is SolveX Team.
References appear inside each guide. Covers reuse the site's existing images.

From the React project folder, preview and validate the batch without publishing:

```bash
node scripts/publish-blogs.cjs
```

To publish, configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the process
environment or the private `backend/.env`, then run:

```bash
node scripts/publish-blogs.cjs --publish
```

The default API is `http://localhost:5000/api`; `BLOG_API_BASE` can select
another deployment. The command creates four visible blog records and matching
homepage insight cards. Set `SITE_URL` in the process environment to your new
frontend URL before publishing; the development default is `http://localhost:3000/`.
It verifies public
article content afterward. Existing identical articles are skipped, while
edited or hidden matches require review.
No existing article is overwritten, and no ratings are invented. Publish time
is set when records are created; read times are estimated from word counts.

`src/components/Markdown.jsx` renders headings, numbered and bulleted lists,
code blocks, emphasis and safe links. Raw HTML is displayed as text. Long guides
get a section index. The previous search metadata has been removed.

Run `npm test` and `npm run test:blogs` from `backend/` for content, publishing
and responsive article checks. Screenshots go to `solvex-blog-guides` in the
system temporary folder.
