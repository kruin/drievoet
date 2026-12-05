# Drievoet · Kruins Ark

Openbare ontdekroute: https://kruin.github.io/drievoet/route/.

Persoonlijke ingang: https://kruin.github.io/drievoet/u/.

## Persoonlijke ruimte · drievoet-u-r3

Beschikbaar: een persoonlijke ingang per U, eigen browserverzameling, aanklikbare QR en JSON met controle op bestandsversie en lokale reservekopie vóór samenvoegen. Ontdekkingen worden nog niet online gesynchroniseerd.

Drievoet is gekoppeld aan het opnieuw aangemaakte eigen Supabase-project `qutzqiwtheoiouguxuxy`. Oude aanmeldingen worden niet hergebruikt; bestaande browsergegevens blijven behouden. De publieke verbinding is gecontroleerd via `/auth/v1/settings`: e-mailaanmelding en registratie staan aan. De echte e-mailverzending en het code-sjabloon moeten nog worden gecontroleerd. Volg [SUPABASE-DRIEVOET.md](SUPABASE-DRIEVOET.md). Gebruik geen instellingen, sessies of database van De Waaier. Alleen publieke projectgegevens komen in de app; geheimen horen uitsluitend in het dashboard.

De openbare ontdekroute en de oude anonieme browserverzameling blijven beschikbaar. De nieuwe ingang leest of vervangt die verzameling niet automatisch.

## Controle

`npm install` en `npm test`. Chromium moet beschikbaar zijn; stel zo nodig `CHROMIUM_PATH` in. De browserproef gebruikt nagebootste e-mailaanroepen en schrijft geen echte gebruikers of online gegevens. Getest op 390 en 1280 pixels: configuratie-uit, openbare ontdekking, twee accounts, aparte verzamelingen, QR, sessieherstel, JSON-versies, reservekopieën en afmelden.

Publicatiebron voor GitHub Pages: `docs/`. Releasegegevens: `docs/RELEASE.json`.
