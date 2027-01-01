# Trockenfall-Melder

Schickt eine Browser-Benachrichtigung, wenn in Trockenfall eine Arbeit fertig ist oder man gebraucht wird, auch wenn das Spiel zu ist. Läuft als Serverless Function auf Scaleway, Projekt „Grimm“, Region fr-par.

- `handler.js`: die Function. Sie hat keinen Speicher: Jeder offene Timer ist ein eigener CRON-Auslöser, der nach dem Melden gelöscht wird.
- `einrichten.mjs`: legt alles an oder spielt neuen Code ein und trägt Adresse und öffentlichen Schlüssel in `trockenfall/melder.js` ein. Darf beliebig oft laufen.
- Im Spiel: `trockenfall/melder.js` und `trockenfall/sw.js`. Solange in `melder.js` keine Adresse steht, zeigt das Spiel den Knopf nicht.

```
npm install
npm test
node einrichten.mjs     # braucht SCW_SECRET_KEY und SCW_DEFAULT_ORGANIZATION_ID
```

Geheimnisse stehen nur in der Function, nie hier.
