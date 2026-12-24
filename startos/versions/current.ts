import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.3.7:0',
  releaseNotes: {
    en_US: `Updated Miniflux to 2.3.7.

- **Scripts that use the API:** requests with a JSON body must now send the \`Content-Type: application/json\` header, or they are refused.
- **Gotify:** notifications are now set per feed. If you already use Gotify, existing feeds keep notifying; turn it on for each new feed.
- OPML imports skip and report invalid feeds instead of stopping halfway.
- Matrix notifications no longer stop after a while, and Telegram accepts titles containing characters such as \`<\` or \`&\`.
- Security: stronger protection against malicious websites, feeds and integration servers.

[Full release notes](https://github.com/miniflux/v2/releases/tag/2.3.7)`,
    es_ES: `Miniflux actualizado a 2.3.7.

- **Scripts que usan la API:** las solicitudes con cuerpo JSON ahora deben enviar la cabecera \`Content-Type: application/json\`; de lo contrario, se rechazan.
- **Gotify:** las notificaciones ahora se configuran por fuente. Si ya usa Gotify, las fuentes existentes siguen notificando; actívelo en cada fuente nueva.
- Las importaciones OPML omiten las fuentes no válidas e informan de ellas en lugar de detenerse a la mitad.
- Las notificaciones de Matrix ya no dejan de llegar al cabo de un tiempo y Telegram acepta títulos con caracteres como \`<\` o \`&\`.
- Seguridad: mayor protección frente a sitios web, fuentes y servidores de integración maliciosos.

[Notas de la versión completas](https://github.com/miniflux/v2/releases/tag/2.3.7)`,
    de_DE: `Miniflux auf 2.3.7 aktualisiert.

- **Skripte, die die API nutzen:** Anfragen mit JSON-Inhalt müssen jetzt den Header \`Content-Type: application/json\` senden, sonst werden sie abgelehnt.
- **Gotify:** Benachrichtigungen werden jetzt pro Feed eingestellt. Wenn Sie Gotify bereits nutzen, benachrichtigen bestehende Feeds weiterhin; aktivieren Sie es für jeden neuen Feed.
- OPML-Importe überspringen und melden ungültige Feeds, statt mittendrin abzubrechen.
- Matrix-Benachrichtigungen bleiben nach einiger Zeit nicht mehr aus, und Telegram akzeptiert Titel mit Zeichen wie \`<\` oder \`&\`.
- Sicherheit: besserer Schutz vor bösartigen Websites, Feeds und Integrationsservern.

[Vollständige Versionshinweise](https://github.com/miniflux/v2/releases/tag/2.3.7)`,
    pl_PL: `Zaktualizowano Miniflux do 2.3.7.

- **Skrypty korzystające z API:** żądania z treścią JSON muszą teraz wysyłać nagłówek \`Content-Type: application/json\`, w przeciwnym razie są odrzucane.
- **Gotify:** powiadomienia ustawia się teraz osobno dla każdego kanału. Jeśli używasz już Gotify, istniejące kanały nadal wysyłają powiadomienia; włącz je dla każdego nowego kanału.
- Import OPML pomija i zgłasza nieprawidłowe kanały, zamiast przerywać się w połowie.
- Powiadomienia Matrix nie przestają już przychodzić po pewnym czasie, a Telegram przyjmuje tytuły ze znakami takimi jak \`<\` lub \`&\`.
- Bezpieczeństwo: lepsza ochrona przed złośliwymi stronami, kanałami i serwerami integracji.

[Pełne informacje o wydaniu](https://github.com/miniflux/v2/releases/tag/2.3.7)`,
    fr_FR: `Miniflux mis à jour vers la version 2.3.7.

- **Scripts utilisant l’API :** les requêtes avec un corps JSON doivent désormais envoyer l’en-tête \`Content-Type: application/json\`, sinon elles sont refusées.
- **Gotify :** les notifications se règlent désormais par flux. Si vous utilisez déjà Gotify, les flux existants continuent de notifier ; activez-le pour chaque nouveau flux.
- Les imports OPML ignorent et signalent les flux invalides au lieu de s’arrêter en cours de route.
- Les notifications Matrix ne s’interrompent plus au bout d’un certain temps, et Telegram accepte les titres contenant des caractères comme \`<\` ou \`&\`.
- Sécurité : meilleure protection contre les sites web, flux et serveurs d’intégration malveillants.

[Notes de version complètes](https://github.com/miniflux/v2/releases/tag/2.3.7)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
