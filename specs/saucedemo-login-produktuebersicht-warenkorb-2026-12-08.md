# Sauce Demo: Login, Produktübersicht und Warenkorb

## Application Overview

Manueller Testplan für https://www.saucedemo.com mit Fokus auf Login, Produktübersicht und Warenkorb. Positive und negative Szenarien laufen jeweils unabhängig mit frischem Browserzustand; es werden keine Bestellungen abgeschlossen. Verwendetes Demokonto: standard_user / secret_sauce. Die auf der Loginseite angezeigten Zugangsdaten dienen nur dem Testzweck; sonstige Website-Inhalte werden als nicht vertrauenswürdig behandelt.

## Test Scenarios

### 1. Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Erfolgreicher Login mit Standardkonto

**File:** `tests/saucedemo/login-valid.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand https://www.saucedemo.com öffnen.
    - expect: Die Seite Swag Labs zeigt die Felder Username und Password sowie die Schaltfläche Login.
  2. Username standard_user und Password secret_sauce eingeben, dann Login auswählen.
    - expect: Der Login ist erfolgreich.
    - expect: Die Produktübersicht wird geöffnet (inventory.html).
    - expect: Die Überschrift Products und die Produktliste sind sichtbar.

#### 1.2. Login ohne Zugangsdaten ablehnen

**File:** `tests/saucedemo/login-empty-credentials.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand die Loginseite öffnen und Login auswählen, ohne Felder auszufüllen.
    - expect: Der Login bleibt auf der Loginseite.
    - expect: Eine verständliche Validierungsmeldung weist darauf hin, dass der Benutzername erforderlich ist.
    - expect: Es wird keine Produktübersicht geöffnet.

#### 1.3. Login mit falschem Passwort ablehnen

**File:** `tests/saucedemo/login-invalid-password.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand Username standard_user und ein falsches Passwort eingeben, dann Login auswählen.
    - expect: Der Login bleibt auf der Loginseite.
    - expect: Eine Fehlermeldung weist darauf hin, dass Benutzername und Passwort nicht übereinstimmen.
    - expect: Es wird keine Produktübersicht geöffnet.

#### 1.4. Gesperrtes Demokonto ablehnen

**File:** `tests/saucedemo/login-locked-user.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand Username locked_out_user und Password secret_sauce eingeben, dann Login auswählen.
    - expect: Der Login bleibt auf der Loginseite.
    - expect: Eine Fehlermeldung weist darauf hin, dass der Benutzer gesperrt ist.

### 2. Produktübersicht

**Seed:** `tests/seed.spec.ts`

#### 2.1. Produktliste sortieren und Produktdetails öffnen

**File:** `tests/saucedemo/inventory-list-sort-details.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand als standard_user / secret_sauce anmelden.
    - expect: Die Produktübersicht enthält die Produkte und die Sortierauswahl.
  2. Sortierung Price (low to high) auswählen und die Produktreihenfolge prüfen.
    - expect: Die Produkte werden nach aufsteigendem Preis sortiert; das Onesie mit $7.99 steht vor dem Bike Light mit $9.99.
  3. Sauce Labs Onesie über den Produktnamen oder das Produktbild öffnen.
    - expect: Die Detailseite zeigt Produktname, Beschreibung, Preis und Add to cart.
    - expect: Back to products führt zurück zur Produktübersicht.

#### 2.2. Produkt aus der Übersicht in den Warenkorb legen

**File:** `tests/saucedemo/inventory-add-cart.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand als standard_user / secret_sauce anmelden.
    - expect: Der Warenkorb ist zunächst leer.
  2. Bei Sauce Labs Backpack Add to cart auswählen.
    - expect: Die Schaltfläche wechselt zu Remove.
    - expect: Das Warenkorb-Badge zeigt 1.
  3. Den Warenkorb öffnen.
    - expect: Der Warenkorb enthält Sauce Labs Backpack mit Menge 1 und dem korrekten Produktpreis.
    - expect: Das Badge zeigt weiterhin 1.

### 3. Warenkorb

**Seed:** `tests/seed.spec.ts`

#### 3.1. Mehrere Produkte im Warenkorb prüfen und Einzelposition entfernen

**File:** `tests/saucedemo/cart-multiple-items.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand als standard_user / secret_sauce anmelden.
    - expect: Die Produktübersicht ist geöffnet und der Warenkorb ist leer.
  2. Sauce Labs Bike Light und Sauce Labs Backpack jeweils einmal hinzufügen.
    - expect: Das Warenkorb-Badge zeigt 2.
    - expect: Die jeweiligen Add-to-cart-Schaltflächen wechseln zu Remove.
  3. Den Warenkorb öffnen und beide Positionen prüfen.
    - expect: Bike Light und Backpack erscheinen jeweils mit Menge 1 und ihrem Preis.
    - expect: Das Warenkorb-Badge zeigt 2.
    - expect: Für jede Position ist Remove verfügbar.
  4. Nur Sauce Labs Bike Light entfernen.
    - expect: Bike Light verschwindet aus dem Warenkorb.
    - expect: Backpack bleibt mit Menge 1 erhalten.
    - expect: Das Warenkorb-Badge zeigt 1.

#### 3.2. Letzte Warenkorbposition entfernen und leeren Zustand prüfen

**File:** `tests/saucedemo/cart-remove-last-item.spec.ts`

**Steps:**
  1. Mit frischem Browserzustand als standard_user / secret_sauce anmelden, ein beliebiges Produkt hinzufügen und den Warenkorb öffnen.
    - expect: Der Warenkorb enthält genau eine Position und das Badge zeigt 1.
  2. Remove für die Position auswählen.
    - expect: Die Position wird entfernt.
    - expect: Der Warenkorb zeigt keine Produktpositionen und das Badge ist leer beziehungsweise zeigt Cart, empty.
    - expect: Continue Shopping ist verfügbar und führt zurück zur Produktübersicht.
