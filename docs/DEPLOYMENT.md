# Deployment

## Vercel Deployment Flow

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Set the production environment variables.
4. Deploy the default branch.
5. Verify metadata, robots, sitemap, favicon, and contact form behavior after the first deploy.

## Environment Variables

```bash
NEXT_PUBLIC_SITE_URL=https://freedomplaya.com
NEXT_PUBLIC_FORMSPREE_ID=
```

### Variable Notes

- `NEXT_PUBLIC_SITE_URL`
  Required for production.
  Used for canonical URLs, schema, sitemap output, and social sharing metadata.
  Always include the full `https://` origin.

- `NEXT_PUBLIC_FORMSPREE_ID`
  Optional.
  If omitted, the contact form remains in demo mode.
  If set, the contact form will send submissions to Formspree.

## Formspree Setup

1. Create a form in Formspree.
2. Copy the form ID from the Formspree dashboard.
3. Set `NEXT_PUBLIC_FORMSPREE_ID` in Vercel for Production and Preview if needed.
4. Ensure Formspree notifications are routed to `info@freedomplaya.com`.
5. Run a live submission test after deployment.

## Pre-Deployment Checklist

- Run `npm install`
- Run `npm run lint`
- Run `npm run typecheck`
- Run `npm run build`
- Confirm the site uses the correct production domain in `NEXT_PUBLIC_SITE_URL`
- Confirm WhatsApp links open `+52 55 6743 6387`
- Confirm email links open `info@freedomplaya.com`
- Replace placeholder legal copy before public launch
- Replace demo testimonials and sample properties before public launch if moving beyond demo use

## Post-Deployment Verification

- Check `/robots.txt`
- Check `/sitemap.xml`
- Check homepage metadata in page source
- Check Open Graph image route
- Check Twitter image route
- Check favicon visibility in the browser tab
- Check contact form in both demo mode and live Formspree mode as applicable
- Check mobile layout on a narrow viewport

## Custom Domain

1. Open the Vercel project.
2. Go to `Settings -> Domains`.
3. Add `freedomplaya.com` and `www.freedomplaya.com` if both are needed.
4. Update DNS records at the domain registrar using Vercel's provided values.
5. Wait for SSL issuance and confirm the production origin matches `NEXT_PUBLIC_SITE_URL`.

## Production Follow-Up

- Add analytics if desired
- Add a cookie consent flow if analytics or tracking is enabled
- Replace demo content with real inventory and reviews
- Consider connecting a CMS for listing management if the project moves beyond demo scope
