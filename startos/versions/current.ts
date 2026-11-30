import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.3.6:0',
  releaseNotes: {
    en_US: `Updated Miniflux to 2.3.6.

**Security**

- API keys and the Fever API key are now stored hashed. Existing keys and clients keep working, but a new API key is shown only once, when you create it, and is no longer listed afterwards.
- Uploads are limited to 15 MiB, which very large OPML imports can exceed.
- Many fixes that keep passwords and tokens out of logs and tighten protection against requests to private addresses.

**Fixes**

- Correct dates for feeds using several date formats, and UTF-16 feeds now parse.
- The "Fetch original content" button works reliably again.
- Many fixes to the Google Reader and Fever APIs used by mobile apps.

[Full release notes](https://github.com/miniflux/v2/releases/tag/2.3.6)`,
    es_ES: `Miniflux actualizado a 2.3.6.

**Seguridad**

- Las claves de API y la clave de la API de Fever ahora se guardan cifradas con hash. Las claves y los clientes existentes siguen funcionando, pero una nueva clave de API se muestra solo una vez, al crearla, y ya no aparece en la lista después.
- Las subidas se limitan a 15 MiB, lo que pueden superar las importaciones OPML muy grandes.
- Numerosas correcciones que mantienen contraseñas y tokens fuera de los registros y refuerzan la protección contra solicitudes a direcciones privadas.

**Correcciones**

- Fechas correctas en feeds con varios formatos de fecha, y los feeds UTF-16 ahora se procesan.
- El botón "Obtener contenido original" vuelve a funcionar de forma fiable.
- Numerosas correcciones en las API de Google Reader y Fever que usan las aplicaciones móviles.

[Notas completas](https://github.com/miniflux/v2/releases/tag/2.3.6)`,
    de_DE: `Miniflux auf 2.3.6 aktualisiert.

**Sicherheit**

- API-Schlüssel und der Fever-API-Schlüssel werden jetzt gehasht gespeichert. Bestehende Schlüssel und Clients funktionieren weiter, aber ein neuer API-Schlüssel wird nur einmal beim Erstellen angezeigt und danach nicht mehr aufgelistet.
- Uploads sind auf 15 MiB begrenzt, was sehr große OPML-Importe überschreiten können.
- Zahlreiche Korrekturen, die Passwörter und Tokens aus den Protokollen heraushalten und den Schutz vor Anfragen an private Adressen verschärfen.

**Fehlerbehebungen**

- Korrekte Datumsangaben bei Feeds mit verschiedenen Datumsformaten, und UTF-16-Feeds werden jetzt gelesen.
- Die Schaltfläche „Originalinhalt abrufen“ funktioniert wieder zuverlässig.
- Zahlreiche Korrekturen an den von Mobil-Apps genutzten Google-Reader- und Fever-APIs.

[Vollständige Versionshinweise](https://github.com/miniflux/v2/releases/tag/2.3.6)`,
    pl_PL: `Zaktualizowano Miniflux do 2.3.6.

**Bezpieczeństwo**

- Klucze API i klucz API Fever są teraz przechowywane jako skróty. Istniejące klucze i klienci nadal działają, ale nowy klucz API jest pokazywany tylko raz, przy tworzeniu, i nie pojawia się później na liście.
- Przesyłane pliki są ograniczone do 15 MiB, co mogą przekroczyć bardzo duże importy OPML.
- Wiele poprawek, które chronią hasła i tokeny przed trafieniem do logów i wzmacniają ochronę przed żądaniami do adresów prywatnych.

**Poprawki**

- Poprawne daty w kanałach używających różnych formatów dat, a kanały UTF-16 są teraz odczytywane.
- Przycisk „Pobierz oryginalną treść” znów działa niezawodnie.
- Wiele poprawek w API Google Reader i Fever używanych przez aplikacje mobilne.

[Pełne informacje o wydaniu](https://github.com/miniflux/v2/releases/tag/2.3.6)`,
    fr_FR: `Miniflux mis à jour vers 2.3.6.

**Sécurité**

- Les clés d'API et la clé d'API Fever sont désormais stockées sous forme hachée. Les clés et les clients existants continuent de fonctionner, mais une nouvelle clé d'API n'est affichée qu'une seule fois, à sa création, et n'apparaît plus dans la liste ensuite.
- Les envois sont limités à 15 Mio, ce que des imports OPML très volumineux peuvent dépasser.
- De nombreux correctifs qui tiennent les mots de passe et jetons hors des journaux et renforcent la protection contre les requêtes vers des adresses privées.

**Corrections**

- Dates correctes pour les flux utilisant divers formats de date, et les flux UTF-16 sont désormais lus.
- Le bouton « Récupérer le contenu original » fonctionne à nouveau de manière fiable.
- De nombreux correctifs des API Google Reader et Fever utilisées par les applications mobiles.

[Notes de version complètes](https://github.com/miniflux/v2/releases/tag/2.3.6)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
