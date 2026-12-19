# Aetheris company website

A bilingual, single-page website for PT Aetheris Teknologi Semesta. The default language is Indonesian. The site covers web, mobile and desktop applications, AI, system integration and workflow automation. The language switch changes the page copy, form labels, tab title and description. Visitors can use the page without an account or API credentials.

## Local development

The current build was tested with Node.js 22.19.0 and npm 10.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3090
```

Open [the development site](http://127.0.0.1:3090). For a local production preview, run the following commands and open [the production build](http://127.0.0.1:3000).

```sh
npx tsc --noEmit
npm run build
npm start -- --hostname 127.0.0.1 --port 3000
```

## Updating the site

- Edit [lib/content.ts](lib/content.ts) to change copy, contact details, service options and project information. The service identifiers in `serviceIds` also drive the contact choices and [animated examples](components/mockups/service-demo.tsx). Keep the project descriptions and images in the order defined by `portfolio`. The language and motion controls use the browser keys `aetheris-lang` and `aetheris-pause`.
- [app/page.tsx](app/page.tsx) orders the sections. [app/layout.tsx](app/layout.tsx) loads local fonts, social metadata and company details. Each section has its own styles in `app`.
- [components/scene](components/scene) contains the Three.js logo, lighting, gesture handling and render loop. Visitors can drag the logo or focus it and press Enter or Space. The static poster appears while loading, when WebGL 2 is unavailable and when motion is paused.
- [public/studio](public/studio) contains the web images. [Visual assets](docs/visual-assets.md) records sources, filenames and generation prompts. The social preview is a 1200 × 630 JPEG.
- Replace [the downloadable profile](public/Aetheris-Profil-Perusahaan.pdf) with the approved Indonesian PDF when it changes. Update the displayed file size in [the about section](components/sections/why.tsx) at the same time.

## Portfolio and inquiries

The client logos, domains under project cards and links in the detail dialogs open the public websites for [Pradina AI](https://www.pradina.ai/), [Chesslify](https://www.chesslify.com/), [OptiQC](https://www.optiqc.co/) and [PMI DKI Jakarta](https://pmidkijakarta.or.id/). Use the photo, title or plus button to read the project details without leaving the page.

The contact section uses a solid navy background. The default inquiry is a general consultation.

The discussion buttons in the service and project details select a topic in the inquiry form. Visitors enter a name, email address, optional company and message. The form sends these fields and the topic to [FormSubmit](https://formsubmit.co/ajax-documentation) for delivery to `info.email`. The visitor's email is the reply address. FormSubmit [retains submissions for 30 days](https://formsubmit.co/help). Avoid collecting confidential information.

The page confirms a submission only when FormSubmit accepts it. Inbox delivery is a separate check. After eight seconds the page displays a wait message and WhatsApp link. The original request can run for up to two minutes without automatic retries. Activation prompts, timeouts and failed responses preserve the entries and offer a prefilled email draft or WhatsApp. Only an explicit click opens the visitor's email app. Without JavaScript the form uses a standard HTTPS POST to FormSubmit.

## GitHub Pages

Use the [Pages runbook](../docs/DEPLOY_GitHub_Pages.md) to rebuild the static homepage, preview it with the existing public routes and check a release. The static build includes the same application and local assets as the development version.
