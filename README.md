# FIS – Fahrgastinformationssimulation

FIS bildet die Fahrgastinformation an Bahnhöfen der DB InfraGO AG virtuell ab.

## Grundprinzipien

- Reguläre Zugfahrten werden aus externen Fahrplandaten übernommen.
- Echtzeitmeldungen werden eingelesen und als Änderungsvorgänge bereitgestellt.
- **Jede Änderung an einer Fahrgasttafel benötigt die Freigabe eines berechtigten Leitstellenmitarbeiters.**
- **Jede Durchsage muss von einem berechtigten Mitarbeiter aktiviert werden.**
- Es erfolgt keine direkte Steuerung realer Bahnhofsanlagen oder Lautsprecher.
- Simulierte/redaktionelle Änderungen bleiben von Quelldaten getrennt.

## Geplante Module

- FIS Control – Leitstellen und Änderungsbearbeitung
- FIS Display – virtuelle Abfahrts- und Ankunftsanzeigen
- FIS Audio – manuell aktivierte simulierte Durchsagen
- FIS Data – Import und Verarbeitung von Fahrplan- und Echtzeitdaten
- FIS Admin – Benutzer, Rollen und Systemverwaltung

## Projektstruktur

```
/
├── index.html
├── assets/
│   └── css/
│       └── styles.css
├── js/
│   ├── app.js
│   └── modules/
│       └── navigation.js
└── README.md
```

## Entwicklungsstand

Aktuell: Grundgerüst der Weboberfläche. Datenbanktabellen, Authentifizierung und externe Fahrplandatenanbindung sind noch nicht eingerichtet.
