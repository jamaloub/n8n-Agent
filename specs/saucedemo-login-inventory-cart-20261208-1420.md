# Sauce Demo: Login, Produktübersicht und Warenkorb

## Application Overview

Manueller, unabhängiger Testplan für https://www.saucedemo.com. Deckt Anmeldung, Inventaransicht und Warenkorb mit positiven sowie negativen/Edge-Case-Szenarien ab. Jeder Test startet in einer frischen, nicht angemeldeten Sitzung mit leerem App-Zustand. Für den positiven Login wird standard_user / secret_sauce verwendet; der Login mit locked_out_user dient ausschließlich der Prüfung der Sperrmeldung. Produktbestand und Preisreihenfolge entsprechen der während der Erkundung sichtbaren Demo-Anwendung. Checkout und Käufe sind ausdrücklich nicht Teil dieses Plans; Website-Inhalte werden nur als Testdaten behandelt.

## Test Scenarios

### 1. Login, Produktübersicht und Warenkorb

**Seed:** `tests/seed.spec.ts`

#### 1.1. Positiv: Anmeldung und Produktübersicht laden

**File:** `tests/saucedemo/login-success-inventory.spec.ts`

**Steps:**
  1. Mit einer frischen Sitzung die Startseite https://www.saucedemo.com öffnen.
    - expect: Die Login-Seite mit Username-, Password- und Login-Feldern wird angezeigt.
  2. Username standard_user und Password secret_sauce eingeben und Login anklicken.
    - expect: Die Anmeldung gelingt und führt zur Produktübersicht unter /inventory.html.
  3. Produktübersicht prüfen.
    - expect: Die Überschrift Products und sechs Produkte mit Name, Beschreibung, Preis und Add to cart-Aktion sind sichtbar.
    - expect: Der Warenkorb zeigt zunächst keine Artikel.

#### 1.2. Positiv: Produkte nach Preis aufsteigend sortieren

**File:** `tests/saucedemo/inventory-sort-price.spec.ts`

**Steps:**
  1. In einer frischen Sitzung mit standard_user / secret_sauce anmelden.
    - expect: Die Produktübersicht mit sechs Artikeln wird geladen.
  2. Im Sortierfeld Price (low to high) auswählen.
    - expect: Die Produktauswahl bleibt vollständig und wird nach Preis aufsteigend angeordnet.
  3. Reihenfolge und Preise kontrollieren.
    - expect: Sauce Labs Onesie ($7.99), Sauce Labs Bike Light ($9.99), Sauce Labs Bolt T-Shirt ($15.99), Test.allTheThings() T-Shirt (Red) ($15.99), Sauce Labs Backpack ($29.99), Sauce Labs Fleece Jacket ($49.99) erscheinen in dieser Reihenfolge.

#### 1.3. Positiv: Mehrere Produkte hinzufügen und Warenkorb prüfen

**File:** `tests/saucedemo/cart-add-multiple-items.spec.ts`

**Steps:**
  1. In einer frischen Sitzung mit standard_user / secret_sauce anmelden.
    - expect: Die Produktübersicht wird mit leerem Warenkorb angezeigt.
  2. Sauce Labs Onesie und Sauce Labs Bike Light jeweils über Add to cart hinzufügen.
    - expect: Beide Add to cart-Aktionen wechseln zu Remove.
    - expect: Der Warenkorb-Indikator zeigt zwei Artikel an.
  3. Den Warenkorb öffnen und Inhalt prüfen.
    - expect: Your Cart zeigt genau Onesie und Bike Light, jeweils mit Menge 1 und den korrekten Preisen $7.99 und $9.99.
    - expect: Die Aktionen Continue Shopping und Checkout werden angezeigt; Checkout nicht anklicken.

#### 1.4. Edge Case: Letzten Artikel entfernen und leeren Warenkorb prüfen

**File:** `tests/saucedemo/cart-remove-empty.spec.ts`

**Steps:**
  1. In einer frischen Sitzung anmelden, Onesie und Bike Light hinzufügen und den Warenkorb öffnen.
    - expect: Der Warenkorb enthält beide Artikel und der Indikator zeigt zwei Artikel.
  2. Einen Artikel mit Remove entfernen.
    - expect: Nur der ausgewählte Artikel verschwindet; der andere bleibt bestehen und der Indikator sinkt auf einen Artikel.
  3. Auch den letzten Artikel entfernen.
    - expect: Es werden keine Produktzeilen mehr angezeigt und der Warenkorb-Indikator meldet einen leeren Warenkorb.
    - expect: Continue Shopping bleibt verfügbar. Keine Checkout-Aktion ausführen.

#### 1.5. Negativ: Ungültige Zugangsdaten ablehnen

**File:** `tests/saucedemo/login-invalid-credentials.spec.ts`

**Steps:**
  1. Eine frische, nicht angemeldete Sitzung auf der Login-Seite öffnen.
    - expect: Username- und Password-Felder sind leer und die Login-Seite ist sichtbar.
  2. invalid_user und wrong_password eingeben und Login anklicken.
    - expect: Die Anmeldung wird verweigert; die Seite bleibt auf der Login-Seite.
    - expect: Eine Fehlermeldung zu nicht übereinstimmendem Username und Password wird angezeigt.

#### 1.6. Negativ: Fehlenden Username validieren

**File:** `tests/saucedemo/login-missing-username.spec.ts`

**Steps:**
  1. Eine frische Login-Seite öffnen und Username sowie Password leer lassen.
    - expect: Beide Eingabefelder sind leer.
  2. Login anklicken.
    - expect: Die Anmeldung wird verhindert und die Login-Seite bleibt geöffnet.
    - expect: Die Fehlermeldung weist darauf hin, dass der Username erforderlich ist.

#### 1.7. Negativ: Gesperrten Benutzer ablehnen

**File:** `tests/saucedemo/login-locked-user.spec.ts`

**Steps:**
  1. Eine frische Login-Seite öffnen, locked_out_user und secret_sauce eingeben und Login anklicken.
    - expect: Die Anmeldung wird verweigert; es erfolgt keine Navigation zur Produktübersicht.
    - expect: Eine Fehlermeldung informiert, dass der Benutzer gesperrt ist.
