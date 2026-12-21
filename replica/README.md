# İstanbul – Antalya

Double-click the parent folder’s index.html to open the self-contained page. It includes the built React app, Tailwind CSS, the campaign images, the Inter typeface and the other assets. The separate files are in public/media and dist/client. The portable file is safe to move on its own.

The Turkish route page uses content captured on 21 December 2026. Flight fares, exchange rates, routes and recommendations are snapshots. Calendar dates start at the current local day. Airport autocomplete uses a limited local set. Search results, account access, app delivery and pages outside this route require the live service. Secondary travel tabs lead to the relevant service after local form interaction. The local sign-in preview has read-only fields and the app-link form does not send contact details. Region choices apply to this session, and the content remains Turkish. There is no cookie banner or analytics integration.

## Source

The page and its interaction components live in src. Tailwind uses a tw- prefix for utility classes and @apply declarations in the extracted page styles. The original runtime, including its jQuery and Vue scripts, is excluded. Swiper handles carousel gestures and pagination.

Run npm ci and npm run dev for development. Run npm run build to regenerate dist/index.html and dist/client. Copy dist/index.html to the parent folder after rebuilding to refresh the portable copy. The standard preview uses npm run preview. See design-qa.md for the test scope.
