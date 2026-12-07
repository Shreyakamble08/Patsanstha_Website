# NEW BRAND NAME website

## Run locally
The header and footer are loaded with fetch(), so double-clicking an HTML file will NOT work. From this folder run:

    python -m http.server 8000

then open http://localhost:8000 (on Windows you can double-click start-server.bat). VS Code "Live Server" also works.

## Edit institution data
`js/config.js`: brand name, legal name, registration number, contacts, WhatsApp, form endpoint.
The words NEW BRAND NAME also appear in page <title> tags and as fallback text; find-and-replace them once the name is final (better for search engines).

## Forms
No backend is included. Until `formEndpoint` is set, forms validate and then say the message was NOT sent.
The endpoint must accept multipart/form-data (with resume file), return 2xx, allow CORS if on another domain, and re-validate everything server-side (file type, size, spam).

## Styles
`css/style.css` is compiled Tailwind. After adding new Tailwind classes:

    npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o css/style.css --minify

## Hosting
Upload everything to the domain root. 404.html uses root-absolute paths; if hosting in a subfolder, change them.
Apache uses .htaccess; Netlify and GitHub Pages pick up 404.html.

## Before launch, confirm
- Legal name spelling and registration number
- Branch phone 0241-2327319 (the old site links it to a different number, 020-25425285)
- City naming (Ahmednagar / Ahilyanagar) and addresses
- The current email uses the old domain
- Rates, terms, eligibility, documents (shown as indicative or [To be confirmed])
- Suvarna Sanchay Yojana description (also confirm that it belongs under Loans)
- Mobile Banking, Money Transfer, Doorstep Banking features
- Chairman, directors, team, milestones, news, testimonials
- Replace placeholder illustrations and gallery images with real photographs
- Marathi text reviewed by a language professional (Google's widget has limited support; test on the live domain)
- Privacy Policy and Terms reviewed by a legal adviser
