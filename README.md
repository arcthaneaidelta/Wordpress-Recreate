# Bangkok by the River Tours — Website Recreation

High-fidelity recreation of [bangkokbytheriver.com](https://www.bangkokbytheriver.com/) built with Next.js 15, TypeScript, and Tailwind CSS v4, pre-configured for zero-config deployment on Netlify.

## Features
- **Exact 14-Section Homepage**: Original brand identity, `Urbanist` + `Poppins` typography, mirrored photography, verified Google reviews slider, highlight gallery lightbox, destination carousel, verbatim long-form SEO content, 12-item FAQ accordion, and validated contact form.
- **Individual Tour Detail Pages & Dynamic Demo Booking Engine**: All 7 private canal boat tour routes with sticky section navigation, 3-photo gallery header + lightbox, route maps, itinerary graphics, live dynamic group/boat/guide price calculation, and safe demonstration-mode booking confirmation.
- **Complete Inner Pages & Blog**: Tours archive & comparison (`/boat-tours`), About Us (`/about-us`), Giving Back (`/giving-back`), Meeting Point (`/meeting-point`), FAQ (`/faq`), Filterable Photo Gallery (`/gallery`), Destinations (`/destinations` & `/tour-destination/[slug]`), Blog & Articles (`/blog`, `/long-tail-boat-tour-bangkok`, `/sunset-in-bangkok`), Privacy Policy, and Terms of Service.

## Local Development

```bash
npm install
npm run dev
```

## Deploy on Netlify
1. Connect this GitHub repository (`arcthaneaidelta/Wordpress-Recreate`) in Netlify (**Add new site → Import an existing project**).
2. Netlify automatically reads `netlify.toml` (`npm run build`, Node 22, `@netlify/plugin-nextjs`) and deploys all static routes, assets, and redirects with zero extra configuration.
