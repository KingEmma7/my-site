# Emmanuel Tagbor’s engineering portfolio

[Open the portfolio](https://my-site-bice-five.vercel.app/) · [Engineering projects](src/lib/projects.ts) · [Published writing](src/app/blog/page.tsx)

I build frontend platforms and developer tools from Accra, Ghana. I maintain the [Yarn integration in DiffCI](https://diffci.com/contributors). This site links to the releases, pull requests and reviews behind my work.

## Local development

Use Node.js 24 and npm. The site builds without account credentials or a CMS token.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The application uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS and local Geist fonts.

## Checks

```sh
npm audit --audit-level=high
npm run check
```

[CI](.github/workflows/verify.yml) checks dependencies, lints the source, generates route types, runs TypeScript, builds the site and starts the built app on a temporary loopback port. Tests inspect the returned markup, links, redirects and missing pages. They never send a message or submit a form.

Run `npm start` after a build to inspect it manually. Use `npm run analyze` for the optional Webpack bundle report.

## Editing the portfolio

- [Project records](src/lib/projects.ts) drive the homepage, project list and project redirects. Link each outcome to the corresponding project or upstream change.
- [Writing](src/app/blog/page.tsx) links to articles published on Kemma Technologies. [Short notes](src/app/til/page.tsx) link to the underlying work.
- [Contact](src/app/contact/page.tsx) directs interviews and collaboration to LinkedIn and project enquiries to Kemma. This site collects no form submissions.
- The Contentful client and queries under `src/lib/contentful/` are available for future integration. The public pages currently read local content.

## License

MIT
