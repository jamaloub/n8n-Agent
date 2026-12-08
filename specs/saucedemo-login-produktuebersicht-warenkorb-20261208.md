# Sauce Demo: Login, Produktübersicht und Warenkorb

## Application Overview

Testplan für die autorisierte Demo unter https://www.saucedemo.com. Deckt erfolgreiche und abgewiesene Anmeldungen, das Durchsuchen und Sortieren des Produktkatalogs sowie Hinzufügen und Entfernen von Artikeln im Warenkorb ab. Jeder Test beginnt in einer frischen, abgemeldeten Sitzung mit leerem Warenkorb. Checkout und Bestellabschluss sind ausdrücklich nicht Teil dieser Tests.

## Test Scenarios

### 1. Login, Produktübersicht und Warenkorb

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login mit leeren Pflichtfeldern wird abgewiesen

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/login-leere-felder.spec.ts`

**Steps:**
  1. Die Sauce-Demo-Startseite in einer frischen, abgemeldeten Sitzung öffnen; Benutzername und Passwort leer lassen.
    - expect: Das Login-Formular mit den Feldern Username und Password sowie der Schaltfläche Login wird angezeigt.
  2. Login auswählen.
    - expect: Der Login bleibt auf der Anmeldeseite.
    - expect: Eine Fehlermeldung weist darauf hin, dass der Benutzername erforderlich ist.
    - expect: Es erscheint keine Produktübersicht.

#### 1.2. Unbekannte Zugangsdaten werden abgewiesen

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/login-ungueltige-zugangsdaten.spec.ts`

**Steps:**
  1. In einer frischen Sitzung auf der Login-Seite einen unbekannten Benutzernamen und ein falsches Passwort eingeben.
    - expect: Beide eingegebenen Werte sind in den jeweiligen Feldern sichtbar.
  2. Login auswählen.
    - expect: Der Login bleibt auf der Anmeldeseite.
    - expect: Eine verständliche Fehlermeldung weist darauf hin, dass Benutzername und Passwort nicht übereinstimmen.
    - expect: Es erscheint keine Produktübersicht.

#### 1.3. Gesperrtes Demokonto kann sich nicht anmelden

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/login-gesperrter-benutzer.spec.ts`

**Steps:**
  1. In einer frischen Sitzung locked_out_user und das Demopasswort secret_sauce eingeben.
    - expect: Die Zugangsdaten sind in den Login-Feldern eingetragen.
  2. Login auswählen.
    - expect: Der Login bleibt auf der Anmeldeseite.
    - expect: Eine Fehlermeldung informiert, dass das Konto gesperrt ist.
    - expect: Es erscheint keine Produktübersicht.

#### 1.4. Standardbenutzer meldet sich an und sieht den Produktkatalog

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/login-erfolgreich-und-produktuebersicht.spec.ts`

**Steps:**
  1. In einer frischen Sitzung standard_user und secret_sauce eingeben und Login auswählen.
    - expect: Die Anwendung navigiert zu /inventory.html.
    - expect: Die Überschrift Products und genau sechs Produkte sind sichtbar.
    - expect: Die Standardsortierung ist Name (A to Z); die Produktnamen sind alphabetisch geordnet.
    - expect: Der Warenkorb zeigt anfangs keine Artikel.

#### 1.5. Produkte sortieren und Produktdetails öffnen

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/produkte-sortieren-und-details-anzeigen.spec.ts`

**Steps:**
  1. Mit standard_user und secret_sauce anmelden und im Feld Sort products Price (low to high) auswählen.
    - expect: Das günstigste Produkt Sauce Labs Onesie ($7.99) steht zuerst; Sauce Labs Bike Light ($9.99) folgt. Die Preise steigen bis zum teuersten Produkt.
  2. Price (high to low) auswählen.
    - expect: Die Reihenfolge ist absteigend nach Preis: Sauce Labs Fleece Jacket ($49.99) zuerst und Sauce Labs Onesie ($7.99) zuletzt.
  3. Die Details von Sauce Labs Backpack öffnen.
    - expect: Die Detailansicht zeigt Produktname, Beschreibung, Preis $29.99 sowie die Aktion Add to cart.
    - expect: Der Warenkorb bleibt leer, solange kein Produkt hinzugefügt wurde.
  4. Back to products auswählen.
    - expect: Die Produktübersicht wird wieder angezeigt und kann weiter verwendet werden.

#### 1.6. Mehrere Produkte in den Warenkorb legen und einen Artikel entfernen

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/warenkorb-mehrere-produkte-und-entfernen.spec.ts`

**Steps:**
  1. Mit standard_user und secret_sauce anmelden und Sauce Labs Fleece Jacket sowie Sauce Labs Backpack über die Produktübersicht hinzufügen.
    - expect: Bei beiden Produkten wechselt die Aktion zu Remove.
    - expect: Das Warenkorb-Badge zeigt 2 Artikel.
  2. Den Warenkorb öffnen.
    - expect: Der Warenkorb enthält Fleece Jacket und Backpack, jeweils mit Menge 1 und den korrekten Einzelpreisen ($49.99 und $29.99).
    - expect: Das Badge zeigt weiterhin 2 Artikel.
  3. Fleece Jacket entfernen.
    - expect: Fleece Jacket ist nicht mehr gelistet; Backpack bleibt mit Menge 1 im Warenkorb.
    - expect: Das Warenkorb-Badge sinkt auf 1 Artikel.

#### 1.7. Leeren Warenkorb prüfen und zur Produktübersicht zurückkehren

**File:** `tests/saucedemo-login-produktuebersicht-warenkorb/leerer-warenkorb-und-weiter-shoppen.spec.ts`

**Steps:**
  1. In einer frischen Sitzung anmelden, ein Produkt hinzufügen, den Warenkorb öffnen und das Produkt entfernen.
    - expect: Der Warenkorb enthält keine Produktzeilen und das Badge zeigt einen leeren Warenkorb an.
    - expect: Continue Shopping ist verfügbar.
  2. Continue Shopping auswählen.
    - expect: Die Produktübersicht wird geöffnet.
    - expect: Der Warenkorb bleibt leer.
