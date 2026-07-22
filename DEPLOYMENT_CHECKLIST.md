# Vercel production deployment checklist

## Before deployment

- [ ] Push the latest committed branch to the Git provider connected to Vercel.
- [ ] Confirm the project root is `/Users/eyuphanakkaya/Documents/PortfolioWebSite` (or the repository root after pushing).
- [ ] Use the default Vercel Next.js framework preset.
- [ ] Confirm the build command is `npm run build`.
- [ ] Confirm the install command uses the committed `package-lock.json` (`npm ci` is recommended by Vercel).
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel Production environment variables to the final HTTPS domain.
- [ ] No other environment variables are currently required by the application.

## Functional checks

- [ ] `/en` loads successfully.
- [ ] `/tr` loads successfully.
- [ ] `/en/experience` and `/tr/experience` load successfully.
- [ ] English and Turkish language switching preserves the current route.
- [ ] The English CV downloads from `/EyuphanAkkayaCV_EN.pdf`.
- [ ] The Turkish CV downloads from `/EyuphanAkkayaCV_TR.pdf`.
- [ ] Localized page titles and descriptions appear in the document head.
- [ ] The favicon appears in the browser tab.
- [ ] Mobile navigation, responsive grids, and experience accordions work on mobile and desktop.

## After deployment

- [ ] Verify the final HTTPS URL on desktop and mobile widths.
- [ ] Test a hard refresh on `/en`, `/tr`, and both Experience routes.
- [ ] Check Vercel deployment logs for warnings or runtime errors.
- [ ] Run a Lighthouse pass for performance, accessibility, best practices, and SEO.
- [ ] Confirm the final domain is used in `NEXT_PUBLIC_SITE_URL` after any domain change.
