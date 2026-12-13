# Talus & Arch

The site is a Next.js App Router frontend. The project inquiry API is a separate FastAPI service in `backend/`; it can be deployed independently.

## Frontend

```powershell
Copy-Item frontend.env.example .env.local
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the verified production URL and `NEXT_PUBLIC_INQUIRY_API_URL` to the deployed inquiry API URL. Set `GOOGLE_SITE_VERIFICATION` only when a Search Console verification token is available. The sitemap and canonical URL are emitted once the site URL is configured.

The existing prototype imagery is served through Next.js image optimization with AVIF/WebP output. The supplied visual references are illustrative, not completed Talus & Arch projects. No project history, supplier partnership, or credential has been added.

## Inquiry microservice

See [`backend/README.md`](./backend/README.md) for setup, database migration, storage CORS, and deployment. The API requires configured PostgreSQL, private Cloudflare R2 storage for attachments, and Resend credentials for business notifications and client confirmations. No integration is considered live until valid credentials and a complete submission have been tested in the target environments.

## Deployment notes

- Deploy the frontend as a Next.js application and the service in `backend/` as a separate Python web service.
- Configure the exact frontend origin in `FRONTEND_ORIGINS`; configure the inquiry API URL in the frontend.
- Keep the R2 bucket private. Configure bucket CORS for the deployed frontend origin and `PUT` with the `Content-Type` request header.
- Run Alembic migrations before starting the API. Do not run automatic table creation on service startup.
- Configure a Google Analytics 4 tag through the deployment’s approved analytics setup after the measurement ID and consent requirements are confirmed. No tracking ID is assumed or embedded.
- Validate the Search Console property, sitemap, image delivery, form submission, email delivery, and upload flow before launch.
