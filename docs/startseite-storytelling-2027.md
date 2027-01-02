# Startseite – Storytelling-Überarbeitung 2027

Stand: 2. Januar 2027. Umsetzung des Nutzerauftrags aus `Pasted_content_13.txt` auf der bestehenden Startseite von Geenie Media, nicht auf einer neuen Website.

## Struktur und Redaktion

Die sechs Hauptabschnitte sind Hero, Alltagsszene/Konflikt, drei Säulen/Auflösung, Praxis/Beweis, Einstieg und Abschlussgespräch. Die vorgegebenen Texte liegen zentral unter `client/src/content/home.ts` und werden in `client/src/pages/Home.tsx` dargestellt. Der einzige H1 lautet «Weniger Marketing. Mehr System.» Die kleine Sprachkorrektur «weggeklickt» ersetzt «wegklickt».

Die Alltagsbeschreibung ist ein illustratives Szenario, keine Tatsachenbehauptung über einen genannten Kunden. Die drei Projektkarten sind ausdrücklich unveröffentlichte redaktionelle Platzhalter. Es werden weder Kunden, Ergebnisse noch Erfolgsmesswerte erfunden. Geenie Media bleibt Absender; Confiserie Jonasch und Bâléro sind eigenständige Kundenreferenzen.

## Projektkarten pflegen

In `client/src/content/home.ts` befindet sich `homeCases`. Jede Karte enthält `customer`, `industry`, `conflict`, `solution` und `sensoryProof`. Die wiederverwendbare Komponente ist `client/src/components/home/ReferenceCard.tsx`.

Eine Karte bleibt mit `status: "placeholder"` sichtbar als Platzhalter gekennzeichnet. «Geschichte lesen» erklärt in einer Rückmeldung, dass noch keine Geschichte veröffentlicht ist, statt auf eine tote URL zu verlinken. Erst nach Freigabe echter Fakten und dem Anlegen einer erreichbaren Zielseite auf `status: "published"` wechseln und `storyHref` ergänzen. TypeScript verhindert eine Story-URL an einem Platzhalter und verlangt eine URL an einer veröffentlichten Karte. Die Abschnittsnotiz dann entsprechend den verbleibenden Platzhaltern anpassen.

Bereits vorhandene Kundenstimmen bleiben erhalten. Gian Jonaschs veröffentlichtes Zitat wird mit unverändertem Wortlaut als Auszug gezeigt. Die bisherigen Stimmen von Michael Schnepf und Joël Kunz sind in «Weitere veröffentlichte Kundenstimmen» zugänglich. Die fertige Bâléro-Broschüre bleibt unter `/assets/balero-booklet-geenie-media.pdf` verlinkt, in einem neuen Tab mit `noopener noreferrer`.

## CTAs und bestehende Prozesse

«Erstgespräch vereinbaren» und «Gespräch anfragen» sind native Links zu `/projektanfrage`, ohne neue Modal-Logik. «Muster im Showroom ansehen» führt zu `/showroom`. Die Starter-Website und der kostenlose Musterdruck bleiben von der Startseite aus erreichbar.

Bestehende Kontakt- und Musterdruckformulare, Mailzustellung, Cookie-Einwilligung, Analytics-Implementierung, WhatsApp-Komponente, Header, Footer und Rechtstexte werden nicht geändert. Der bisherige CTA-Trackinghook bleibt erhalten; die vorgeschriebene neue Beschriftung wird für beide bestehenden Varianten identisch angezeigt. Aus diesem Experiment ist daher für diese Version keine Aussage über unterschiedliche CTA-Texte ableitbar.

## SEO und Qualität

Der bestehende Such-Titel «Webdesign Muttenz & Basel für KMU | Geenie Media» bleibt bestehen. Description, OpenGraph-/Twitter-Beschreibungen und die zugehörigen Organization-/WebPage-Beschreibungen wurden an die Kommunikation angepasst. Canonical, Indexierbarkeit und die vorhandenen strukturierten Service-Daten bleiben erhalten. Alle vier sichtbaren FAQ-Texte stimmen weiterhin exakt mit dem FAQPage-Schema überein. Das Sitemap-Datum wird ausschliesslich für `/` aktualisiert.

Der JSON-LD-Syntaxtest überspringt Seiten ohne Schema nur, wenn sie ausdrücklich auf `noindex` gesetzt sind. Damit benötigt die bereits bestehende Dankesseite kein künstliches Schema; alle vorhandenen Schemas werden weiterhin validiert.

Bei der visuellen Prüfung wurde eine Kollision bestehender Tailwind-Spacing-Tokens mit `max-w-lg` und `max-w-xl` festgestellt. Auf der neuen Startseite werden stattdessen explizite Lesebreiten verwendet. Globale Tokens und andere Unterseiten bleiben unverändert.

Prüfungen: TypeScript, Produktions-Build, JSON-LD-Syntax, native Direktlinks, ein H1, sechs Hauptabschnitte, drei deklarierte Platzhalter, FAQ-Schema-Parität, Bildladen, keine horizontale Überbreite und direkte Header-Kontaktnavigation. Browseransichten: 1440, 375 und 320 Pixel.

## Bild und Lizenz

Das neue Arbeitsmotiv ist ein echtes Foto von Kelly Sikkema: «Hands holding a blank notebook with coffee and laptop».

Quelle: https://unsplash.com/photos/hands-holding-a-blank-notebook-with-coffee-and-laptop-alS_6YuAsXI

Lizenz: https://unsplash.com/license – kostenlose kommerzielle Nutzung erlaubt. Geprüft am 2. Januar 2027. Das Foto ist sichtbar als Symbolbild, nicht als Aufnahme eines Kundenprojekts, gekennzeichnet.

Die originalen Arbeitsdateien liegen ausserhalb des Repositorys unter `/home/ubuntu/geenie-homepage-2027/assets/`. Im bestehenden Vercel-Projekt liegen nur die schlanken Produktionsdateien `home-arbeitsalltag-640.webp` und `home-arbeitsalltag-1280.webp` (circa 43 KB für die grössere Version). Kein auslaufender signierter Download-Link wird in Production verwendet. Das vorhandene Yannis-Porträt bleibt erhalten.
