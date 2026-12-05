# Drievoet: eigen e-mailaanmelding activeren

De persoonlijke ruimte staat in `docs/assets/personal.js`. De openbare ontdekroute werkt zonder registratie. Het aparte project `qutzqiwtheoiouguxuxy` is gekoppeld via de publieke project-URL en publishable key. De instellingen-API antwoordt met HTTP 200: e-mail en registratie aan, e-mailbevestiging vereist. Er is nog geen echte aanmeldmail verstuurd of code bevestigd. De Waaier blijft geheel apart.

## Projectvervanging · 5 december 2026

Het vorige project is door Kruin verwijderd. De app gebruikt nu uitsluitend het nieuwe project. De aanmeldopslag is per project gescheiden; oude tokens worden niet gebruikt. Persoonlijke browserverzamelingen blijven ongewijzigd bewaard. Gebruik de algemene `/u/`-ingang om je nieuwe gebruikersnummer te krijgen. Oude projectgebruikers en SMTP-/sjablooninstellingen worden niet automatisch overgenomen.

## Volgende stap: e-mailverzending en code controleren

Open https://supabase.com/dashboard/project/qutzqiwtheoiouguxuxy/auth/smtp. Stel zo nodig eigen SMTP in voor openbare registratie. Controleer daarna beide code-sjablonen hieronder.

## Inrichting, stap voor stap

1. Open https://supabase.com/dashboard/projects en kies **New project**. Naam: **Drievoet**. Kies gewone PostgreSQL en een Europese regio. Bewaar het databasewachtwoord zelf.
2. Stuur voor de app alleen de project-URL en de **publishable key** (`sb_publishable_…`). Geen databasewachtwoord, secret key of service_role-sleutel.
3. Bij Authentication → Sign In / Providers: Email en Magic links / email OTP aan. Voor echte openbare registratie is een eigen SMTP-provider nodig; de standaardmaildienst is beperkt. SMTP-geheimen vul je uitsluitend in het Supabase-dashboard in.
4. Bij Authentication → Emails: gebruik in **Confirm sign up** en **Magic link** een code, zodat U in dezelfde app kan blijven:

Onderwerp: `Drievoet · je aanmeldcode`

```html
<h2>Drievoet</h2>
<p>Je aanmeldcode is: <strong>{{ .Token }}</strong></p>
<p>Vul deze code in bij Drievoet.</p>
<p>Niet aangevraagd? Negeer deze mail.</p>
```

5. URL Configuration: Site URL `https://kruin.github.io/drievoet/route/`. Codes worden in de app gecontroleerd; ze vragen geen terugkeerlink naar De Waaier of localhost.
6. Vul de openbare projectgegevens in `docs/assets/personal-config.js`, zet `enabled:true`, test met een eigen e-mailadres en publiceer de gecontroleerde versie.

Deze eerste versie bewaart ontdekkingen lokaal per U en als JSON. Er zijn geen nieuwe tabellen of Data API nodig. Online synchronisatie van ontdekkingen is vervolgwerk; de app noemt dat expliciet. Iedere nieuwe Supabase-inrichting krijgt aparte gegevens en een eigen broncontrole; er wordt geen 3B-database of gebruikersopslag overgenomen.
