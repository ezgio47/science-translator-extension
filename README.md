# 🔬 Science Translator

Eine Chrome Extension, die wissenschaftliche Texte auf Knopfdruck verständlich erklärt – auf drei verschiedenen Niveaus, auf Deutsch.

---

## Was macht die Extension?

Markiere einen beliebigen Text auf einer Webseite (mindestens 20 Zeichen) und wähle dein Erklärungsniveau:

| Button | Niveau | Für wen? |
|--------|--------|----------|
| 🎒 Schüler | Einfache Sprache, Alltagsbeispiele | Einsteiger, Jugendliche |
| 🎓 Bachelor | Fachlich korrekt, aber verständlich | Studierende |
| 🔬 Experte | Präzise, wissenschaftlich | Fachleute, Forscher |

Die Erklärung erscheint direkt neben dem markierten Text als Tooltip – ohne die Seite zu verlassen oder etwas zu kopieren.

---

## Demo

![Demo](https://raw.githubusercontent.com/ezgio47/science-translator-extension/main/icon128.png)

> Markiere Text → Tooltip erscheint → Niveau wählen → Erklärung erscheint sofort

---

## Installation

### Voraussetzungen
- Google Chrome (oder Chromium-basierter Browser)
- Anthropic API-Key ([console.anthropic.com](https://console.anthropic.com))

### Schritte

1. **Repository klonen oder als ZIP herunterladen**
   ```bash
   git clone https://github.com/ezgio47/science-translator-extension.git
   ```

2. **Chrome öffnen und zu den Erweiterungen navigieren**
   ```
   chrome://extensions
   ```

3. **Entwicklermodus aktivieren**
   - Oben rechts den Schalter „Entwicklermodus" einschalten

4. **Extension laden**
   - Auf „Entpackte Erweiterung laden" klicken
   - Den geklonten Ordner auswählen

5. **API-Key eingeben**
   - Auf das Mikroskop-Icon 🔬 in der Chrome-Toolbar klicken
   - Anthropic API-Key eingeben und auf „Speichern" klicken

6. **Fertig!**
   - Beliebige Webseite öffnen, Text markieren und loslegen

---

## Verwendung

1. Öffne eine Webseite mit wissenschaftlichem Inhalt (z.B. Wikipedia, PubMed, arXiv)
2. Markiere einen Text mit der Maus (mindestens 20 Zeichen)
3. Ein Tooltip erscheint automatisch unter dem markierten Text
4. Klicke auf eines der drei Niveaus
5. Die Erklärung erscheint direkt im Tooltip auf Deutsch
6. Klicke irgendwo außerhalb des Tooltips um ihn zu schließen

---

## Technischer Aufbau

```
science-translator-extension/
├── manifest.json        # Chrome Extension Konfiguration (Manifest V3)
├── background.js        # Service Worker – kommuniziert mit der Anthropic API
├── content_script.js    # Läuft auf jeder Seite – erkennt Textmarkierungen
├── popup.html           # API-Key Eingabe (Extension-Icon)
├── popup.js             # Logik für das Popup
├── styles.css           # Styling des Tooltips
├── icon16.png           # Extension-Icon (16×16)
├── icon48.png           # Extension-Icon (48×48)
└── icon128.png          # Extension-Icon (128×128)
```

### Architektur

```
Webseite
  └── content_script.js          ← erkennt Markierung, zeigt Tooltip
        └── chrome.runtime.sendMessage()
              └── background.js  ← sendet Anfrage an Anthropic API
                    └── fetch('https://api.anthropic.com/v1/messages')
                          └── Antwort zurück → Tooltip aktualisieren
```

### Verwendete Technologien
- **Manifest V3** – aktueller Chrome Extension Standard
- **Claude Haiku** (`claude-haiku-4-5`) – schnelles und günstiges Sprachmodell von Anthropic
- **chrome.storage.local** – sicheres lokales Speichern des API-Keys
- Vanilla JavaScript, kein Framework

---

## Sicherheit

- Der API-Key wird ausschließlich lokal in `chrome.storage.local` gespeichert
- Der Key wird nur an `api.anthropic.com` gesendet, nie an Dritte
- Die Extension hat keine Tracking-, Analytics- oder Datenweitergabe-Funktionen
- Minimale Permissions: nur `storage` und `https://api.anthropic.com/*`

---

## Kosten

Die Extension verwendet **Claude Haiku** – das günstigste Claude-Modell:

| | |
|---|---|
| Kosten pro Erklärung | ~$0.001 |
| Mit $5 Guthaben | ~5.000 Erklärungen |
| Minimum Aufladung | $5 |

API-Key erstellen: [console.anthropic.com](https://console.anthropic.com)

---

## Bekannte Einschränkungen

- Funktioniert nicht bei Text in **Cross-Origin iframes** (Browser-Sicherheitsbeschränkung)
- Erfordert eine aktive Internetverbindung
- Nur Deutsch als Ausgabesprache (aktuell)

---

## Mögliche Erweiterungen

- [ ] Weitere Ausgabesprachen
- [ ] Verlauf der letzten Erklärungen
- [ ] Eigene Prompt-Level definieren
- [ ] Offline-Modus via lokalem Modell (Ollama)
- [ ] Firefox-Unterstützung

---

## Lizenz

MIT License – frei verwendbar, veränderbar und weitergabe erlaubt.
