# Sauce Demo Login Test Plan

## Application Overview

Plan for the requested login journeys on https://www.saucedemo.com: confirm standard_user can reach the Products inventory and separately demonstrate a controlled, intentional Playwright assertion failure after login. Start each test with a fresh browser context at the login page. Do not modify the cart or perform a purchase. Exactly two test cases are included.

## Test Scenarios

### 1. Login journeys

**Seed:** `default planner setup`

#### 1.1. TC01: Positive login with standard_user

**File:** `specs/TC01-positive-login-standard-user`

**Steps:**
  1. Start from a fresh browser context and open https://www.saucedemo.com.
    - expect: The Swag Labs login form is displayed with Username, Password, and Login controls.
  2. Enter standard_user in Username and secret_sauce in Password.
    - expect: Both credential fields contain the specified values.
  3. Click Login.
    - expect: Navigation succeeds to the inventory page.
    - expect: The page displays the Products heading and the product overview/list.

#### 1.2. TC02: Controlled DEMO failure after successful login

**File:** `specs/TC02-controlled-demo-intentional-failure`

**Steps:**
  1. Start from a fresh browser context and open https://www.saucedemo.com.
    - expect: The Swag Labs login form is displayed.
  2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: Login succeeds and the Products inventory page is displayed.
  3. Have Playwright expect the element with identifier demo-intentional-missing-element to be visible (for example, expect(page.locator('#demo-intentional-missing-element')).toBeVisible()).
    - expect: The assertion must fail because this intentionally nonexistent element is absent.
    - expect: Record the test as an expected controlled failure; failure must occur at this assertion, after login, and not during authentication.
